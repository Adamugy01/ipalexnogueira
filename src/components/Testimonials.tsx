import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Roberto Almeida",
    role: "Mestre de obras",
    content: "Já trabalho com construção há 20 anos e posso dizer que é a loja mais completa da região. Encontro tudo que preciso sem ter que rodar a cidade inteira.",
    rating: 5,
  },
  {
    name: "Mariana Santos",
    role: "Arquiteta",
    content: "Indico para todos os meus clientes. O atendimento é excelente e sempre têm as marcas que especifico nos projetos. Facilitou muito meu trabalho.",
    rating: 5,
  },
  {
    name: "José Carlos",
    role: "Pedreiro autônomo",
    content: "O que mais gosto é que eles têm até aquelas peças difíceis de achar. Já cansei de procurar em outros lugares e só encontrei aqui na Construa.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="bg-category py-20 lg:py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            O que nossos clientes dizem
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Quem conhece, confia e volta
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative rounded-xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:shadow-soft"
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-primary/20" />
              
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-primary text-primary"
                  />
                ))}
              </div>
              
              <p className="text-muted-foreground leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div className="mt-6 border-t border-border pt-4">
                <p className="font-display font-semibold text-foreground">
                  {testimonial.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
