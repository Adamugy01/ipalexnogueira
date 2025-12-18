import storeMaterials from "@/assets/store-materials.jpg";
import paintsImg from "@/assets/paints.jpg";
import toolsImg from "@/assets/tools.jpg";
import plumbingImg from "@/assets/plumbing.jpg";

const products = [
  {
    image: storeMaterials,
    title: "Estoque Completo",
    description: "Tudo que sua obra precisa em um só lugar",
  },
  {
    image: paintsImg,
    title: "Tintas e Cores",
    description: "Variedade para todos os gostos e projetos",
  },
  {
    image: toolsImg,
    title: "Ferramentas",
    description: "Do básico ao profissional",
  },
  {
    image: plumbingImg,
    title: "Hidráulica",
    description: "Tubos, conexões e acessórios",
  },
];

const ProductShowcase = () => {
  return (
    <section className="bg-background py-20 lg:py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Conheça nossa loja
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Um espaço completo com <span className="font-semibold text-primary">todo tipo de material</span> que você precisa para sua construção
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-soft"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-display text-lg font-semibold text-background">
                  {product.title}
                </h3>
                <p className="mt-1 text-sm text-background/80">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
