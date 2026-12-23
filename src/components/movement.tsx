"use client";

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Playback = createContext({playing:false, toggle:()=>{}});
const Travel = createContext<(href:string)=>void>(()=>{});
export const spring = {type: "spring", stiffness: 330, damping: 30, mass: .85} as const;
export function usePlaying(){ return useContext(Playback).playing; }

export function PlaybackButton(){
  const {playing,toggle} = useContext(Playback);
  const action = playing ? "Pause animations" : "Play animations";
  return <motion.button type="button" className="play-toggle" onClick={toggle} aria-label={action} title={action}
    whileTap={{scale:.88}} transition={spring}>
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d={playing ? "M3 2h3v12H3zm7 0h3v12h-3z" : "M3 1v14l11-7z"}/>
    </svg>
  </motion.button>;
}

export function RouteLink({href,children,...props}: React.ComponentPropsWithoutRef<"a"> & {href:string}){
  const travel = useContext(Travel);
  return <Link {...props} href={href} onNavigate={event=>{
    event.preventDefault();
    travel(href);
  }}>{children}</Link>;
}

function Progress(){
  const {scrollYProgress} = useScroll();
  const scaleX=useSpring(scrollYProgress,{stiffness:290,damping:34});
  return <motion.div className="progress" aria-hidden="true" style={{scaleX}}/>;
}

function smoothPage(){
  const lenis = new Lenis({lerp:.135, smoothWheel:true, syncTouch:false,
    prevent: el => el.matches("[data-lenis-prevent]")});
  const frame = (seconds:number)=>lenis.raf(seconds*1000);
  gsap.ticker.add(frame);
  lenis.on("scroll", ScrollTrigger.update);
  function anchor(event:MouseEvent){
    if (event.defaultPrevented || event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || !link.hash || link.target || link.hasAttribute("download")) return;
    const node = document.getElementById(link.hash.slice(1));
    if (!node) return;
    event.preventDefault();
    if(location.hash !== link.hash) history.pushState(null,"",link.hash);
    // Lenis already subtracts CSS scroll-padding when the target is an element.
    const gap = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const distance = Math.abs(node.getBoundingClientRect().top - gap);
    lenis.scrollTo(node, {
      duration: .54 + Math.min(.64,distance / 3500),
      easing: p => p<.5 ? 4*p*p*p : 1-Math.pow(-2*p+2,3)/2,
      onComplete:()=>{
        if(!node.hasAttribute("tabindex")) node.tabIndex=-1;
        node.focus({preventScroll:true});
      }
    });
  }
  const restore = ()=>lenis.scrollTo(window.scrollY,{immediate:true,force:true});
  document.addEventListener("click", anchor);
  window.addEventListener("popstate",restore);
  return ()=>{
    gsap.ticker.remove(frame);
    document.removeEventListener("click",anchor);
    window.removeEventListener("popstate",restore);
    lenis.destroy();
  };
}

function sceneAnimations(){
  const ctx=gsap.context(()=>{
    const hero=document.querySelector(".hero");
    if(hero){
      const travel={trigger:hero,start:"top top",end:"bottom top",scrub:.45};
      gsap.to(".sky",{yPercent:16,ease:"none",scrollTrigger:travel});
      gsap.to(".hero-body",{yPercent:-7,ease:"none",scrollTrigger:travel});
      gsap.to(".hero-bottom",{opacity:0,ease:"none",scrollTrigger:{...travel,end:"28% top"}});
    }
    const nodes=gsap.utils.toArray<HTMLElement>(".section-top, .research-table, .project, .skills>div, .skills dl>div, .article, .contact-in>* , .world-block");
    for(const el of nodes){
      if(el.getBoundingClientRect().top < window.innerHeight*.96) continue;
      const delay=el.matches(".project") && window.innerWidth>928 ?
        Array.from(el.parentElement!.children).indexOf(el)*.085 : 0;
      gsap.fromTo(el,{opacity:.06,y:34},{opacity:1,y:0,delay,duration:.7,ease:"power3.out",clearProps:"opacity,transform",
        scrollTrigger:{trigger:el,start:"top 98%",once:true}});
    }
  });
  // Wait for accordions to settle before recalculating all reveal positions.
  let refresh=0;
  const observer = new ResizeObserver(()=>{
    window.clearTimeout(refresh);
    refresh=window.setTimeout(()=>ScrollTrigger.refresh(),100);
  });
  observer.observe(document.body);
  return ()=>{observer.disconnect();window.clearTimeout(refresh);ctx.revert();};
}

export function Movement({children}:{children:React.ReactNode}){
  const path=usePathname();
  const router=useRouter();
  const [playing,setPlaying]=useState(false);
  const done=useRef<null|(()=>void)>(null);
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync=()=>{
      let paused=false;
      try {paused=localStorage.getItem("pelioro-motion")==="off";} catch {}
      const connection=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection;
      setPlaying(!media.matches&&!paused&&!connection?.saveData);
    };
    sync();
    media.addEventListener("change",sync);
    return ()=>media.removeEventListener("change",sync);
  },[]);
  function toggle(){
    try {localStorage.setItem("pelioro-motion",playing?"off":"on");} catch {}
    setPlaying(!playing);
  }
  useLayoutEffect(()=>{
    if(done.current){
      window.scrollTo({top:0,behavior:"instant"});
      done.current();
    }
  },[path]);

  useEffect(()=>{
    document.documentElement.dataset.playing=playing?"yes":"no";
    if(!playing) return;
    const stopScroll=smoothPage();
    if (!document.startViewTransition && path !== "/"){
      gsap.fromTo("#main",{opacity:.25,y:12},{opacity:1,y:0,duration:.32,clearProps:"opacity,transform"});
    }
    const revert=sceneAnimations();
    return ()=>{revert();stopScroll();};
  },[path,playing]);

  function navigate(href:string){
    if(path.replace(/\/$/,"")===href.replace(/\/$/,"")){
      window.scrollTo({top:0,behavior:playing?"smooth":"auto"});
      return;
    }
    if (!playing || !document.startViewTransition){
      router.push(href);
      return;
    }
    done.current?.();
    // Capture the next route only once the App Router commits its new DOM.
    document.startViewTransition(()=>new Promise<void>(resolve=>{
      const finish=()=>{clearTimeout(timeout);done.current=null;resolve();};
      const timeout=window.setTimeout(finish,1100);
      done.current=finish;
      router.push(href,{scroll:false});
    }));
  }

  return <Playback.Provider value={{playing,toggle}}>
    <Travel.Provider value={navigate}>
      <MotionConfig reducedMotion={playing?"user":"always"} transition={spring}>
        {children}
        {playing && <Progress key={path}/>}
      </MotionConfig>
    </Travel.Provider>
  </Playback.Provider>;
}
