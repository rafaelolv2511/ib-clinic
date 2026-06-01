import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Servico } from "@/data/site-content";

export default function ServiceCard({ servico }: { servico: Servico }) {
  return (
    <Link
      href={`/servicos/${servico.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/15 bg-cream-card transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(69,42,24,0.45)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={servico.imagemPrincipal}
          alt={servico.imagemAlt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="mb-2 text-[10px] font-medium uppercase tracking-widest2 text-gold-dark">
          {servico.categoria}
        </span>
        <h3 className="font-serif text-2xl leading-tight text-brown">
          {servico.nome}
        </h3>
        <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-brown-soft">
          {servico.resumoCurto}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.12em] text-gold-dark">
          Saber mais
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
