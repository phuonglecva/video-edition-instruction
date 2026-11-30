import React from 'react';
import {createRoot} from 'react-dom/client';
import {ProComposition} from './ProComposition.jsx';
import {renderMediaOnWeb, canRenderMediaOnWeb} from '@remotion/web-renderer';

function Scene({videoUrl, voiceUrl, sfxUrl}) {
  return <ProComposition
    beats={[
      {id:'opening',src:videoUrl,out_in_frame:0,out_out_frame:30,source_in_frame:0,muted:true,
       zoom:[1,1.08,1.03],callouts:[{text:'Chi tiết',keyframes:[{frame:3,x:500,y:900},{frame:25,x:540,y:880}],labelOffset:{x:-260,y:-170}}]},
      {id:'comparison',out_in_frame:30,out_out_frame:60,
       split:{first:{src:videoUrl,trimBefore:0},second:{src:videoUrl,trimBefore:20}}}
    ]}
    words={[{text:'Cổ',start_ms:100,end_ms:350},{text:'mở',start_ms:350,end_ms:650},
      {text:'hay',start_ms:700,end_ms:920},{text:'cổ',start_ms:950,end_ms:1200},{text:'cao?',start_ms:1200,end_ms:1700}]}
    audio={[{src:voiceUrl,startFrame:3,durationInFrames:55,volume:.8},
      {src:sfxUrl,startFrame:2,durationInFrames:25,volume:.25}]}/>;
}
function App() {
  const [status,setStatus]=React.useState('Chọn video, voice và SFX');
  const [files,setFiles]=React.useState({});
  const choose=(key,event)=>setFiles(previous=>({...previous,[key]:event.target.files[0]}));
  const test=async()=>{
    try {
      if(!files.video||!files.voice||!files.sfx)throw new Error('Cần chọn cả ba file');
      setStatus('Đang kiểm tra hỗ trợ');
      const capability=await canRenderMediaOnWeb({width:1080,height:1920,videoCodec:'h264',audioCodec:'aac'});
      if(!capability.canRender){setStatus('Không hỗ trợ: '+JSON.stringify(capability));return;}
      setStatus('Đang render');
      const urls=[files.video,files.voice,files.sfx].map(file=>URL.createObjectURL(file));
      const result=await renderMediaOnWeb({composition:{id:'Test',component:Scene,durationInFrames:60,fps:30,width:1080,height:1920,defaultProps:{videoUrl:urls[0],voiceUrl:urls[1],sfxUrl:urls[2]}},isProduction:false});
      const blob=await result.getBlob();
      const url=URL.createObjectURL(blob); const link=document.createElement('a'); link.href=url; link.download='remotion-smoke.mp4'; link.click();
      setStatus('Hoàn tất '+blob.size+' bytes');
    } catch(error){setStatus('Lỗi: '+(error?.stack||error));}
  };
  return <main><h1>Kiểm tra Remotion Web Renderer</h1><p>Chọn ba file để dựng thử 2 giây.</p><label>Video <input type="file" accept="video/*" onChange={e=>choose('video',e)}/></label><label>Voice <input type="file" accept="audio/*" onChange={e=>choose('voice',e)}/></label><label>SFX <input type="file" accept="audio/*" onChange={e=>choose('sfx',e)}/></label><button onClick={test}>Chạy kiểm tra</button><pre>{status}</pre></main>;
}
createRoot(document.getElementById('root')).render(<App/>);
