import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";
import { faq } from "@/data/site-content";

export default function FaqSection() {
  return (
    <section className="section bg-cream">
      <div className="container-site grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <SectionHeading
          eyebrow="Dúvidas frequentes"
          titulo="Perguntas que recebemos"
          descricao="Se a sua dúvida não estiver aqui, fale com a gente pelo WhatsApp."
        />
        <Accordion itens={faq} />
      </div>
    </section>
  );
}
