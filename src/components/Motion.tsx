"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const entries = ".voice, .section-line, .work-card, .series-heading, .atelier-copy, .studio-film, .story, .project-row figure, .project-text, .awards li, .process-grid figure, .work-layout, .contact-intro, .letter, .bio-grid > *, .page-heading, .filters";

export function Motion() {
  const path = usePathname();
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const shown = new WeakSet<Element>();
    const observer = new IntersectionObserver(items => {
      for (const {target, isIntersecting} of items) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (reduce.matches || shown.has(target)) continue;
        shown.add(target);
        const index = target.parentElement ? Array.from(target.parentElement.children).indexOf(target) : 0;
        const stagger = target.matches(".work-card, .story, .process-grid figure, .awards li") && innerWidth>720 ? index*105 : 0;
        const opts = {duration:890, delay:stagger, fill:"backwards" as const, easing:"cubic-bezier(.21,.72,.22,1)"};
        target.animate([{opacity:0,translate:"0 34px"}, {opacity:1,translate:"0 0"}],opts);
        const aperture = target.querySelector(".photo") ?? (target.matches(".studio-film") ? target : null);
        aperture?.animate([{clipPath:"inset(0 0 88% 0)"},{clipPath:"inset(0 0 0% 0)"}],{...opts,duration:1060});
        aperture?.querySelector("img")?.animate([{scale:1.13},{scale:1}],{...opts,duration:1350});
      }
    }, {rootMargin:"0px 0px 5% 0px"});
    function bind() {
      document.querySelectorAll(entries).forEach(el => { if (!shown.has(el)) observer.observe(el); });
    }
    bind();
    const changes = new MutationObserver(bind);
    changes.observe(document.body,{childList:true,subtree:true});
    const hero = document.querySelector<HTMLElement>(".cinema");
    let frame = 0;
    function draw() {
      frame=0;
      if (!hero) return;
      const n = reduce.matches ? 0 : Math.min(1,Math.max(0,scrollY/hero.offsetHeight));
      hero.style.setProperty("--drift",n*19+"%");
      hero.style.setProperty("--fade",String(Math.max(0,1-n*1.65)));
    }
    const request = () => { if (!frame) frame=requestAnimationFrame(draw); };
    draw();
    if(hero) window.addEventListener("scroll",request,{passive:true});
    reduce.addEventListener("change",request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",request);
      reduce.removeEventListener("change",request);
      changes.disconnect();
      observer.disconnect();
    };
  },[path]);
  return null;
}
