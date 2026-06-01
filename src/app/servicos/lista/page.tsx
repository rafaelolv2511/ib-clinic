import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import CtaFinal from "@/components/sections/CtaFinal";
import { servicos } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Lista de serviços",
  description:
    "Lista completa dos serviços da IB Clinic em Jundiaí, com descrição de cada procedimento facial e corporal.",
  alternates: { canonical: "/servicos/lista" },
};

export default function ListaServicosPage() {
  const ordenados = [...servicos].sort((a, b) => a.ordem - b.ordem);

  return (
    <>
      <PageHeader
        eyebrow="O que oferecemos"
        titulo="Lista de serviços"
        descricao="Descrição de cada procedimento. Toque em um serviço para ver a página completa com mais detalhes e resultados."
      />

      <section className="section bg-cream">
        <div className="container-site max-w-3xl divide-y divide-gold/15 border-y border-gold/15">
          {ordenados.map((s) => (
            <article key={s.id} className="py-8">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="font-serif text-3xl text-brown">{s.nome}</h2>
                <span className="text-[11px] font-medium uppercase tracking-widest2 text-gold-dark">
                  {s.categoria}
                </span>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-brown-soft">
                {s.descricaoCompleta}
              </p>
              <dl className="mt-4 grid gap-x-8 gap-y-1.5 text-[13.5px] text-brown-soft sm:grid-cols-2">
                <div className="flex gap-2">
                  <dt className="font-medium text-brown">Objetivo:</dt>
                  <dd>{s.objetivo}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-medium text-brown">Duração:</dt>
                  <dd>{s.duracao}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-medium text-brown">Sessões:</dt>
                  <dd>{s.sessoes}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-medium text-brown">Indicação:</dt>
                  <dd>{s.indicacao}</dd>
                </div>
              </dl>
              <Link
                href={`/servicos/${s.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.12em] text-gold-dark"
              >
                Ver página completa
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <CtaFinal />
    </>
  );
}
