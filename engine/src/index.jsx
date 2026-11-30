import React from 'react';
import {AbsoluteFill,Composition,Sequence,OffthreadVideo,staticFile,useCurrentFrame,useVideoConfig,interpolate,registerRoot} from 'remotion';
import {HookOutro,hookScale,requireHookOutro} from './HookOutro';
const palette={cream:'#fff9f4',navy:'#263247',coral:'#ff718a',mint:'#a8e6cf'};
const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'};
function Caption({words=[],keyword=false,offset=0}){
 const f=useCurrentFrame(),{fps}=useVideoConfig(), ms=(f+offset)*1000/fps;
 const ix=words.findIndex(w=>ms>=w.start_ms&&ms<w.end_ms);
 if(ix<0)return null;
 const group=words.slice(Math.floor(ix/4)*4,Math.floor(ix/4)*4+4);
 return <div style={{position:'absolute',bottom:310,left:96,right:96,textAlign:'center',fontFamily:'Nunito Sans, sans-serif',fontSize:62,fontWeight:700,color:palette.navy,lineHeight:1.3}}>
 <span style={{background:palette.cream,borderRadius:26,padding:'12px 24px',boxDecorationBreak:'clone'}}>
 {group.map((w,i)=><span key={i} style={{display:'inline-block',background:w===words[ix]?palette.coral:'transparent',borderRadius:10,padding:'0 6px',transform:keyword&&w===words[ix]?'scale(1.06)':'none'}}>{w.text} </span>)}
 </span></div>;
}
function Beat({beat}){
 const f=useCurrentFrame(),{fps}=useVideoConfig(),p=beat.presets||[];
 const punch=p.includes('punch_detail'),payoff=p.includes('payoff_hit');
 const scale=beat.intro?hookScale(f,fps,'intro',beat.intro.cue_frame??0):punch||payoff?interpolate(f,[0,Math.max(1,Math.round(fps*.23)),Math.max(2,Math.round(fps*.5))],[1,1.13,1.08],clamp):1;
 return <AbsoluteFill style={{backgroundColor:palette.cream,overflow:'hidden'}}>
 <OffthreadVideo src={staticFile(beat.source)} startFrom={Math.round(beat.source_in_s*fps)} playbackRate={beat.playback_rate||1} muted={beat.mute_original===true} volume={beat.intro||beat.outro?(beat.reality_volume??.14):1} style={{width:'100%',height:'100%',objectFit:'cover',transform:'scale('+scale+')'}}/>
 {payoff&&f<fps*.5?<div style={{position:'absolute',top:210,right:150,fontSize:88,color:palette.coral,opacity:interpolate(f,[0,fps*.15,fps*.5],[0,1,0],clamp)}}>✦</div>:null}
 {!beat.intro&&!beat.outro&&(p.includes('karaoke')||p.includes('keyword_pop'))?<Caption words={beat.words} offset={beat.out_in_frame} keyword={p.includes('keyword_pop')}/>:null}
 {beat.intro?<HookOutro spec={beat.intro} kind="intro" offset={beat.out_in_frame}/>:null}
 {beat.outro?<HookOutro spec={beat.outro} kind="outro" offset={beat.out_in_frame}/>:null}
 </AbsoluteFill>;
}
function Edit({beats=[]}){return <AbsoluteFill style={{backgroundColor:palette.cream}}>{beats.map(b=><Sequence key={b.id} from={b.out_in_frame} durationInFrames={b.out_out_frame-b.out_in_frame}><Beat beat={b}/></Sequence>)}</AbsoluteFill>;}
function Smoke(){const f=useCurrentFrame(),{fps}=useVideoConfig();return <AbsoluteFill style={{backgroundColor:palette.cream,justifyContent:'center',alignItems:'center',color:palette.navy,fontSize:80,fontWeight:700,fontFamily:'sans-serif'}}><div style={{transform:'scale('+interpolate(f,[0,fps-1],[.92,1.05],clamp)+')'}}>Family Motion V6</div></AbsoluteFill>;}
function Root(){return <><Composition id="Smoke" component={Smoke} durationInFrames={30} fps={30} width={1080} height={1920}/><Composition id="Edit" component={Edit} durationInFrames={30} fps={30} width={1080} height={1920} defaultProps={{beats:[],durationInFrames:30,fps:30}} calculateMetadata={({props})=>{requireHookOutro(props);return {durationInFrames:props.durationInFrames,fps:props.fps};}}/></>;}
registerRoot(Root);
