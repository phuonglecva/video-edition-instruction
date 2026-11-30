import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile,useCurrentFrame,useVideoConfig,interpolate} from 'remotion';
const C={cream:'#fff9f4',navy:'#263247',coral:'#ff718a',mint:'#a8e6cf'};
const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'};
export function hookScale(frame,fps,kind,cue=0){if(kind!=='intro')return 1; const t=frame-cue;return interpolate(t,[0,Math.max(1,Math.round(fps*.10)),Math.max(2,Math.round(fps*.35))],[1,1.15,1.05],clamp);}
export function HookOutro({spec,offset=0,kind}){
 const f=useCurrentFrame(),{fps}=useVideoConfig();
 const ms=(f+offset)*1000/fps, words=spec.words||[],ix=words.findIndex(w=>ms>=w.start_ms&&ms<w.end_ms);
 const cue=spec.cue_frame??0,rel=f-cue;
 const word=ix>=0?words[ix]:null;
 const group=ix>=0?words.slice(Math.floor(ix/3)*3,Math.floor(ix/3)*3+3):[];
 const age=word?Math.max(0,ms-word.start_ms):0;
 const scale=interpolate(age,[0,75,180],[.9,1.15,1],clamp);
 const fade=interpolate(rel,[0,Math.max(1,Math.round(fps*.06)),Math.max(2,Math.round(fps*.20))],[0,.22,0],clamp);
 const top=spec.caption_top??1120;
 const accent=kind==='intro'?C.coral:C.mint;
 return <AbsoluteFill style={{pointerEvents:'none'}}>
 {kind==='intro'&&spec.pulse!==false&&rel>=0&&rel<fps*.22?<div style={{position:'absolute',left:90,top:230,width:170,height:170,borderRadius:44,border:'18px solid '+accent,opacity:fade}}/>:null}
 {group.length>0?<div style={{position:'absolute',top,left:80,right:100,textAlign:'center',fontFamily:'Be Vietnam Pro, Nunito Sans, sans-serif',fontWeight:800,fontSize:76,lineHeight:1.18,color:C.navy,textShadow:'0 3px 10px #26324722'}}>
 <span style={{background:C.cream,padding:'10px 22px',borderRadius:26,boxDecorationBreak:'clone'}}>
 {group.map((w,i)=><span key={i} style={{display:'inline-block',padding:'0 8px',borderRadius:12,background:w===word?accent:'transparent',transform:w===word?'scale('+scale+')':'none'}}>{w.text}{' '}</span>)}
 </span></div>:null}
 {kind==='outro'&&spec.cta?<div style={{position:'absolute',left:120,right:140,bottom:225,textAlign:'center',fontFamily:'Nunito Sans,sans-serif',fontSize:46,fontWeight:700,color:C.navy,background:C.mint,padding:'18px',borderRadius:36,opacity:interpolate(f,[0,Math.max(1,fps*.25)],[0,1],clamp),transform:'translateY('+interpolate(f,[0,Math.max(1,fps*.25)],[24,0],clamp)+'px)'}}>{spec.cta}</div>:null}
 <Sequence from={spec.voice_start_frame??0}><Audio src={staticFile(spec.voice)} volume={spec.voice_volume??.88}/></Sequence>
 <Sequence from={spec.sfx_start_frame??cue}><Audio src={staticFile(spec.sfx)} volume={spec.sfx_volume??.48}/></Sequence>
 </AbsoluteFill>;
}
export function requireHookOutro(props){
 const b=props.beats||[];if(!b.length)throw Error('No footage beats');
 for(const [kind,beat,skip] of [['intro',b[0],props.skipIntro],['outro',b[b.length-1],props.skipOutro]]){
 if(skip===true)continue;const s=beat[kind];
 if(!s||!s.voice||!s.sfx||!Array.isArray(s.words)||!s.words.length||!s.template)throw Error('Missing '+kind+' production assets: actual VO, SFX, aligned words and template required');
 if(s.voice_id!=='5OgQc7THj9iM54NFMnR7'||s.model_id!=='eleven_v4')throw Error('Wrong '+kind+' voice configuration');
 if(kind==='outro'&&!s.cta)throw Error('Missing outro CTA');
 if(s.words.some(w=>typeof w.text!=='string'||!Number.isFinite(w.start_ms)||!Number.isFinite(w.end_ms)||w.end_ms<=w.start_ms))throw Error('Invalid aligned '+kind+' word timings');
 }
}
