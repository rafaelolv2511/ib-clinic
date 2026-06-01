import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { galeriaEspaco } from "@/data/site-content";

export default function GaleriaEspaco() {
  const fotos = galeriaEspaco.slice(0, 6);
  return (
    <section id="nosso-espaco" className="section scroll-mt-24 bg-cream">
      <div className="container-site">
        <SectionHeading
          eyebrow="Nosso espaço"
          titulo="Um ambiente pensado para o seu bem-estar"
          descricao="Cada detalhe foi cuidado para que sua visita seja um momento de acolhimento e tranquilidade."
        />
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {fotos.map((foto, i) => (
            <div
              key={foto.src}
              className={`relative overflow-hidden rounded-2xl ${
                i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-square"
              }`}
            >
              <Image
                src={foto.src}
                alt={foto.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Button href="/espaco" variant="secundario">
            Ver o espaço completo
          </Button>
        </div>
      </div>
    </section>
  );
}
