const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const fs=require('fs'),path=require('path'),cp=require('child_process');
const SITE=__dirname+'/site', LF='/home/claude/work/loveflow', OUT=__dirname+'/out'; fs.mkdirSync(OUT,{recursive:true});
const MIME={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.webp':'image/webp','.json':'application/json','.mp3':'audio/mpeg','.woff2':'font/woff2'};
function serve(r,root,q){ if(q.endsWith('/'))q+='index.html'; let f=path.join(root,q); if(!fs.existsSync(f)&&fs.existsSync(f+'/index.html'))f=f+'/index.html'; if(!fs.existsSync(f)&&root===SITE){ f=SITE+'/404.html'; } return fs.existsSync(f)?r.fulfill({status:200,body:fs.readFileSync(f),headers:{'content-type':MIME[path.extname(f)]||'application/octet-stream'}}):r.fulfill({status:404,body:''}); }
module.exports=async function(name,scenario,opt){
  opt=opt||{}; const VW=412,VH=732, rec=!opt.probe;
  const b=await chromium.launch();
  const ctx=await b.newContext({viewport:{width:VW,height:VH},deviceScaleFactor:2,locale:'ko-KR',isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (Linux; Android 14; SM-S921N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36'});
  await ctx.addInitScript({path:__dirname+'/overlay.js'}); if(opt.init) await ctx.addInitScript(opt.init);
  const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
  const FD=OUT+'/fr_'+name; cp.execSync('rm -rf "'+FD+'" && mkdir -p "'+FD+'"'); const frames=[]; let fn=0; let cdp;
  if(rec){ cdp=await ctx.newCDPSession(p); cdp.on('Page.screencastFrame',async f=>{ const n=String(++fn).padStart(6,'0'); fs.writeFileSync(FD+'/'+n+'.jpg',Buffer.from(f.data,'base64')); frames.push([n,f.metadata.timestamp]); try{ await cdp.send('Page.screencastFrameAck',{sessionId:f.sessionId}); }catch(e){} });
    await cdp.send('Page.startScreencast',{format:'jpeg',quality:90,maxWidth:VW*2,maxHeight:VH*2,everyNthFrame:1}); }
  await p.route('**/*',async r=>{ const u=new URL(r.request().url()); const q=decodeURIComponent(u.pathname);
    if(u.hostname==='uriyagi.kr'||u.hostname==='www.uriyagi.kr'){ if(q==='/__t.html') return r.fulfill({status:200,body:fs.readFileSync(__dirname+'/title.html'),headers:{'content-type':'text/html; charset=utf-8'}}); if(q==='/__c.html') return r.fulfill({status:200,body:fs.readFileSync(__dirname+'/cover.html'),headers:{'content-type':'text/html; charset=utf-8'}}); if(q==='/__shot.png') return r.fulfill({status:200,body:fs.readFileSync(__dirname+'/cardshot.png'),headers:{'content-type':'image/png'}}); if(q==='/__pc.png') return r.fulfill({status:200,body:fs.readFileSync(__dirname+'/papercard.png'),headers:{'content-type':'image/png'}}); if(q==='/__paper.jpg') return r.fulfill({status:200,body:fs.readFileSync(__dirname+'/paper.jpg'),headers:{'content-type':'image/jpeg'}}); return serve(r,SITE,q); }
    if(u.hostname.endsWith('loveflow.ai.kr')) return serve(r,LF,q);
    if(u.hostname==='script.google.com'&&opt.gas){ let pp={}; const rq=r.request(); if(rq.method()==='POST'){ try{ pp=JSON.parse(rq.postData()||'{}'); }catch(e){ try{ new URLSearchParams(rq.postData()).forEach((v,k)=>pp[k]=v); }catch(e2){} } } else { u.searchParams.forEach((v,k)=>pp[k]=v); }
      const res=await opt.gas(pp); const body=rq.method()==='GET'&&pp.callback?(pp.callback+'('+JSON.stringify(res)+')'):JSON.stringify(res); return r.fulfill({status:200,body,headers:{'content-type':'application/json','access-control-allow-origin':'*'}}); }
    if(u.hostname.includes('fonts.g')||u.hostname.includes('jsdelivr')||u.hostname.includes('cdnjs')) return r.continue().catch(()=>r.abort());
    return r.abort(); });
  const T={ p, wait:ms=>p.waitForTimeout(ms),
    go:async(url,ms)=>{ await p.goto(url); await p.waitForTimeout(ms||1500); },
    cap:async(t,s,ms,top)=>{ await p.evaluate(([a,c,tp])=>window.__cap&&window.__cap(a,c,tp),[t||'',s||'',!!top]); await p.waitForTimeout(ms||1800); },
    tap:async(sel,ms)=>{ const el=p.locator(sel).first(); await el.evaluate(e=>e.scrollIntoView({block:'center',behavior:'smooth'})); await p.waitForTimeout(600); const bb=await el.boundingBox(); if(bb){ await p.evaluate(([x,y])=>window.__tap&&window.__tap(x,y),[bb.x+bb.width/2,bb.y+bb.height/2]); } await p.waitForTimeout(300); await el.click({force:true}); await p.waitForTimeout(ms||1200); },
    toSel:async(sel,ms,blk)=>{ await p.locator(sel).first().evaluate((e,b)=>e.scrollIntoView({behavior:'smooth',block:b||'center'}),blk); await p.waitForTimeout(ms||1000); },
    scroll:async(y,ms)=>{ await p.evaluate(yy=>window.scrollBy({top:yy,behavior:'smooth'}),y); await p.waitForTimeout(ms||1000); },
    shot:async(n)=>{ await p.screenshot({path:OUT+'/'+n+'.png'}); },
  };
  try{ await scenario(T); }catch(e){ console.log('SCENARIO FAIL',e.message.split('\n').slice(0,3).join(' | ')); await p.screenshot({path:OUT+'/fail.png'}).catch(()=>{}); }
  await p.waitForTimeout(400); if(rec){ try{ await cdp.send('Page.stopScreencast'); }catch(e){} } await ctx.close(); await b.close();
  console.log('errors',errs.length,errs.slice(0,4));
  if(!rec||!frames.length) return;
  let lst=''; for(let i=0;i<frames.length;i++){ const d=i+1<frames.length?Math.max(0.001,frames[i+1][1]-frames[i][1]):0.6; lst+="file '"+FD+'/'+frames[i][0]+".jpg'\nduration "+d.toFixed(4)+"\n"; } lst+="file '"+FD+'/'+frames[frames.length-1][0]+".jpg'\n"; fs.writeFileSync(FD+'/list.txt',lst);
  const out=OUT+'/'+name+'.mp4';
  cp.execSync(`ffmpeg -y -loglevel error -f concat -safe 0 -i "${FD}/list.txt" -vf "scale=1080:1920:flags=lanczos,fps=30,format=yuv420p" -c:v libx264 -preset veryfast -crf 20 -movflags +faststart "${out}"`);
  console.log('VIDEO',out);
};
