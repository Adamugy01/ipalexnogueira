import { Button } from "./ui/button";
import { MapPin, ArrowRight, Sparkles } from "lucide-react";

const CallToAction = () => {
  return (
    <section className="relative overflow-hidden bg-primary py-20 lg:py-24">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-background" />
        <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-background" />
      </div>
      
      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-background/20 px-4 py-2 text-sm font-medium text-primary-foreground">
            <Sparkles className="h-4 w-4" />
            Venha nos conhecer
          </div>
          
          <h2 className="font-display text-3xl font-bold text-primary-foreground sm:text-4xl lg:text-5xl">
            Tudo para sua construção.<br />
            <span className="text-background/90">Absolutamente tudo.</span>
          </h2>
          
          <p className="mt-6 text-lg text-primary-foreground/90 leading-relaxed">
            Do cimento às luminárias, das ferramentas às tintas especiais. 
            Se existe material de construção, <strong>você encontra aqui</strong>. 
            Venha conferir pessoalmente e descubra por que somos a escolha de 
            milhares de construtores.
          </p>
          
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button 
              variant="secondary" 
              size="xl" 
              className="bg-background text-primary hover:bg-background/90"
              asChild
            >
              <a href="#contato">
                <MapPin className="h-5 w-5" />
                Visite Nossa Loja
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="xl"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              asChild
            >
              <a href="https://wa.me/5500000000000" target="_blank" rel="noopener noreferrer">
                Falar pelo WhatsApp
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
          </div>
          
          <p className="mt-8 text-sm text-primary-foreground/70">
            ★ Estoque completo • Atendimento especializado • Preços que cabem no bolso
          </p>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
