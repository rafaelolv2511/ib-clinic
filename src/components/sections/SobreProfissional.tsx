import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { site, sobre } from "@/data/site-content";
import { linkWhatsApp } from "@/lib/whatsapp";

export default function SobreProfissional() {
  const p = site.profissional;
  return (
    <section className="section bg-cream-deep/40">
      <div className="container-site grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]">
            <Image
              src={p.retrato}
              alt={`Retrato da ${p.nomeExibicao}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="A profissional" titulo={p.nomeExibicao} />
          <p className="mt-3 text-[12px] font-medium uppercase tracking-[0.16em] text-gold-dark">
            {p.profissao} · {p.registro}
          </p>
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-brown-soft">
            <p>{sobre.apresentacaoProfissional}</p>
            <p>
              {p.formacao} · {p.especializacao}. Áreas de atuação:{" "}
              {p.areas.toLowerCase()}.
            </p>
          </div>
          <div className="mt-8">
            <Button href={linkWhatsApp()} variant="secundario" external>
              Conhecer mais
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
