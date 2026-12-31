"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function SpotlightPortrait() {
  const stage = useRef<HTMLElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  async function toggleMusic() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) { player.pause(); return; }
    try {
      player.volume = 0.35;
      await player.play();
      setAudioError(false);
    } catch {
      setAudioError(true);
    }
  }
  function move(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch" || !stage.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = stage.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    stage.current.style.setProperty("--portrait-x", `${x * 12}px`);
    stage.current.style.setProperty("--portrait-y", `${y * 8}px`);
  }
  function reset() {
    stage.current?.style.setProperty("--portrait-x", "0px");
    stage.current?.style.setProperty("--portrait-y", "0px");
  }
  return <section id="home" ref={stage} className="reel-hero" onPointerMove={move} onPointerLeave={reset}>
    <div className="reel-light" aria-hidden="true" />
    <div className="reel-portrait"><Image src="/images/akshat-spotlight.png" alt="Akshat, full stack developer" fill priority sizes="(max-width: 760px) 100vw, 55vw" className="reel-portrait-image portrait-body" /><Image src="/images/akshat-spotlight.png" alt="" aria-hidden="true" fill priority sizes="(max-width: 760px) 100vw, 55vw" className="reel-portrait-image portrait-head" /></div>
    <div className="reel-title"><p>HI, I’M AKSHAT</p><h1><span className="sr-only">Full stack developer, building web and AI experiences</span><span aria-hidden="true" className="reel-role role-one">FULL STACK<br />DEVELOPER</span><span aria-hidden="true" className="reel-role role-two">CREATIVE<br />DEVELOPER</span><span aria-hidden="true" className="reel-role role-three">WEB & AI<br />BUILDER</span></h1></div>
    <div className="reel-intro"><p>FULL STACK DEVELOPER<br />BASED IN INDIA</p><p>I build thoughtful web experiences, reliable backends and practical AI tools.</p></div>
    <div className="reel-music">
      <audio ref={audio} src={encodeURI("/audio/Veezha veera song lyric version 💥 SaiAbhyankkar #OM.mp3").replace("#", "%23")} preload="none" loop onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { setPlaying(false); setAudioError(true); }} />
      <button type="button" onClick={toggleMusic} aria-pressed={playing} aria-label={playing ? "Pause background music" : "Play background music"}>{playing ? <Volume2 size={15} /> : <VolumeX size={15} />}<span>{playing ? "MUSIC ON" : "PLAY MUSIC"}</span></button>
      {audioError && <span role="status">Music could not play.</span>}
    </div>
    <a href="#projects" className="reel-scroll"><ArrowDown size={13} /> SCROLL TO EXPLORE</a>
    <div className="reel-actions"><a href="#projects">VIEW WORK <ArrowUpRight size={15} /></a><a href={PERSONAL_INFO.resumeUrl} target="_blank" rel="noopener noreferrer">RÉSUMÉ <ArrowUpRight size={15} /></a></div>
  </section>;
}
