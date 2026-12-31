// usage: node renderEp.cjs <ep> stills t1,t2 | video out.mp4 | reel-stills tau1,tau2 | reel out.mp4
const fs=require('fs'),path=require('path'),{spawn,execFileSync}=require('child_process');
const {chromium}=require('playwright');
const [ep,mode,arg]=process.argv.slice(2);const ed=path.join(__dirname,ep);
const tl=fs.readFileSync(`${ed}/timeline.json`,'utf8');const TL=JSON.parse(tl);
const cfg=fs.existsSync(`${ed}/reel.json`)?JSON.parse(fs.readFileSync(`${ed}/reel.json`,'utf8')):{segments:[]};
const html=fs.readFileSync(path.join(__dirname,`${ep}.html`),'utf8').replace('TIMELINE_JSON',tl);
const built=path.join(__dirname,`${ep}.built.html`);fs.writeFileSync(built,html);
const FPS=30,reel=mode.startsWith('reel');
const W=reel?1080:1920,H=reel?1920:1080;
const segs=cfg.segments||[];const offs=[];let acc=0;for(const s of segs){offs.push(acc);acc+=s.b-s.a}
const reelTotal=acc;
function reelAt(tau){let k=segs.length-1;for(let i=0;i<segs.length;i++){if(tau<offs[i]+(segs[i].b-segs[i].a)){k=i;break}}
  const s=segs[k],lt=tau-offs[k];const flash=k>0?Math.max(0,1-lt/.35)*.85:0;return {t:s.a+lt,o:{min:s.min,max:s.max,flash}}}
(async()=>{
  const b=await chromium.launch();const p=await b.newPage({viewport:{width:W,height:H},deviceScaleFactor:1});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto('file://'+built+(reel?'#reel':''));await p.evaluate(()=>window.READY);await p.waitForTimeout(300);
  const draw=async(t,o)=>p.evaluate(([t,o])=>window.render(t,o),[t,o||{}]);
  if(mode==='stills'||mode==='reel-stills'){
    fs.mkdirSync(`${ed}/stills`,{recursive:true});
    for(const v of arg.split(',').map(Number)){
      if(reel){const r=reelAt(v);await draw(r.t,r.o)}else await draw(v);
      const name=(reel?'r':'t')+(Number.isInteger(v)?String(v).padStart(6,'0'):String(v).padStart(6,'0'));
      await p.screenshot({path:`${ed}/stills/${name}.png`});
    }
  }else{
    let audio=`${ed}/audio/narration_timed.wav`,dur=TL.total;
    if(reel){
      audio=`${ed}/audio/reel.wav`;dur=reelTotal;
      const fc=segs.map((s,i)=>`[0:a]atrim=start=${s.a}:end=${s.b},asetpts=PTS-STARTPTS,afade=t=in:d=0.08,afade=t=out:st=${(s.b-s.a-0.12).toFixed(3)}:d=0.12[a${i}]`).join(';')+';'+segs.map((_,i)=>`[a${i}]`).join('')+`concat=n=${segs.length}:v=0:a=1[out]`;
      execFileSync('ffmpeg',['-y','-v','error','-i',`${ed}/audio/narration_timed.wav`,'-filter_complex',fc,'-map','[out]',audio]);
    }
    const N=Math.round(dur*FPS);
    const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(FPS),'-i','-','-i',audio,'-c:v','libx264','-crf','19','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',path.resolve(arg)],{stdio:['pipe','inherit','inherit']});
    for(let f=0;f<N;f++){
      const tau=f/FPS;if(reel){const r=reelAt(tau);await draw(r.t,r.o)}else await draw(tau);
      const buf=await p.screenshot({type:'jpeg',quality:93});
      if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
      if(f%300===0)console.log('frame',f,'/',N);
    }
    ff.stdin.end();await new Promise(r=>ff.on('close',r));
  }
  console.log(errs.length?'ERRORS:\n'+[...new Set(errs)].slice(0,20).join('\n'):'no page errors');
  await b.close();
})();
