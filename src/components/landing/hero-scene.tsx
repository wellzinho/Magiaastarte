"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { RitualKey } from "@/data/amarracoes";
import styles from "./amarracoes.module.css";

type Props = { still: string; alt: string; angle?: RitualKey };

// Elen Lackner · https://www.pexels.com/video/close-up-video-of-a-lighted-candle-8166007/
const film = "/amarracoes/vela-vermelha-loop.mp4";

const campaignFilms: Partial<Record<RitualKey, string>> = {
  morangos: "/amarracoes/cena-morangos.mp4",
  "sete-nos": "/amarracoes/cena-sete-nos.mp4",
  homem: "/amarracoes/cena-ingresso.mp4",
};

function playScene(video: HTMLVideoElement, source: string) {
  if (!video.hasAttribute("src") || video.error) video.src = source;
  void video.play().catch(() => {});
}

export function HeroScene({ still, alt, angle }: Props) {
  const source = angle ? campaignFilms[angle] : film;
  const player = useRef<HTMLVideoElement>(null);
  const playPreference = useRef<boolean | null>(null);
  const [posterReady, setPosterReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);

  useEffect(() => {
    const video = player.current;
    if (!video || !posterReady || !source) return;
    const filmSource = source;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const { connection } = navigator as Navigator & { connection?: { saveData: boolean } };
    let inView = false;

    function updatePlayback() {
      if (!video) return;
      const shouldPlay = playPreference.current ?? (!motion.matches && !connection?.saveData);
      if (inView && !document.hidden && shouldPlay) playScene(video, filmSource);
      else video.pause();
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.25;
      updatePlayback();
    }, { threshold: 0.25 });
    observer.observe(video);
    document.addEventListener("visibilitychange", updatePlayback);
    motion.addEventListener("change", updatePlayback);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updatePlayback);
      motion.removeEventListener("change", updatePlayback);
      video.pause();
    };
  }, [posterReady, source]);

  function toggleScene() {
    const video = player.current;
    if (!video || !source) return;
    playPreference.current = video.paused;
    if (video.paused) playScene(video, source);
    else video.pause();
  }

  return (
    <div className={styles.stage} data-angle={angle}>
      <div className={styles.scene} data-ready={hasFrame}>
        <div className={styles.sceneStill}>
          <Image src={still} alt={alt} fill loading="eager" fetchPriority="high"
            sizes="(min-width: 1200px) 650px, (min-width: 830px) 54vw, 93vw"
            onLoad={() => setPosterReady(true)} onError={() => setPosterReady(true)} />
        </div>
        {!angle && (
          <div className={styles.flameStill} aria-hidden="true">
            <Image src="/amarracoes/vela-vermelha.webp" alt="" fill loading="eager"
              sizes="(min-width: 830px) 350px, 55vw" />
          </div>
        )}
        {source && <video ref={player} muted loop playsInline preload="none"
          className={styles.sceneVideo} data-show={hasFrame} aria-hidden="true"
          onPlaying={() => { setHasFrame(true); setPlaying(true); }}
          onPause={() => setPlaying(false)}
          onError={() => { setHasFrame(false); setPlaying(false); }}
        />}
      </div>
      <div className={styles.book}>
        <Image src="/amarracoes/capa.webp" alt="Capa de 21 Amarrações Secretas de Pombagira"
          width={540} height={810} loading="eager" sizes="(min-width: 830px) 280px, 39vw" />
      </div>
      {source && <button className={styles.sceneControl} onClick={toggleScene} type="button"
        aria-label={playing ? "Pausar a cena" : "Reproduzir a cena"}>
        <span className={playing ? styles.pauseMark : styles.playMark} aria-hidden="true" />
      </button>}
    </div>
  );
}
