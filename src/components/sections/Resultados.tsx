import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { antesEDepois } from "@/data/site-content";

export default function Resultados() {
  if (!antesEDepois.ativo || antesEDepois.itens.length === 0) return null;

  return (
    <section className="section bg-cream-deep/40">
      <div className="container-site">
        <SectionHeading
          eyebrow={antesEDepois.titulo}
          titulo="Resultados naturais e harmoniosos"
          descricao="Imagens reais de procedimentos realizados na clínica, publicadas com autorização. Resultados podem variar de acordo com cada paciente."
          centro
        />
        {/* Layout em colunas: cada imagem aparece inteira, sem corte */}
        <div className="mx-auto mt-12 max-w-5xl gap-4 [column-fill:_balance] sm:columns-2 md:columns-3 [&>*]:mb-4">
          {antesEDepois.itens.map((item) => (
            <div
              key={item.src}
              className="overflow-hidden rounded-2xl border border-gold/15 bg-cream-card"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={900}
                height={1600}
                sizes="(max-width: 768px) 50vw, 33vw"
                className="h-auto w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
