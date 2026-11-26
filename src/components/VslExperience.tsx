import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useCheckout } from "./TrackingProvider";
import { revealCheckout } from "@/lib/attribution";
import video from "@/assets/vsl/aula-original.mp4.asset.json";
import poster from "@/assets/vsl/aula-poster.jpg.asset.json";

export function CheckoutButton() {
  const { href } = useCheckout();
  return <Button asChild className="checkout-button"><a href={href}>FAZER MATRÍCULA COM DESCONTO EXTRA</a></Button>;
}

export default function VslExperience() {
  const player = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);
  const [cta, setCta] = useState(() => { try { return sessionStorage.getItem("vsl_cta_revealed") === "1"; } catch { return false; } });
  const [recovery, setRecovery] = useState(false);
  const offer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = player.current?.closest(".stage");
    stage?.classList.toggle("has-cta", cta);
    if (!cta) return;
    const frame = requestAnimationFrame(() => {
      const bottom = offer.current?.getBoundingClientRect().bottom;
      const top = player.current?.getBoundingClientRect().top;
      const header = document.querySelector(".selo")?.getBoundingClientRect().height ?? 0;
      if (bottom === undefined || top === undefined) return;
      const excess = bottom + 16 - window.innerHeight;
      const room = top - header - 8;
      if (excess > 0 && room > 0) window.scrollBy({ top: Math.min(excess, room), behavior: window.matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
    });
    return () => cancelAnimationFrame(frame);
  }, [cta]);
  useEffect(() => {
    let engaged = false;
    let shown = false;
    let maximum = 0;
    const timer = window.setTimeout(() => { engaged = true; }, 15000);
    const show = () => {
      if (!engaged || shown) return;
      try { if (sessionStorage.getItem("vsl_recovery_shown") === "1") return; sessionStorage.setItem("vsl_recovery_shown", "1"); } catch { /* once per mount */ }
      shown = true;
      setRecovery(true);
    };
    const leave = (event: MouseEvent) => { if (event.clientY <= 0 && window.matchMedia("(pointer:fine)").matches) show(); };
    const scroll = () => {
      maximum = Math.max(maximum, window.scrollY);
      if (window.matchMedia("(pointer:coarse)").matches && maximum > 300 && window.scrollY < 40) show();
    };
    document.addEventListener("mouseleave", leave);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => { clearTimeout(timer); document.removeEventListener("mouseleave", leave); window.removeEventListener("scroll", scroll); };
  }, []);
  const onProgress = () => {
    const current = player.current;
    if (!current) return;
    const visible = revealCheckout(current.currentTime, cta);
    if (visible && !cta) { setCta(true); try { sessionStorage.setItem("vsl_cta_revealed", "1"); } catch { /* storage unavailable */ } }
    try { sessionStorage.setItem("vsl_video_position", String(Math.floor(current.currentTime))); } catch { /* storage unavailable */ }
  };
  const play = async () => {
    if (!player.current) return;
    setError(false);
    try { await player.current.play(); setStarted(true); } catch { setError(true); }
  };
  return <div className="stage__video">
    <div className="video-shell">
      <video ref={player} className="native-video" src={video.url} poster={started ? poster.url : undefined} playsInline controls={started} preload="metadata" onTimeUpdate={onProgress} onEnded={() => setCta(true)} onPlay={() => setStarted(true)} onError={() => setError(true)} onLoadedMetadata={() => {
        const current = player.current;
        if (!current) return;
        try { const saved = Number(sessionStorage.getItem("vsl_video_position")); if (saved > 0 && saved < current.duration - 2) current.currentTime = saved; } catch { /* start at zero */ }
      }} aria-label="Aula especial do Padre Alex Nogueira"/>
      {!started && <Button variant="ghost" className="video-start" aria-label="Reproduzir aula" onClick={() => { void play(); }}><span className="play-disc"><Play size={26} strokeWidth={1.5}/></span></Button>}
    </div>
    {error && <p role="alert" className="mt-3 text-sm">Não foi possível reproduzir a aula. <Button variant="link" onClick={() => { player.current?.load(); void play(); }}>Tentar novamente</Button></p>}
    {cta && <div ref={offer}><CheckoutButton/></div>}
    <Dialog open={recovery} onOpenChange={setRecovery}><DialogContent className="max-w-sm text-center"><DialogTitle className="font-display text-3xl">Esta aula pode transformar a forma como você vive</DialogTitle><DialogDescription>e te ajudar a encontrar o caminho para viver com mais paz, direção e segurança por meio da Palavra de Deus!</DialogDescription><CheckoutButton/><Button variant="ghost" onClick={() => setRecovery(false)}>Continuar a assistir</Button></DialogContent></Dialog>
  </div>;
}