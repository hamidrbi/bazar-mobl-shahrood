"use client";
import {useEffect} from "react";
export default function Reveal(){
  useEffect(()=>{
    if(!window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)").matches)return;
    let dispose=()=>{};
    let active=true;
    void Promise.all([import("gsap"),import("gsap/ScrollTrigger")]).then(([{gsap},{ScrollTrigger}])=>{
      if(!active)return;
      gsap.registerPlugin(ScrollTrigger);
      const motion=gsap.matchMedia();
      motion.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)",()=>{
        gsap.to(".hero-photo",{yPercent:9,ease:"none",scrollTrigger:{trigger:".home-hero",start:"top top",end:"bottom top",scrub:true}});
      });
      dispose=()=>motion.revert();
    });
    return()=>{active=false;dispose()};
  },[]);
  return null;
}
