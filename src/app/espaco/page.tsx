import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import CtaFinal from "@/components/sections/CtaFinal";
import { galeriaEspaco, sobre } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Espaço",
  description:
    "Conheça o ambiente da IB Clinic em Jundiaí: um espaço elegante, acolhedor e pensado para o seu bem-estar.",
  alternates: { canonical: "/espaco" },
};

export default function EspacoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Nosso espaço"
        titulo="Um ambiente para se cuidar"
        descricao={sobre.experiencia}
      />

      <section className="section bg-cream">
        <div className="container-site">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
            {galeriaEspaco.map((foto) => (
              <div
                key={foto.src}
                className="relative overflow-hidden rounded-2xl break-inside-avoid"
              >
                <Image
                  src={foto.src}
                  alt={foto.alt}
                  width={600}
                  height={800}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="h-auto w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaFinal />
    </>
  );
}
