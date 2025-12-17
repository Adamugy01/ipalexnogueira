import { Building2, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

const Footer = () => {
  return (
    <footer id="contato" className="bg-footer pt-16 pb-8">
      <div className="container">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Building2 className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-display text-lg font-bold text-footer-foreground">
                Construa Build It
              </span>
            </div>
            <p className="mt-4 text-sm text-footer-foreground/70">
              Tudo para construir. Tudo no mesmo lugar.
            </p>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-footer-foreground">
              Contato
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a 
                  href="tel:+5500000000000" 
                  className="flex items-center gap-3 text-sm text-footer-foreground/70 transition-colors hover:text-footer-foreground"
                >
                  <Phone className="h-4 w-4" />
                  (00) 0000-0000
                </a>
              </li>
              <li>
                <a 
                  href="https://wa.me/5500000000000" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-footer-foreground/70 transition-colors hover:text-footer-foreground"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp: (00) 00000-0000
                </a>
              </li>
            </ul>
          </div>
          
          {/* Address */}
          <div>
            <h3 className="font-display font-semibold text-footer-foreground">
              Endereço
            </h3>
            <div className="mt-4 flex items-start gap-3 text-sm text-footer-foreground/70">
              <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <span>
                Rua Exemplo, 123<br />
                Bairro Centro<br />
                Cidade - UF, 00000-000
              </span>
            </div>
          </div>
          
          {/* Hours */}
          <div>
            <h3 className="font-display font-semibold text-footer-foreground">
              Horário de Funcionamento
            </h3>
            <div className="mt-4 flex items-start gap-3 text-sm text-footer-foreground/70">
              <Clock className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <div>
                <p>Segunda a Sexta: 7h às 18h</p>
                <p>Sábado: 7h às 13h</p>
                <p>Domingo: Fechado</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-xl border border-footer-foreground/10 bg-footer-foreground/5 p-6 sm:flex-row">
          <div>
            <p className="font-display font-semibold text-footer-foreground">
              Precisa de um orçamento?
            </p>
            <p className="text-sm text-footer-foreground/70">
              Entre em contato. Respondemos rápido.
            </p>
          </div>
          <Button asChild>
            <a href="https://wa.me/5500000000000" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" />
              Falar no WhatsApp
            </a>
          </Button>
        </div>
        
        {/* Copyright */}
        <div className="mt-12 border-t border-footer-foreground/10 pt-8 text-center">
          <p className="text-xs text-footer-foreground/50">
            © {new Date().getFullYear()} Construa Build It. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
