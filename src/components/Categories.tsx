import { 
  Layers, 
  Paintbrush, 
  Wrench, 
  Droplets, 
  Zap, 
  Container,
  HardHat,
  Hammer
} from "lucide-react";

const categories = [
  {
    icon: Layers,
    title: "Materiais Básicos",
    items: ["Cimento", "Blocos", "Tijolos", "Ferro", "Aço", "Madeira", "Argamassa"],
  },
  {
    icon: Paintbrush,
    title: "Tintas e Acabamentos",
    items: ["Tintas", "Vernizes", "Massa corrida", "Texturas", "Pincéis", "Rolos"],
  },
  {
    icon: Wrench,
    title: "Ferramentas",
    items: ["Ferramentas manuais", "Elétricas", "EPIs", "Equipamentos de medição"],
  },
  {
    icon: Droplets,
    title: "Hidráulica",
    items: ["Tubos PVC", "Conexões", "Registros", "Caixas d'água", "Bombas"],
  },
  {
    icon: Zap,
    title: "Elétrica",
    items: ["Fios e cabos", "Disjuntores", "Tomadas", "Interruptores", "Luminárias"],
  },
  {
    icon: Container,
    title: "Tanques e Reservatórios",
    items: ["Caixas d'água", "Cisternas", "Tanques", "Acessórios de instalação"],
  },
  {
    icon: HardHat,
    title: "Cobertura",
    items: ["Telhas cerâmicas", "Telhas metálicas", "Calhas", "Rufos", "Madeiramento"],
  },
  {
    icon: Hammer,
    title: "E muito mais...",
    items: ["Portas", "Janelas", "Pisos", "Revestimentos", "Argamassas", "Impermeabilizantes"],
  },
];

const Categories = () => {
  return (
    <section id="produtos" className="bg-category py-20 lg:py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            O que vendemos
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            De materiais básicos a itens especializados — se é para construção, 
            <span className="font-medium text-foreground"> temos aqui</span>.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group rounded-xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/15">
                <category.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                {category.title}
              </h3>
              <ul className="mt-3 space-y-1.5">
                {category.items.map((item, itemIndex) => (
                  <li 
                    key={itemIndex} 
                    className="text-sm text-muted-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-primary/20 bg-primary/5 p-6 text-center">
          <p className="text-base text-foreground">
            <span className="font-semibold">Não encontrou o que procura?</span>{" "}
            Provavelmente temos. Entre em contato e consulte nossa equipe.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Categories;
