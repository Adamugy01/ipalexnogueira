import { useEffect, useRef, useState } from "react";
import { Hand, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCheckout } from "./TrackingProvider";
import { revealCheckout } from "@/lib/attribution";
import { ANGOLA_OFFER, formatKwanza, shouldShowRecovery, videoTapAction, videoDisplayProgress } from "@/lib/vsl-offer";
import video from "@/assets/vsl/aula-original.mp4.asset.json";
import poster from "@/assets/vsl/aula-poster.jpg.asset.json";

export function CheckoutButton() {
  const { href } = useCheckout();
  return <Button asChild className="checkout-button"><a href={href}>FAZER MATRÍCULA COM DESCONTO EXTRA</a></Button>;
}

function AngolaOffer() {
  return <section className="angola-offer" aria-label="Oferta especial para Angola">
    <h2>🇦🇴 OFERTA ESPECIAL PARA ANGOLA</h2>
    <p className="offer-reference">De <s aria-label={`${formatKwanza(ANGOLA_OFFER.referencePrice)}, valor de referência`}>{formatKwanza(ANGOLA_OFFER.referencePrice)}</s> por apenas:</p>
    <p className="offer-price">{formatKwanza(ANGOLA_OFFER.price)}</p>
    <p>Uma oportunidade especial para aprofundar os seus conhecimentos bíblicos e fortalecer a sua fé.</p>
    <p>E lembre-se: ao comprar pela loja oficial do Padre Alex Nogueira, você também contribui para a construção da igreja e do mosteiro.</p>
    <CheckoutButton/>
  </section>;
}

export default function VslExperience() {
  const player = useRef<HTMLVideoElement>(null);
  const resumeButton = useRef<HTMLButtonElement>(null);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(false);
  const [cta, setCta] = useState(() => { try { return sessionStorage.getItem("vsl_cta_revealed") === "1"; } catch { return false; } });
  const [recovery, setRecovery] = useState(false);
  const showRecovery = (trigger: "pause" | "exit") => {
    const current = player.current;
    if (!current || !shouldShowRecovery(trigger, current.currentTime > 0, current.ended)) return;
    setRecovery(true);
    if (!current.paused) current.pause();
  };
  useEffect(() => {
    const leave = (event: MouseEvent) => {
      if (event.clientY <= 0 && window.matchMedia("(pointer:fine)").matches) showRecovery("exit");
    };
    // Mobile browsers do not expose a cancellable exit-intent event. Preserve the
    // paused overlay on return, without adding history entries or exit prompts.
    const visibility = () => { if (document.visibilityState === "hidden") showRecovery("exit"); };
    const pagehide = () => showRecovery("exit");
    document.addEventListener("mouseleave", leave);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pagehide", pagehide);
    return () => {
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pagehide", pagehide);
    };
  }, []);
  useEffect(() => { if (recovery) resumeButton.current?.focus({ preventScroll: true }); }, [recovery]);
  useEffect(() => {
    if (paused) return;
    let frame = 0;
    const update = () => {
      const current = player.current;
      if (current) setProgress(videoDisplayProgress(current.currentTime, current.duration));
      frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [paused]);
  const onProgress = () => {
    const current = player.current;
    if (!current) return;
    setProgress(videoDisplayProgress(current.currentTime, current.duration));
    if (revealCheckout(current.currentTime, cta) && !cta) {
      setCta(true);
      try { sessionStorage.setItem("vsl_cta_revealed", "1"); } catch { /* storage unavailable */ }
    }
    try { sessionStorage.setItem("vsl_video_position", String(Math.floor(current.currentTime))); } catch { /* storage unavailable */ }
  };
  const play = async () => {
    const current = player.current;
    if (!current) return;
    setError(false);
    setRecovery(false);
    try { await current.play(); setStarted(true); } catch { setError(true); }
  };
  const tapVideo = () => {
    const current = player.current;
    if (!current) return;
    if (videoTapAction(current.paused, current.ended) === "pause") {
      current.pause();
    } else {
      void play();
    }
  };
  return <div className="stage__video">
    <div className="video-shell">
      <video ref={player} className="native-video" src={video.url} poster={poster.url} playsInline controls={false} disablePictureInPicture disableRemotePlayback controlsList="nodownload nofullscreen noremoteplayback" preload="metadata" onVolumeChange={() => setMuted(player.current?.muted ?? false)} onTimeUpdate={onProgress} onPause={() => { setPaused(true); showRecovery("pause"); }} onEnded={onProgress} onPlay={() => { setPaused(false); setStarted(true); setRecovery(false); }} onError={() => setError(true)} onLoadedMetadata={() => {
        const current = player.current;
        if (!current) return;
        try { const saved = Number(sessionStorage.getItem("vsl_video_position")); if (saved > 0 && saved < current.duration - 2) current.currentTime = saved; } catch { /* start at zero */ }
      }} aria-label="Aula especial do Padre Alex Nogueira"/>
      {!recovery && <Button variant="ghost" className="video-start bg-transparent hover:bg-transparent active:bg-transparent focus:bg-transparent" aria-label={paused ? "Reproduzir aula" : "Pausar aula"} onClick={tapVideo}>{(!started || paused) && <span className="play-disc"><Play size={26} strokeWidth={1.5}/></span>}</Button>}
      {started && !recovery && <div className="video-controls">
        <div className="video-controls__buttons">
          <Button variant="ghost" size="icon" className="video-control bg-transparent hover:bg-transparent active:bg-transparent" aria-label={paused ? "Retomar vídeo" : "Pausar vídeo"} title={paused ? "Retomar vídeo" : "Pausar vídeo"} onClick={tapVideo}>{paused ? <Play/> : <Pause/>}</Button>
          <Button variant="ghost" size="icon" className="video-control bg-transparent hover:bg-transparent active:bg-transparent" aria-label={muted ? "Ativar som" : "Desativar som"} title={muted ? "Ativar som" : "Desativar som"} aria-pressed={muted} onClick={() => { const current = player.current; if (current) current.muted = !current.muted; }}>{muted ? <VolumeX/> : <Volume2/>}</Button>
        </div>
        <progress className="video-progress" value={progress} max={100} aria-label="Progresso da aula" aria-valuetext="Avanço visual da aula"/>
      </div>}
      {recovery && <div className="video-recovery" role="dialog" aria-modal="false" aria-labelledby="recovery-message" onKeyDown={event => { if (event.key === "Escape") setRecovery(false); }}>
        <div className="recovery-content">
          <div className="recovery-message"><p id="recovery-message">Este vídeo ficará fora do ar em breve. Essa é sua última chance de assistir até o final</p><span className="recovery-stop" aria-hidden="true"><Hand/></span></div>
          <Button ref={resumeButton} className="recovery-resume" onClick={() => { void play(); }}>CONTINUAR ASSISTINDO</Button>
        </div>
      </div>}
    </div>
    {error && <p role="alert" className="mt-3 text-sm">Não foi possível reproduzir a aula. <Button variant="link" onClick={() => { player.current?.load(); void play(); }}>Tentar novamente</Button></p>}
    {cta && <AngolaOffer/>}
  </div>;
}
