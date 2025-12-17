import { Building2, Phone } from "lucide-react";
import { Button } from "./ui/button";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Building2 className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold leading-tight text-foreground">
              Construa Build It
            </span>
            <span className="hidden text-xs text-muted-foreground sm:block">
              Tudo para construir. Tudo no mesmo lugar.
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <a 
            href="tel:+5500000000000" 
            className="hidden items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground md:flex"
          >
            <Phone className="h-4 w-4" />
            <span>(00) 0000-0000</span>
          </a>
          <Button size="sm" asChild>
            <a href="#contato">Fale Conosco</a>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
