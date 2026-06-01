import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import Button from "@/components/ui/Button";
import { servicos } from "@/data/site-content";

export default function ServicosDestaque() {
  const destaques = servicos
    .filter((s) => s.destaqueNaHome)
    .sort((a, b) => a.ordem - b.ordem);

  return (
    <section className="section bg-cream-deep/40">
      <div className="container-site">
        <SectionHeading
          eyebrow="O que oferecemos"
          titulo="Tratamentos pensados para você"
          descricao="Procedimentos faciais e corporais com planejamento individualizado e foco em resultados naturais."
          centro
        />

        <div className="mt-14 flex flex-wrap justify-center gap-7">
          {destaques.map((servico) => (
            <div
              key={servico.id}
              className="w-full sm:w-[calc(50%-14px)] lg:w-[calc(33.333%-19px)]"
            >
              <ServiceCard servico={servico} />
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Button href="/servicos" variant="secundario">
            Ver todos os serviços
          </Button>
          <Button href="/servicos/lista" variant="secundario">
            Ver detalhes dos serviços
          </Button>
        </div>
      </div>
    </section>
  );
}
