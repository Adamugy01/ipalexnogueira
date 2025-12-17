import { CheckCircle2 } from "lucide-react";

const differentials = [
  {
    title: "Estoque completo",
    description: "Variedade de produtos para atender qualquer necessidade de obra, do começo ao acabamento.",
  },
  {
    title: "Tudo em um só lugar",
    description: "Sem perder tempo rodando de loja em loja. Aqui você resolve tudo de uma vez.",
  },
  {
    title: "Atendimento direto",
    description: "Equipe que entende de construção e ajuda você a encontrar exatamente o que precisa.",
  },
  {
    title: "Para obras de todos os tamanhos",
    description: "Desde uma pequena reforma até grandes construções. Quantidade certa para cada projeto.",
  },
];

const Differentials = () => {
  return (
    <section className="bg-background py-20 lg:py-24">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
              Por que escolher a Construa Build It?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Praticidade, variedade e atendimento que resolve. 
              Simples assim.
            </p>
            
            <div className="mt-10 space-y-6">
              {differentials.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square overflow-hidden rounded-2xl bg-muted">
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
                <div className="text-center p-8">
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/15">
                    <CheckCircle2 className="h-10 w-10 text-primary" />
                  </div>
                  <p className="font-display text-xl font-semibold text-foreground">
                    + de 10.000 itens
                  </p>
                  <p className="mt-1 text-muted-foreground">
                    em estoque permanente
                  </p>
                </div>
              </div>
            </div>
            
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl bg-primary/10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Differentials;
