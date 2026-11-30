import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame} from 'remotion';
import {Video, Audio} from '@remotion/media';
import {KaraokeCaption, KeyframedCallout, MaskReveal, SplitScreen} from './VisualComponents.jsx';

const clamp = {extrapolateLeft:'clamp',extrapolateRight:'clamp'};

function Clip({beat}) {
  const frame = useCurrentFrame();
  const length = beat.out_out_frame - beat.out_in_frame;
  const zoom = beat.zoom || [1,1,1];
  const scale = interpolate(frame,[0,Math.max(1,Math.floor(length*.2)),Math.max(2,length-1)],zoom,clamp);
  const base = beat.split
    ? <SplitScreen first={beat.split.first} second={beat.split.second} direction={beat.split.direction}/>
    : <Video src={beat.src} trimBefore={beat.source_in_frame || 0} playbackRate={beat.playback_rate || 1}
        muted={beat.muted ?? false} volume={beat.volume ?? 1}
        style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:beat.objectPosition || 'center'}}/>;
  return <AbsoluteFill style={{overflow:'hidden',backgroundColor:'#fff9f4'}}>
    <AbsoluteFill style={{transform:`scale(${scale})`}}>{base}</AbsoluteFill>
    {beat.reveal && <MaskReveal {...beat.reveal}>
      <Video src={beat.reveal.src} trimBefore={beat.reveal.trimBefore || 0} muted
        style={{width:'100%',height:'100%',objectFit:'cover'}}/>
    </MaskReveal>}
    {beat.callouts?.map((callout,index)=><KeyframedCallout key={index} {...callout}/>)}
  </AbsoluteFill>;
}

/**
 * Video sources are local object URLs or permitted URLs; out frames form a monotonic timeline.
 * Overlay keyframes are beat-relative; caption word times are global output milliseconds.
 */
export function ProComposition({beats = [], words = [], audio = []}) {
  return <AbsoluteFill style={{backgroundColor:'#fff9f4'}}>
    {beats.map((beat,index)=><Sequence key={beat.id || index} from={beat.out_in_frame}
      durationInFrames={beat.out_out_frame-beat.out_in_frame}><Clip beat={beat}/></Sequence>)}
    {audio.map((track,index)=><Sequence key={track.id || index} from={track.startFrame}
      durationInFrames={track.durationInFrames}><Audio src={track.src}
        trimBefore={track.trimBefore || 0} volume={track.volume ?? 1}/></Sequence>)}
    <KaraokeCaption words={words}/>
  </AbsoluteFill>;
}
