// Offline asset build only. Set PLAYWRIGHT_MODULE and CHROMIUM_PATH if these
// tools are installed outside the project. Production has no rendering dependency.
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {readFile,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});
await page.setContent('<canvas width="1280" height="720"></canvas>');
const source=await readFile(new URL('./engineering-signal-scene.mjs',import.meta.url),'utf8');
await page.addScriptTag({content:source.replace('export function','function')});
const target=fileURLToPath(new URL('../../public/media/engineering-signal.mp4',import.meta.url));
await mkdir(fileURLToPath(new URL('../../public/media',import.meta.url)),{recursive:true});
const encoder=spawn('ffmpeg',['-y','-f','image2pipe','-vcodec','png','-framerate','20','-i','pipe:0','-an','-c:v','libx264','-preset','slow','-crf','27','-pix_fmt','yuv420p','-movflags','+faststart',target],{stdio:['pipe','ignore','pipe']});
let log='';encoder.stderr.on('data',d=>{log+=d;});
const finished=once(encoder,'exit');
try{
  for(let frame=0;frame<200;frame++){
    const data=await page.evaluate(p=>{const c=document.querySelector('canvas');drawEngineeringSignal(c.getContext('2d'),1280,720,p);return c.toDataURL('image/png').split(',')[1];},frame/200);
    if(!encoder.stdin.write(Buffer.from(data,'base64'))) await once(encoder.stdin,'drain');
  }
  encoder.stdin.end();
  const [code]=await finished;if(code!==0)throw new Error(log);
  console.log(`Created ${target}: 10-second original loop, 1280×720, 20 fps, no audio.`);
}finally{await browser.close();}
