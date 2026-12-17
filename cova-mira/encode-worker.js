/* Local fallback for browsers where WebCodecs is unavailable on a Wi-Fi URL.
   Only the worker sees pixels. It consumes a short range at a time; at 720p
   it never needs the raw RGBA for more than six consecutive images. */
'use strict';
importScripts('ffmpeg-core.js');
let core,video=[],frames=0,files={},fps,w,h,audio,total;
const script=new URL('ffmpeg-core.js',self.location.href).href;
const wasm=new URL('ffmpeg-core.wasm',self.location.href).href;
function exec(...args){
  core.reset();
  const code=core.exec('-hide_banner','-loglevel','error',...args);
  if(code!==0)throw Error('Не удалось собрать видео на этом устройстве. Можно сохранить серию PNG.');
}
function erase(name){try{core.FS.unlink(name)}catch{}}
function encode({pixels,used}){
  const count=used/(w*h*4);
  if(!Number.isInteger(count)||count<=0||frames+count>total)throw Error('Проверьте размер кадра.');
  const bytes=new Uint8Array(pixels,0,used);
  try{
   core.FS.writeFile('raw.rgba',bytes,{canOwn:true});
   // No reordered frames. Every batch starts with its own parameter sets
   // and an IDR, so that concatenating the Annex B streams is lossless.
   exec('-f','rawvideo','-pix_fmt','rgba','-s',w+'x'+h,'-framerate',String(fps),'-i','raw.rgba',
        '-an','-c:v','libx264','-pix_fmt','yuv420p','-preset','ultrafast','-tune','zerolatency',
        '-crf','16','-bf','0','-x264-params','repeat-headers=1:scenecut=0','-threads','1','-f','h264','part.264');
   video.push(core.FS.readFile('part.264'));
   frames+=count;
  }finally{erase('raw.rgba');erase('part.264')}
}
async function finish(){
 if(frames!==total)throw Error('Не все кадры готовы.');
 const bytes=new Uint8Array(await new Blob(video).arrayBuffer());
 video=[];
 core.FS.writeFile('picture.264',bytes,{canOwn:true});
 const input=['-fflags','+genpts','-r',String(fps),'-f','h264','-i','picture.264'],output=['-map','0:v:0','-c:v','copy'];
 if(audio){
   core.FS.writeFile('sound',new Uint8Array(audio.data),{canOwn:true});
   input.push('-i','sound');output.push('-map','1:a:0');
   if(audio.copy)output.push('-c:a','copy');
   else {
     const offset=Math.round(audio.offset*44100);
     const chain=['aresample=44100','asetpts=PTS-STARTPTS'];
     if(offset>0)chain.push('adelay='+offset+'S:all=1');
     if(offset<0)chain.push('atrim=start_sample='+(-offset),'asetpts=PTS-STARTPTS');
     chain.push('volume='+audio.level,'apad','atrim=end_sample='+Math.round(frames*44100/fps));
     output.push('-af',chain.join(','),'-c:a','aac','-ar','44100','-ac','2','-b:a','160k')
   }
   output.push('-t',String(audio.copy?Math.max(frames/fps,audio.end||0):frames/fps));
 }
 exec(...input,...output,'-movflags','+faststart','-video_track_timescale',String(fps*1024),'clip.mp4');
 return core.FS.readFile('clip.mp4')
}
self.onmessage=async({data:d})=>{
 try {
    if(d.type==='start'){
      ({w,h,fps,total,audio}=d);
      core=await createFFmpegCore({mainScriptUrlOrBlob:script+'#'+btoa(JSON.stringify({wasmURL:wasm}))});
    }else if(d.type==='batch'){
      encode(d);
      self.postMessage({pixels:d.pixels},[d.pixels]);return
    }else if(d.type==='finish'){
      const file=await finish();
      self.postMessage({file},[file.buffer]);return
    }else throw Error('Неизвестная команда');
    self.postMessage({ok:true})
 }catch(e){self.postMessage({error:e?.message||'Не удалось сохранить видео.'})}
};
