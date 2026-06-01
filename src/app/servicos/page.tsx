import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ServiceCard from "@/components/ui/ServiceCard";
import CtaFinal from "@/components/sections/CtaFinal";
import { servicos } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Conheça os tratamentos faciais e corporais da IB Clinic em Jundiaí: toxina botulínica, preenchimentos, bioestimulador de colágeno, harmonização glútea e microagulhamento.",
  alternates: { canonical: "/servicos" },
};

const categorias = ["Facial", "Corporal", "Facial e Corporal"] as const;

export default function ServicosPage() {
  const ordenados = [...servicos].sort((a, b) => a.ordem - b.ordem);

  return (
    <>
      <PageHeader
        eyebrow="O que oferecemos"
        titulo="Nossos serviços"
        descricao="Tratamentos com planejamento individualizado e foco em resultados naturais. Toda jornada começa com uma avaliação."
      />

      <div className="section bg-cream">
        <div className="container-site space-y-16">
          {categorias.map((cat) => {
            const lista = ordenados.filter((s) => s.categoria === cat);
            if (lista.length === 0) return null;
            return (
              <div key={cat}>
                <h2 className="mb-8 border-b border-gold/15 pb-3 font-serif text-3xl text-brown">
                  {cat}
                </h2>
                <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                  {lista.map((servico) => (
                    <ServiceCard key={servico.id} servico={servico} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <CtaFinal />
    </>
  );
}
