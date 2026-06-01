import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import CtaFinal from "@/components/sections/CtaFinal";
import {
  site,
  sobre,
  diferenciaisAtendimento,
} from "@/data/site-content";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a Dra. Isabela Testoni, Farmacêutica Esteta, e a proposta de beleza integrada da IB Clinic em Jundiaí.",
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  const p = site.profissional;
  return (
    <>
      <PageHeader
        eyebrow="A profissional"
        titulo={p.nomeExibicao}
        descricao={`${p.profissao} · ${p.registro}`}
      />

      <section className="section bg-cream">
        <div className="container-site grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]">
            <Image
              src={p.foto}
              alt={`${p.nomeExibicao} na IB Clinic`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-4 text-[15px] leading-relaxed text-brown-soft">
            <p>{sobre.apresentacaoProfissional}</p>
            <p>
              <span className="text-brown">Formação:</span> {p.formacao}.
            </p>
            <p>
              <span className="text-brown">Especialização:</span>{" "}
              {p.especializacao}.
            </p>
            <p>
              <span className="text-brown">Áreas de atuação:</span>{" "}
              {p.areas}.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-cream-deep/40">
        <div className="container-site grid gap-12 md:grid-cols-2 md:gap-16">
          <div className="space-y-5 text-[15px] leading-relaxed text-brown-soft">
            <h2 className="font-serif text-3xl text-brown">Nossa proposta</h2>
            <p>{sobre.proposta}</p>
            <p>{sobre.experiencia}</p>
          </div>
          <div>
            <h2 className="font-serif text-3xl text-brown">
              Diferenciais do atendimento
            </h2>
            <ul className="mt-6 space-y-3.5">
              {diferenciaisAtendimento.map((item, i) => (
                <li key={i} className="flex gap-3 text-[14.5px] text-brown-soft">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaFinal />
    </>
  );
}
