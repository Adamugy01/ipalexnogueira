import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useCheckout } from "@/components/TrackingProvider";
export default function Privacy() {
  const { openSettings } = useCheckout();
  return <main className="privacy-page"><Link to="/">← Voltar à aula</Link><h1>Política de privacidade</h1>
    <h2>Visitas e funcionamento</h2><p>A Lovable regista páginas visitadas, origem, país, dispositivo, tempo de visita, desempenho e erros, sem cookies de análise nem identificação pessoal. Os cliques seguem as suas escolhas de análise. A infraestrutura pode usar um cookie estritamente necessário.</p>
    <h2>Origem das campanhas e publicidade</h2><p>Quando permitido pelas suas escolhas e região, guardamos os parâmetros UTM e identificadores de anúncios durante a sessão e encaminhamo-los ao checkout da EscalePay. A UTMify recebe dados de navegação, eventos, origem, navegador, endereço IP e identificadores de publicidade. Conforme a configuração do pixel na UTMify, podem existir envios para plataformas de publicidade, incluindo Meta e TikTok, para medição, atribuição, otimização e remarketing. Esta página não recolhe nome, telefone ou email em formulários.</p>
    <h2>As suas escolhas</h2><p>O rastreamento publicitário não é carregado nas regiões que exigem consentimento sem uma autorização guardada, nem quando o navegador envia o sinal Global Privacy Control. Pode aceitar ou recusar separadamente análise e publicidade. Uma recusa impede novos envios e elimina a atribuição guardada nesta página; a retirada depois do carregamento do pixel atualiza a página para interromper o código externo. A escolha de recusa é guardada durante 183 dias e a autorização durante 365 dias.</p>
    <Button onClick={openSettings}>Definições de privacidade</Button>
    <h2>Vídeo e checkout</h2><p>O vídeo é servido pela infraestrutura desta página. A posição de reprodução é guardada na sessão para permitir continuar a aula. A matrícula e o pagamento são processados pela EscalePay, segundo as condições e a política de privacidade apresentadas no seu checkout.</p>
  </main>;
}