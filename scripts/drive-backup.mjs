// 버전 v1.1 · 2026-12-11 · 큰 파일(5MB 넘음)은 조각 올리기(resumable · 8MB씩 · 파일을 통째로 메모리에 읽지 않음) · 조각 실패는 세 번까지 다시 (소통 786번 · loveflow 저장소가 큼) · v1.0 · 2026-12-11 · 처음 만듦 — 운영 계정 드라이브 백업 부품 (AI 협업 db-backup-upload.mjs v1.2 를 홀로 서게 다듬음 · 소통 667 · 714 · 739번)
/* =====================================================================
   드라이브 백업 부품 — 파일 하나를 운영 계정 드라이브에 올리고, 오래된 것을 지우고, 대장에 한 줄
   ---------------------------------------------------------------------
   어디서 쓰나: 저장소마다 GitHub 자동 작업(drive-backup.yml 견본)이 부름
   받는 곳: 운영 계정(commonwork.platform.ops) 드라이브 · 열쇠 폴더(GDRIVE_FOLDER_ID) 안 「BACKUP_FOLDER」 폴더
            (없으면 처음 한 번 만듦 · 열쇠 권한 drive.file 은 이 열쇠가 만든 파일만 보고 씀)
   하는 일 (백업 원칙 v1.1):
     · 이름: 「BACKUP_PREFIX_날짜_시각초.확장자」 (예: loveflow_저장소_20261211_031705.bundle)
     · 안 바뀌면 건너뜀: 지문(sig)을 파일에 붙여 두고 가장 새 백업과 같으면 올리지 않음
     · 남김: 가장 새 것 BACKUP_KEEP 벌(기본 7) · 새 것이 올라간 뒤에만 지움 · 0 이면 지우지 않고 쌓기만
     · 대장: 같은 폴더 「백업대장_BACKUP_PREFIX.csv」 에 돌 때마다 한 줄
       확인 일시(초까지) · 갈래 · 결과(올림 · 안 바뀜) · 최종 백업 파일 · 그 파일 올린 일시(초까지) · 크기 · 지문 앞 12자
     · 공유 링크는 만들지 않음
     · 5MB 넘는 파일은 조각 올리기(8MB씩 · 파일을 조각마다 읽어 메모리를 적게 씀) · 조각 실패는 세 번까지 다시
   필요한 것 — 저장소 비밀값 넷 (AI 협업 · 운영 계정 Google Cloud 프로젝트 cwp-backup 과 같은 열쇠 · 값은 대표님이 넣음)
     GDRIVE_CLIENT_ID · GDRIVE_CLIENT_SECRET · GDRIVE_REFRESH_TOKEN · GDRIVE_FOLDER_ID
     하나라도 없으면 실패(빨강) — 건너뜀도 실패로 침 (소통 647번)
   설정 — 환경 값 (자동 작업 파일에 적음 · 비밀 아님)
     BACKUP_FOLDER  폴더 이름 (예: loveflow 저장소 백업) · 반드시
     BACKUP_PREFIX  파일 이름 앞 (예: loveflow_저장소) · 반드시
     BACKUP_KEEP    남길 벌 수 · 없으면 7 · 0 = 지우지 않음
   실행: node drive-backup.mjs <올릴 파일> [지문]
   의존: Node.js 22 만 (다른 꾸러미 없음)
   시험: drive-backup.test.mjs (가짜 구글 · node --test drive-backup.test.mjs)
   ===================================================================== */

import { open, stat } from "node:fs/promises";
import { basename, extname } from "node:path";

const tokenUrl = "https://oauth2.googleapis.com/token";
const api = "https://www.googleapis.com/drive/v3/files";
const upload = "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart";
const folderMime = "application/vnd.google-apps.folder";
const resumable = "https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable";

/** 이 크기를 넘으면 조각 올리기 (구글 안내: 한 번에 올리기는 5MB 안팎까지) */
export const smallLimit = 5 * 1024 * 1024;
/** 조각 크기 — 256KB 의 배수여야 함 */
export const chunkSize = 8 * 1024 * 1024;

/** 올릴 것 — 메모리 바이트 또는 파일 (파일은 조각마다 읽음) */
export function fromBytes(bytes) {
  return { size: bytes.length, read: async (start, len) => bytes.subarray(start, start + len) };
}
export async function fromFile(path) {
  const { size } = await stat(path);
  return {
    size,
    read: async (start, len) => {
      const fh = await open(path, "r");
      try {
        const buf = new Uint8Array(Math.min(len, size - start));
        await fh.read(buf, 0, buf.length, start);
        return buf;
      } finally {
        await fh.close();
      }
    },
  };
}

/** 조각 올리기 — 자리 받기 → 8MB 씩 PUT (308 = 더 보내라 · 200/201 = 끝) · 조각마다 세 번까지 다시 */
async function putResumable(http, auth, meta, mime, src) {
  let res = await http(`${resumable}&fields=id,name,createdTime`, {
    method: "POST",
    headers: { ...auth, "Content-Type": "application/json; charset=UTF-8", "X-Upload-Content-Type": mime, "X-Upload-Content-Length": String(src.size) },
    body: JSON.stringify(meta),
  });
  if (!res.ok) throw new Error(`gdrive_resumable_start ${res.status}`);
  const where = res.headers.get("location");
  if (!where) throw new Error("gdrive_resumable_start no_location");
  let start = 0;
  let stalls = 0;
  while (start < src.size) {
    const part = await src.read(start, chunkSize);
    const end = start + part.length - 1;
    let tries = 0;
    for (;;) {
      tries++;
      try {
        res = await http(where, { method: "PUT", headers: { "Content-Range": `bytes ${start}-${end}/${src.size}` }, body: part });
      } catch (e) {
        if (tries < 3) continue;
        throw new Error(`gdrive_chunk ${e.message}`);
      }
      if (res.status >= 500 && tries < 3) continue;
      break;
    }
    if (res.status === 308) {
      const range = res.headers.get("range"); // 「bytes=0-8388607」 — 구글이 받은 끝
      if (!range) {
        // 구글이 아무것도 받지 못함 — 같은 조각을 다시 (세 번까지)
        if (++stalls > 3) throw new Error("gdrive_chunk stalled");
        continue;
      }
      start = Number(range.split("-")[1]) + 1;
      continue;
    }
    if (res.status === 200 || res.status === 201) return res.json();
    throw new Error(`gdrive_chunk ${res.status}`);
  }
  throw new Error("gdrive_chunk unfinished");
}

export const ledgerHead = "확인 일시,갈래,결과,최종 백업 파일,최종 백업 올린 일시,크기(바이트),지문";

/** 설정 읽기 — 빠진 것이 있으면 무엇이 빠졌는지 알려 줌 */
export function readConfig(env) {
  const need = ["GDRIVE_CLIENT_ID", "GDRIVE_CLIENT_SECRET", "GDRIVE_REFRESH_TOKEN", "GDRIVE_FOLDER_ID", "BACKUP_FOLDER", "BACKUP_PREFIX"];
  const missing = need.filter((k) => !env(k));
  if (missing.length) throw new Error(`빠진 값: ${missing.join(" · ")}`);
  const keepText = env("BACKUP_KEEP");
  const keep = keepText === undefined || keepText === "" ? 7 : Number(keepText);
  if (!Number.isInteger(keep) || keep < 0) throw new Error(`BACKUP_KEEP 는 0 이상 정수: ${keepText}`);
  return {
    clientId: env("GDRIVE_CLIENT_ID"),
    clientSecret: env("GDRIVE_CLIENT_SECRET"),
    refreshToken: env("GDRIVE_REFRESH_TOKEN"),
    parent: env("GDRIVE_FOLDER_ID"),
    folder: env("BACKUP_FOLDER"),
    prefix: env("BACKUP_PREFIX"),
    keep,
  };
}

/** 서울 날짜 · 시각을 초까지 — 「2026-12-11 03:17:05」 */
export function seoulStamp(when = new Date()) {
  const p = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date(when));
  const v = (t) => p.find((x) => x.type === t).value;
  return `${v("year")}-${v("month")}-${v("day")} ${v("hour")}:${v("minute")}:${v("second")}`;
}

/** 확장자 — tar.gz 처럼 두 겹도 그대로 */
export function extOf(file) {
  const name = basename(file);
  if (/\.tar\.gz$/i.test(name)) return "tar.gz";
  return extname(name).replace(/^\./, "") || "bin";
}

/** 파일 이름 — 앞말_날짜_시각초.확장자 */
export function backupName(prefix, ext, now = new Date()) {
  const t = seoulStamp(now).replace(/[-:]/g, "").replace(" ", "_");
  return `${prefix}_${t}.${ext}`;
}

export const ledgerName = (prefix) => `백업대장_${prefix}.csv`;

const byNewest = (files) => [...files].sort((a, b) => String(b.createdTime).localeCompare(String(a.createdTime)));

/** 지울 것 — 새 것부터 keep 벌을 뺀 나머지 · keep 0 이면 없음 */
export function toRemove(files, keep) {
  return keep === 0 ? [] : byNewest(files).slice(keep);
}

export function ledgerLine(r) {
  return [r.checkedAt, r.folder, r.result, r.name, r.lastAt, r.size ?? "", (r.sig ?? "").slice(0, 12)].join(",");
}

function mimeOf(ext) {
  if (ext === "tar.gz" || ext === "gz") return "application/gzip";
  if (ext === "zip") return "application/zip";
  if (ext === "csv") return "text/csv";
  return "application/octet-stream";
}

/** 출입증 받기 */
async function accessToken(c, http) {
  const res = await http(tokenUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: c.clientId, client_secret: c.clientSecret, refresh_token: c.refreshToken, grant_type: "refresh_token" }).toString(),
  });
  if (!res.ok) throw new Error(`gdrive_token ${res.status}`);
  const body = await res.json();
  if (!body.access_token) throw new Error("gdrive_token empty");
  return body.access_token;
}

/** multipart 몸통 (설명 + 파일) */
function multipart(meta, mime, bytes) {
  const boundary = `bk${crypto.randomUUID().replace(/-/g, "")}`;
  const head = new TextEncoder().encode(`--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${boundary}\r\nContent-Type: ${mime}\r\n\r\n`);
  const tail = new TextEncoder().encode(`\r\n--${boundary}--\r\n`);
  const body = new Uint8Array(head.length + bytes.length + tail.length);
  body.set(head, 0);
  body.set(bytes, head.length);
  body.set(tail, head.length + bytes.length);
  return { body, type: `multipart/related; boundary=${boundary}` };
}

/**
 * 올리기 · 오래된 것 지우기 · 대장 한 줄
 *   → { result: "올림" | "안 바뀜", name, lastAt, size, removed, checkedAt, sig, folder }
 */
export async function driveBackup(env, http, input, ext, sig = "", now = new Date()) {
  const c = readConfig(env);
  const src = input instanceof Uint8Array ? fromBytes(input) : input;
  const auth = { Authorization: `Bearer ${await accessToken(c, http)}` };

  // 폴더 찾기 · 없으면 만들기
  const q = `name = '${c.folder.replace(/'/g, "\\'")}' and '${c.parent}' in parents and mimeType = '${folderMime}' and trashed = false`;
  let res = await http(`${api}?q=${encodeURIComponent(q)}&fields=files(id)`, { headers: auth });
  if (!res.ok) throw new Error(`gdrive_list ${res.status}`);
  let folder = (await res.json()).files?.[0]?.id;
  if (!folder) {
    res = await http(`${api}?fields=id`, {
      method: "POST",
      headers: { ...auth, "Content-Type": "application/json" },
      body: JSON.stringify({ name: c.folder, parents: [c.parent], mimeType: folderMime }),
    });
    if (!res.ok) throw new Error(`gdrive_folder ${res.status}`);
    folder = (await res.json()).id;
  }

  // 폴더 안 백업 · 대장
  const lq = `'${folder}' in parents and trashed = false and mimeType != '${folderMime}'`;
  res = await http(`${api}?q=${encodeURIComponent(lq)}&fields=files(id,name,createdTime,size,appProperties)&pageSize=1000`, { headers: auth });
  if (!res.ok) throw new Error(`gdrive_list ${res.status}`);
  const all = (await res.json()).files ?? [];
  const backups = all.filter((f) => String(f.name ?? "").startsWith(`${c.prefix}_`));
  const ledger = all.find((f) => f.name === ledgerName(c.prefix));
  const last = byNewest(backups)[0];
  const checkedAt = seoulStamp(now);

  let out;
  if (sig && last?.appProperties?.sig === sig) {
    out = { result: "안 바뀜", name: last.name, lastAt: seoulStamp(last.createdTime), size: last.size ?? "", removed: 0 };
  } else {
    const name = backupName(c.prefix, ext, now);
    const mime = mimeOf(ext);
    const meta = { name, parents: [folder], mimeType: mime, ...(sig ? { appProperties: { sig } } : {}) };
    let put;
    if (src.size > smallLimit) {
      put = await putResumable(http, auth, meta, mime, src);
    } else {
      const mp = multipart(meta, mime, await src.read(0, src.size));
      res = await http(`${upload}&fields=id,name,createdTime`, { method: "POST", headers: { ...auth, "Content-Type": mp.type }, body: mp.body });
      if (!res.ok) throw new Error(`gdrive_put ${res.status}`);
      put = await res.json();
    }
    const madeAt = put.createdTime ?? now.toISOString();
    const old = toRemove([...backups, { id: put.id, createdTime: madeAt }], c.keep);
    for (const f of old) {
      const d = await http(`${api}/${encodeURIComponent(f.id)}`, { method: "DELETE", headers: auth });
      if (!d.ok && d.status !== 404) throw new Error(`gdrive_remove ${d.status}`);
    }
    out = { result: "올림", name: put.name ?? name, lastAt: seoulStamp(madeAt), size: src.size, removed: old.length };
  }
  out = { ...out, checkedAt, sig, folder: c.folder };

  // 대장 한 줄
  const line = ledgerLine(out);
  if (ledger) {
    res = await http(`${api}/${encodeURIComponent(ledger.id)}?alt=media`, { headers: auth });
    if (!res.ok) throw new Error(`gdrive_ledger_get ${res.status}`);
    const text = (await res.text()).replace(/\n*$/, "\n") + line + "\n";
    res = await http(`https://www.googleapis.com/upload/drive/v3/files/${encodeURIComponent(ledger.id)}?uploadType=media`, {
      method: "PATCH", headers: { ...auth, "Content-Type": "text/csv; charset=UTF-8" }, body: new TextEncoder().encode(text),
    });
    if (!res.ok) throw new Error(`gdrive_ledger_put ${res.status}`);
  } else {
    const mp = multipart({ name: ledgerName(c.prefix), parents: [folder], mimeType: "text/csv" }, "text/csv; charset=UTF-8", new TextEncoder().encode(`﻿${ledgerHead}\n${line}\n`));
    res = await http(upload, { method: "POST", headers: { ...auth, "Content-Type": mp.type }, body: mp.body });
    if (!res.ok) throw new Error(`gdrive_ledger_new ${res.status}`);
  }
  return out;
}

// 명령줄
if (import.meta.url === `file://${process.argv[1]}`) {
  const file = process.argv[2];
  if (!file) {
    console.error("쓰는 법: node drive-backup.mjs <올릴 파일> [지문]");
    process.exit(2);
  }
  try {
    const out = await driveBackup((k) => process.env[k], fetch, await fromFile(file), extOf(file), process.argv[3] ?? "");
    console.log(`${out.result} · 확인 ${out.checkedAt} · 최종 백업 ${out.name} · 올린 일시 ${out.lastAt} · ${out.size} 바이트 · 지운 옛 백업 ${out.removed}벌 · 폴더 ${out.folder}`);
  } catch (e) {
    console.error(`::error title=드라이브 백업::${e.message}`);
    process.exit(1);
  }
}
