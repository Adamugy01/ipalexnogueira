import { Button } from "./ui/button";
import { ArrowRight, Package, Clock, BadgeDollarSign } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-hero py-20 lg:py-28">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>
      
      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="animate-fade-in font-display text-4xl font-bold tracking-tight text-hero-foreground sm:text-5xl lg:text-6xl">
            Materiais de construção com{" "}
            <span className="text-primary">estoque completo</span>
          </h1>
          
          <p className="mt-6 animate-fade-in text-lg leading-relaxed text-hero-foreground/80 [animation-delay:100ms] sm:text-xl">
            Cimento, ferro, tintas, hidráulica, elétrica, ferramentas e muito mais. 
            Tudo o que sua obra precisa em um só lugar — inclusive o que você acha que não vai encontrar.
          </p>
          
          <div className="mt-10 flex animate-fade-in flex-col items-center justify-center gap-4 [animation-delay:200ms] sm:flex-row">
            <Button variant="hero" size="xl" asChild>
              <a href="#contato">
                Peça um Orçamento
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <a href="#produtos">Ver Produtos</a>
            </Button>
          </div>
        </div>
        
        {/* Quick info badges */}
        <div className="mt-16 grid animate-fade-in grid-cols-1 gap-4 [animation-delay:300ms] sm:grid-cols-3">
          {[
            { icon: Package, text: "Estoque completo e variado" },
            { icon: Clock, text: "Atendimento ágil" },
            { icon: BadgeDollarSign, text: "Preços que cabem no bolso" },
          ].map((item, index) => (
            <div 
              key={index}
              className="flex items-center justify-center gap-3 rounded-lg border border-hero-foreground/10 bg-hero-foreground/5 px-4 py-3"
            >
              <item.icon className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-hero-foreground/90">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
