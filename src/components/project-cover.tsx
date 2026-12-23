"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { Loop } from "./loop";
import { usePlaying } from "./movement";

export function ProjectCover({name,label}:{name:string,label:string}){
  const dialog=useRef<HTMLDialogElement>(null);
  const cover=useRef<HTMLButtonElement>(null);
  const playing=usePlaying();

  function zoom(open:boolean){
    const panel=dialog.current;
    const button=cover.current;
    if(!panel || !button || open===panel.open)return;
    const change=()=>{
      const small=button.querySelector("video");
      const big=panel.querySelector("video");
      const [from,to]=open?[small,big]:[big,small];
      if(to && from && Number.isFinite(from.currentTime)) to.currentTime=from.currentTime;
      // Give exactly one copy the shared name in each view.
      button.style.viewTransitionName=open?"none":"scene-"+name;
      if(open) panel.showModal();
      else panel.close();
    };
    if(playing && document.startViewTransition){
      const root=document.documentElement;
      root.classList.add("zoom-scene");
      document.startViewTransition(change).finished.finally(()=>root.classList.remove("zoom-scene"));
    } else change();
  }

  return <>
    <motion.button type="button" className="project-image" ref={cover} aria-label={"Enlarge "+label+" artwork"}
      aria-haspopup="dialog" whileTap={{scale:.98}} onClick={()=>zoom(true)} style={{viewTransitionName:"scene-"+name}}>
      <Loop name={name}/>
      <span className="expand" aria-hidden="true"><svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 20 20"><path d="M2 7V2h5m6 0h5v5m0 6v5h-5m-6 0H2v-5"/></svg></span>
    </motion.button>
    <dialog ref={dialog} aria-label={label+" artwork"} className="scene-dialog" data-lenis-prevent=""
      onCancel={e=>{e.preventDefault();zoom(false);}}
      onClick={e=>{if(e.target===e.currentTarget)zoom(false);}}>
      <div className="large-art" style={{viewTransitionName:"scene-"+name}}><Loop name={name}/></div>
      <button type="button" className="close" aria-label="Close artwork" onClick={()=>zoom(false)}>×</button>
    </dialog>
  </>;
}
