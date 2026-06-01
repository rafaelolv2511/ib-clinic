import { Star } from "lucide-react";
import Button from "@/components/ui/Button";
import { avaliacoes } from "@/data/site-content";

export default function Avaliacoes() {
  if (!avaliacoes.ativo) return null;

  return (
    <section className="section bg-cream">
      <div className="container-site flex flex-col items-center text-center">
        <p className="mb-4 text-[11px] font-medium uppercase tracking-widest2 text-gold-dark">
          {avaliacoes.eyebrow}
        </p>
        <div className="mb-5 flex gap-1" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} className="h-5 w-5 fill-gold text-gold" />
          ))}
        </div>
        <h2 className="max-w-2xl font-serif text-4xl leading-tight text-brown md:text-[2.75rem]">
          {avaliacoes.titulo}
        </h2>

        {avaliacoes.destaques.length > 0 && (
          <div className="mt-12 grid w-full gap-6 md:grid-cols-3">
            {avaliacoes.destaques.map((d, i) => (
              <figure
                key={i}
                className="rounded-2xl border border-gold/15 bg-cream-card p-6 text-left"
              >
                <div className="mb-3 flex gap-0.5" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="text-[14px] leading-relaxed text-brown-soft">
                  “{d.texto}”
                </blockquote>
                <figcaption className="mt-4 text-[12px] font-medium uppercase tracking-[0.14em] text-gold-dark">
                  {d.autor}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <p className="mt-8 max-w-md text-[15px] leading-relaxed text-brown-soft">
          {avaliacoes.chamada}
        </p>
        <div className="mt-7">
          <Button href={avaliacoes.reviewUrl} external>
            {avaliacoes.textoBotao}
          </Button>
        </div>
      </div>
    </section>
  );
}
