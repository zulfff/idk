"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { usePlaying } from "./movement";

export function Loop({name,hero=false}:{name:string,hero?:boolean}){
  const video=useRef<HTMLVideoElement>(null);
  const playing=usePlaying();
  useEffect(()=>{
    const node=video.current;
    if(!node || !playing) return;
    let visible=false;
    const sync=()=>{
      if(!visible || document.hidden) {node.pause(); return;}
      if(!node.hasAttribute("src")) node.src="/assets/"+name+".mp4";
      node.play().catch(()=>{ /* Poster stays visible on browsers that block playback. */ });
    };
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting && entry.intersectionRatio >= .01;
      sync();
    }, {rootMargin:"-74px 0px 0px",threshold:.01});
    observer.observe(hero ? node.closest(".hero") ?? node : node);
    document.addEventListener("visibilitychange",sync);
    return ()=>{
      node.pause();
      observer.disconnect();
      document.removeEventListener("visibilitychange",sync);
    };
  },[playing,name,hero]);
  const poster="/assets/"+name+".webp";
  return <>
    <Image src={poster} alt="" {...(hero ? {fill:true,preload:true,className:"sky-image"} : {width:1024,height:512})}/>
    <video ref={video} className={hero?"sky-image loop":"loop"} muted playsInline loop preload="none" disablePictureInPicture
      aria-hidden="true" onPlaying={event=>event.currentTarget.classList.add("running")} onError={event=>event.currentTarget.classList.remove("running")}/>
  </>;
}
