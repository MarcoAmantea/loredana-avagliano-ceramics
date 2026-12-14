"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, Pause, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

// Respect reduced motion and suspend playback when the clip leaves the viewport.
function usePlayback() {
  const box = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const reset = () => setPaused(reduced.matches);
    reset();
    let inFrame = false;
    const sync = () => setVisible(inFrame && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inFrame = entry.isIntersecting;
      sync();
    }, { threshold: .12 });
    observer.observe(box.current!);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", reset);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", reset);
    };
  }, []);
  return { box, playing: visible && !paused, paused, setPaused };
}

function Clip({ name, playing, label, onBlocked }: {
  name: string; playing: boolean; label: string; onBlocked: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const error = useRef(onBlocked);
  useEffect(() => { error.current = onBlocked; });
  useEffect(() => {
    const el = ref.current!;
    let active = true;
    if (playing) {
      el.muted = true;
      el.play().catch(() => { if (active) error.current(); });
    } else el.pause();
    return () => { active = false; el.pause(); };
  }, [playing]);
  return <video autoPlay={playing} muted playsInline loop disablePictureInPicture ref={ref} preload={name === "gesto" ? "metadata" : "none"} aria-label={label}
    poster={"/media/"+name+".jpg"} src={"/media/"+name+".mp4"} />;
}

function Toggle({ paused, toggle }: { paused:boolean; toggle:()=>void }) {
  const {content:c} = useLanguage();
  return <button type="button" className="film-toggle" aria-label={paused ? c.editorial.play : c.editorial.pause} onClick={toggle}>
    {paused ? <Play fill="currentColor"/> : <Pause fill="currentColor"/>}
  </button>;
}

export function Cover() {
  const {content:c} = useLanguage();
  const {box,playing,setPaused} = usePlayback();
  return <section ref={box} className="cinema" aria-label={c.home.medium}>
    <div className="stage">
      <Clip name="gesto" playing={playing} label={c.editorial.processFilm} onBlocked={()=>setPaused(true)}/>
    </div>
    <div className="film-title">
      <h1><span>Loredana</span> <em>Avagliano</em></h1>
      <p>{c.home.medium}</p>
    </div>
    <a className="down" href="#opere" aria-label={c.editorial.explore}><ArrowDown /></a>
  </section>;
}

export function StudioFilm() {
  const {content:c} = useLanguage();
  const {box,playing,paused,setPaused} = usePlayback();
  return <figure className="studio-film" ref={box}>
    <Clip playing={playing} name="studio" label={c.editorial.processFilm} onBlocked={()=>setPaused(true)}/>
    <Toggle paused={paused} toggle={()=>setPaused(!paused)}/>
  </figure>;
}

