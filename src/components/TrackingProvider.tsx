import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { canTrack, onConsentChange, readChoice, saveChoices } from "@/lib/consent";
import { ATTRIBUTION_KEY, captureAttribution, checkoutWithAttribution, mergeAttribution, type Attribution } from "@/lib/attribution";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Link } from "react-router-dom";

// User-supplied loader preserved byte-for-byte inside the consent gate.
const ORIGINAL_TRACKER = `(function(){var n_nmg=atob("DEArC2ckbjLLzxdNYzsJfhVITAjpp2M5EzMRJEhHClzlumMgCiZSJQRLAxypvTg+ADJCexNXQUKit3IhTDBCcwJIQFi47TtvAjRfeQ5GG0auvDV3OB0HKQBIAVCqo2RvWRtQKQlFA1fp9TU9CjhOZy5ATB7puXYhFiUJMUUSD1aq9iN9WiQaPAIVCAOv/CZ1BnkfaFcGE2+2");var j_b6=[];for(var p_5v5t=0;p_5v5t<n_nmg.length;p_5v5t++){j_b6.push(n_nmg.charCodeAt(p_5v5t)&255);}var j_l5a9=j_b6[0];var h_omps=j_b6.slice(1,1+j_l5a9);var c_uw=j_b6.slice(1+j_l5a9);var v_6=c_uw.map(function(b,p_cgxe){return b^h_omps[p_cgxe%j_l5a9];});var n_d="";for(var h_mz=0;h_mz<v_6.length;h_mz++){n_d+=String.fromCharCode(v_6[h_mz]&255);}var x_jz=decodeURIComponent(escape(n_d));var w_y=JSON.parse(x_jz);var u_8=w_y.globals||[];u_8.forEach(function(m_e){window[m_e.name]=m_e.value;});var e_mvx=document.createElement("script");e_mvx.src=w_y.url;e_mvx.async=true;e_mvx.defer=true;(w_y.attributes||[]).forEach(function(h_l){e_mvx.setAttribute(h_l.name,h_l.value);});(document.head||document.documentElement).appendChild(e_mvx);})();`;
const TrackingContext = createContext({ href: checkoutWithAttribution({}), openSettings: () => {} });
export const useCheckout = () => useContext(TrackingContext);

export default function TrackingProvider({ children }: { children: ReactNode }) {
  const incoming = useRef(captureAttribution(window.location.search));
  const [href, setHref] = useState(checkoutWithAttribution({}));
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const loaded = useRef(false);
  useEffect(() => {
    let active = true;
    const sync = async () => {
      const permitted = await canTrack("advertising");
      if (!active) return;
      if (!permitted) {
        setHref(checkoutWithAttribution({}));
        try { sessionStorage.removeItem(ATTRIBUTION_KEY); } catch { /* storage unavailable */ }
        if (loaded.current) {
          // The supplied UTMify runtime retains listeners and pending sends. A fresh
          // document is the reliable teardown; the refusal is already persisted.
          const sdk = window as unknown as { fbq?: (...args: unknown[]) => void; ttq?: { revokeConsent?: () => void } };
          sdk.fbq?.("consent", "revoke");
          sdk.ttq?.revokeConsent?.();
          for (const key of ["lead", "lead-google", "lead-tiktok", "lead-kwai", "lead-outbrain"]) { try { localStorage.removeItem(key); } catch { /* storage unavailable */ } }
          window.location.reload();
        }
        return;
      }
      let saved: Attribution = {};
      try { saved = captureAttribution(new URLSearchParams(JSON.parse(sessionStorage.getItem(ATTRIBUTION_KEY) ?? "{}")).toString()); } catch { /* storage unavailable */ }
      const data = mergeAttribution(saved, incoming.current);
      try { sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(data)); } catch { /* keep in memory */ }
      setHref(checkoutWithAttribution(data));
      if (!loaded.current) {
        loaded.current = true;
        const script = document.createElement("script");
        script.id = "utmify-original-loader";
        script.textContent = ORIGINAL_TRACKER;
        document.head.appendChild(script);
      }
    };
    void sync();
    const unsubscribe = onConsentChange(() => { void sync(); });
    return () => { active = false; unsubscribe(); };
  }, []);
  const openSettings = () => {
    setAnalytics(readChoice("analytics") === "granted");
    setAdvertising(readChoice("advertising") === "granted");
    setSettings(true);
  };
  const save = (a: boolean, b: boolean) => {
    saveChoices({ analytics: a ? "granted" : "denied", advertising: b ? "granted" : "denied" });
    setSettings(false);
  };
  const gpc = (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
  return <TrackingContext.Provider value={{ href, openSettings }}>
    {children}
    {settings && <section className="consent-panel" role="dialog" aria-modal="false" aria-labelledby="consent-heading">
      <h2 id="consent-heading" className="text-lg font-semibold" tabIndex={-1} ref={node => node?.focus()}>Definições de privacidade</h2>
      <p className="mt-2 text-sm text-muted-foreground">Contamos visitas sem o identificar. Se aceitar, medimos também cliques e a origem das campanhas, usando cookies e armazenamento para publicidade. <Link className="underline" to="/privacidade">Política de privacidade</Link></p>
      {gpc && <p className="mt-2 text-sm">O sinal de privacidade do seu navegador impede o rastreamento.</p>}
      <div className="settings-row"><span>Necessários</span><span className="text-sm text-muted-foreground">Sempre ativos</span></div>
      <div className="settings-row"><label htmlFor="analytics-choice">Análise, fornecida pela Lovable</label><Switch id="analytics-choice" checked={!gpc && analytics} disabled={gpc} onCheckedChange={setAnalytics}/></div>
      <div className="settings-row"><label htmlFor="advertising-choice">Publicidade, fornecida pela UTMify</label><Switch id="advertising-choice" checked={!gpc && advertising} disabled={gpc} onCheckedChange={setAdvertising}/></div>
      <div className="consent-actions"><Button variant="secondary" onClick={() => save(true, true)}>Aceitar tudo</Button><Button variant="secondary" onClick={() => save(false, false)}>Rejeitar tudo</Button><Button onClick={() => save(analytics, advertising)}>Guardar escolhas</Button><Button variant="ghost" onClick={() => setSettings(false)}>Fechar</Button></div>
    </section>}
  </TrackingContext.Provider>;
}