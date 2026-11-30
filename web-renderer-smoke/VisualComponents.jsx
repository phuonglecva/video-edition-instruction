import React, {useMemo} from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Video} from '@remotion/media';
import {groupWords, pointAtFrame} from './timing.mjs';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const ease = {...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1)};

/** Aligned words are in output timeline milliseconds. */
export function KaraokeCaption({words = [], timelineOffset = 0, bottom = 300, fontSize = 62,
  color = '#fff', activeColor = '#ffe29a', maxWords = 5}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame + timelineOffset) * 1000 / fps;
  const groups = useMemo(() => groupWords(words, {maxWords}), [words, maxWords]);
  const group = groups.find(phrase => ms >= phrase[0].start_ms - 100 &&
    ms < phrase[phrase.length - 1].end_ms + 140);
  if (!group) return null;
  const start = group[0].start_ms;
  const end = group[group.length - 1].end_ms;
  const fadeIn = interpolate(ms, [start - 100, start + 70], [0, 1], clamp);
  const fadeOut = interpolate(ms, [end, end + 140], [1, 0], clamp);
  const y = interpolate(ms, [start - 100, start + 100], [8, 0], ease);
  return <div style={{position:'absolute',left:90,right:120,bottom,textAlign:'center',
    fontFamily:'Nunito Sans, sans-serif',fontSize,fontWeight:700,lineHeight:1.25,
    color,textShadow:'0 2px 4px #000b, 0 4px 14px #0009',
    opacity:Math.min(fadeIn,fadeOut),transform:`translateY(${y}px)`,pointerEvents:'none'}}>
    {group.map((word,index) => {
      const active = ms >= word.start_ms && ms < word.end_ms;
      return <span key={word.start_ms + '-' + index} style={{
        color:active ? activeColor : color,transition:'none',display:'inline-block',
        marginRight:'.22em',whiteSpace:'pre-wrap'
      }}>{word.text}</span>;
    })}
  </div>;
}

/** Two real clips, with independent offsets and a vertical or horizontal split. */
export function SplitScreen({first, second, direction = 'vertical', divider = '#fff9f4', dividerWidth = 6}) {
  if (!first?.src || !second?.src) throw new Error('SplitScreen requires two actual video sources');
  const vertical = direction === 'vertical';
  const panels = [first, second];
  return <AbsoluteFill style={{display:'flex',flexDirection:vertical?'row':'column',overflow:'hidden'}}>
    {panels.map((panel,index) => <div key={index} style={{position:'relative',overflow:'hidden',
      flex:'1 1 0',minWidth:0,minHeight:0,
      ...(index===0 ? (vertical ? {borderRight:`${dividerWidth}px solid ${divider}`} :
        {borderBottom:`${dividerWidth}px solid ${divider}`}) : {})}}>
      <Video src={panel.src} trimBefore={panel.trimBefore ?? 0} muted={panel.muted ?? true}
        style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:panel.objectPosition || 'center'}} />
      {panel.label && <div style={{position:'absolute',bottom:30,left:20,right:20,textAlign:'center',
        color:'#fff',font:'700 42px Nunito Sans, sans-serif',textShadow:'0 2px 8px #000b'}}>{panel.label}</div>}
    </div>)}
  </AbsoluteFill>;
}

/** Reveal one layer with a moving geometric clip; this is not subject roto. */
export function MaskReveal({children, fromFrame = 0, duration = 15, direction = 'left'}) {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [fromFrame, fromFrame + Math.max(duration,1)], [0, 100], ease);
  const hidden = 100 - progress;
  const insets = {left:`0 ${hidden}% 0 0`, right:`0 0 0 ${hidden}%`,
    up:`0 0 ${hidden}% 0`, down:`${hidden}% 0 0 0`};
  return <AbsoluteFill style={{clipPath:`inset(${insets[direction] || insets.left})`}}>{children}</AbsoluteFill>;
}

/** Editor-supplied keyframes; coordinates are pixels in the composition. */
export function KeyframedCallout({keyframes, text, labelOffset = {x:120,y:-100},
  color = '#fff9f4', accent = '#ff718a', startFrame, endFrame}) {
  const frame = useCurrentFrame();
  if (!Array.isArray(keyframes) || keyframes.length === 0) return null;
  const first = startFrame ?? keyframes[0].frame;
  const last = endFrame ?? keyframes[keyframes.length - 1].frame;
  if (frame < first || frame > last) return null;
  const target = pointAtFrame(keyframes, frame);
  const labelX = target.x + labelOffset.x;
  const labelY = target.y + labelOffset.y;
  const opacity = interpolate(frame, [first,first+5], [0,1], clamp);
  return <AbsoluteFill style={{pointerEvents:'none',opacity}}>
    <svg width="100%" height="100%" style={{position:'absolute',inset:0,overflow:'visible'}}>
      <path d={`M ${labelX} ${labelY} Q ${target.x + labelOffset.x * .45} ${target.y + labelOffset.y * .75} ${target.x} ${target.y}`}
        fill="none" stroke={color} strokeWidth="5" strokeLinecap="round"/>
      <circle cx={target.x} cy={target.y} r="10" fill={accent} stroke={color} strokeWidth="3"/>
    </svg>
    <div style={{position:'absolute',left:labelX,top:labelY-35,padding:'10px 20px',borderRadius:28,
      background:'rgba(255,249,244,.78)',color:'#263247',font:'700 42px Nunito Sans, sans-serif',
      boxShadow:'0 5px 18px #26324722'}}>{text}</div>
  </AbsoluteFill>;
}
