import VslExperience from "@/components/VslExperience";
import { useCheckout } from "@/components/TrackingProvider";
import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";
import bibleLogo from "@/assets/vsl/aprenda-logo.svg.asset.json";
import brandLogo from "@/assets/vsl/deuc.png.asset.json";

const Index = () => {
  const { openSettings } = useCheckout();
  return (
    <div className="vsl-page">
      <main className="stage">
        <div className="stage__side stage__side--left" aria-hidden="true"/>
        <div className="stage__side stage__side--right" aria-hidden="true"/>
        <div className="stage__band">
          <div className="stage__copy">
            <h1 className="stage__headline">Esta aula pode <em>transformar a forma como você vive</em></h1>
            <p className="stage__sub">e te ajudar a encontrar o caminho para viver com mais paz, direção e segurança por meio da Palavra de Deus!</p>
          </div>
          <VslExperience/>
        </div>
      </main>
      <footer className="brand-footer"><img className="brand-footer__img" src={bibleLogo.url} alt="Aprenda a Interpretar a Bíblia" loading="lazy"/><img className="brand-footer__img" src={brandLogo.url} alt="Deus Caritas Est" loading="lazy"/><Button variant="ghost" size="icon" className="privacy-access" aria-label="Definições de privacidade" title="Definições de privacidade" onClick={openSettings}><ShieldCheck/></Button></footer>
    </div>
  );
};

export default Index;
