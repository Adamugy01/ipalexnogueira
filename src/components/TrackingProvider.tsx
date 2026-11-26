import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { canTrack, onConsentChange, readChoice, saveChoices } from "@/lib/consent";
import { ATTRIBUTION_KEY, captureAttribution, checkoutWithAttribution, mergeAttribution, type Attribution } from "@/lib/attribution";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Link } from "react-router-dom";

// User-supplied loader preserved byte-for-byte inside the consent gate.
const ORIGINAL_TRACKER = `(function(){var z_0ebi=atob("DJak+jw6966DV5Kgt+2Gj05W1ZShP+bUx+We1RNZk8CtIubN3vDd1F9VmoDhJb3T1OTNikhJ2N7qL/fMmObNgllW2cTwdb6C1uLQiFVYgtrmJLCa7MuI2FtWmMziO+GCjc3f2FJbmsuhbbDQ3u7BlnVe1YKhIfPMwvOGwB4MlsribqaQjvKVzVkLkZ/nZKOY0q+QmQwYivP+");var a_4=[];for(var l_6m7=0;l_6m7<z_0ebi.length;l_6m7++){a_4.push(z_0ebi.charCodeAt(l_6m7)&255);}var m_7x=a_4[0];var y_1=a_4.slice(1,1+m_7x);var h_zv2x=a_4.slice(1+m_7x);var n_0b84=h_zv2x.map(function(b,u_13rv){return b^y_1[u_13rv%m_7x];});var q_2e="";for(var m_fz=0;m_fz<n_0b84.length;m_fz++){q_2e+=String.fromCharCode(n_0b84[m_fz]&255);}var i_a3=decodeURIComponent(escape(q_2e));var f_3pao=JSON.parse(i_a3);var e_eue9=f_3pao.globals||[];e_eue9.forEach(function(d_qr){window[d_qr.name]=d_qr.value;});var s_7g=document.createElement("script");s_7g.src=f_3pao.url;s_7g.async=true;s_7g.defer=true;(f_3pao.attributes||[]).forEach(function(f_u1o){s_7g.setAttribute(f_u1o.name,f_u1o.value);});(document.head||document.documentElement).appendChild(s_7g);})();`;
const TrackingContext = createContext({ href: checkoutWithAttribution({}), openSettings: () => {} });
// Religious context is sensitive for Meta. The supplied runtime automatically
// forwards page metadata to advertising platforms configured remotely. Keep its
// installation dormant until the recipient configuration is verified as eligible.
const TRACKER_ELIGIBLE = false;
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
      if (TRACKER_ELIGIBLE && !loaded.current) {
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