import VslExperience from "@/components/VslExperience";
import { useCheckout } from "@/components/TrackingProvider";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import campaign from "@/assets/vsl/selo-black.png.asset.json";
import mobileCampaign from "@/assets/vsl/selo-black-mobile.png.asset.json";
import logo from "@/assets/vsl/logo-dce.svg.asset.json";
import bibleLogo from "@/assets/vsl/aprenda-logo.svg.asset.json";
import brandLogo from "@/assets/vsl/deuc.png.asset.json";

const Index = () => {
  const { openSettings } = useCheckout();
  return (
    <div className="vsl-page">
      <div className="selo"><picture><source media="(max-width:700px)" srcSet={mobileCampaign.url}/><img src={campaign.url} alt="Esquenta Black November: desconto especial de 20% liberado para você fazer sua matrícula agora!"/></picture></div>
      <main className="stage">
        <div className="stage__side stage__side--left" aria-hidden="true"/>
        <div className="stage__side stage__side--right" aria-hidden="true"/>
        <div className="stage__band">
          <div className="stage__copy">
            <div className="stage__top"><img className="stage__logo" src={logo.url} alt="Deus Caritas Est" width="18" height="29"/><p className="stage__urgency">Esta aula sai do ar <strong>hoje, 26/11</strong></p></div>
            <h1 className="stage__headline">Esta aula pode <em>transformar a forma como você vive</em></h1>
            <p className="stage__sub">e te ajudar a encontrar o caminho para viver com mais paz, direção e segurança por meio da Palavra de Deus!</p>
          </div>
          <VslExperience/>
        </div>
      </main>
      <footer className="brand-footer"><img className="brand-footer__img" src={bibleLogo.url} alt="Aprenda a Interpretar a Bíblia" loading="lazy"/><img className="brand-footer__img" src={brandLogo.url} alt="Deus Caritas Est" loading="lazy"/><div className="footer-links"><Link to="/privacidade">Política de privacidade</Link><Button variant="link" onClick={openSettings}>Definições de privacidade</Button></div></footer>
    </div>
  );
};

export default Index;
