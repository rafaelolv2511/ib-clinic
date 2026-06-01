import Hero from "@/components/sections/Hero";
import Apresentacao from "@/components/sections/Apresentacao";
import ServicosDestaque from "@/components/sections/ServicosDestaque";
import Diferenciais from "@/components/sections/Diferenciais";
import SobreProfissional from "@/components/sections/SobreProfissional";
import GaleriaEspaco from "@/components/sections/GaleriaEspaco";
import Resultados from "@/components/sections/Resultados";
import Avaliacoes from "@/components/sections/Avaliacoes";
import FaqSection from "@/components/sections/FaqSection";
import Localizacao from "@/components/sections/Localizacao";
import CtaFinal from "@/components/sections/CtaFinal";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Apresentacao />
      <ServicosDestaque />
      <Diferenciais />
      <SobreProfissional />
      <GaleriaEspaco />
      <Resultados />
      <Avaliacoes />
      <FaqSection />
      <Localizacao />
      <CtaFinal />
    </>
  );
}
