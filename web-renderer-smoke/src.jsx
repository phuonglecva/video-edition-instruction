import React from 'react';
import {createRoot} from 'react-dom/client';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Video, Audio} from '@remotion/media';
import {renderMediaOnWeb, canRenderMediaOnWeb} from '@remotion/web-renderer';

function Scene({videoUrl, voiceUrl, sfxUrl}) {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{backgroundColor:'#263247'}}>
    <Video src={videoUrl} style={{width:'100%',height:'100%',objectFit:'cover'}} />
    <Sequence from={3}><Audio src={voiceUrl} volume={0.8}/></Sequence>
    <Sequence from={2}><Audio src={sfxUrl} volume={0.25}/></Sequence>
    <div style={{position:'absolute',bottom:70,left:20,right:20,textAlign:'center',font:'bold 24px sans-serif',color:frame<25?'white':'#ff718a',textShadow:'0 2px 4px black'}}>Cổ mở hay cổ cao?</div>
  </AbsoluteFill>;
}
function App() {
  const [status,setStatus]=React.useState('Chọn video, voice và SFX');
  const [files,setFiles]=React.useState({});
  const choose=(key,event)=>setFiles(previous=>({...previous,[key]:event.target.files[0]}));
  const test=async()=>{
    try {
      if(!files.video||!files.voice||!files.sfx)throw new Error('Cần chọn cả ba file');
      setStatus('Đang kiểm tra hỗ trợ');
      const capability=await canRenderMediaOnWeb({width:270,height:480,videoCodec:'h264',audioCodec:'aac'});
      if(!capability.canRender){setStatus('Không hỗ trợ: '+JSON.stringify(capability));return;}
      setStatus('Đang render');
      const urls=[files.video,files.voice,files.sfx].map(file=>URL.createObjectURL(file));
      const result=await renderMediaOnWeb({composition:{id:'Test',component:Scene,durationInFrames:60,fps:30,width:270,height:480,defaultProps:{videoUrl:urls[0],voiceUrl:urls[1],sfxUrl:urls[2]}},isProduction:false});
      const blob=await result.getBlob();
      const url=URL.createObjectURL(blob); const link=document.createElement('a'); link.href=url; link.download='remotion-smoke.mp4'; link.click();
      setStatus('Hoàn tất '+blob.size+' bytes');
    } catch(error){setStatus('Lỗi: '+(error?.stack||error));}
  };
  return <main><h1>Kiểm tra Remotion Web Renderer</h1><p>Chọn ba file để dựng thử 2 giây.</p><label>Video <input type="file" accept="video/*" onChange={e=>choose('video',e)}/></label><label>Voice <input type="file" accept="audio/*" onChange={e=>choose('voice',e)}/></label><label>SFX <input type="file" accept="audio/*" onChange={e=>choose('sfx',e)}/></label><button onClick={test}>Chạy kiểm tra</button><pre>{status}</pre></main>;
}
createRoot(document.getElementById('root')).render(<App/>);
