import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import { site, contato } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Política de privacidade da IB Clinic: como tratamos os dados de quem visita nosso site e entra em contato conosco.",
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function PoliticaPage() {
  return (
    <>
      <PageHeader eyebrow="Transparência" titulo="Política de Privacidade" />

      <section className="bg-cream py-16 md:py-20">
        <div className="container-site max-w-3xl space-y-8 text-[14.5px] leading-relaxed text-brown-soft">
          <p>
            Esta Política de Privacidade explica como a {site.nome} trata as
            informações de quem visita este site e entra em contato conosco.
          </p>

          <div>
            <h2 className="mb-2 font-serif text-2xl text-brown">
              1. Quais dados coletamos
            </h2>
            <p>
              Este site é informativo e não possui formulários de cadastro ou
              área de login. Não coletamos dados pessoais automaticamente. As
              informações que você compartilha conosco são aquelas que você nos
              envia voluntariamente ao iniciar uma conversa pelo WhatsApp,
              Instagram ou e-mail (como nome e mensagem).
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-2xl text-brown">
              2. Como usamos as informações
            </h2>
            <p>
              Utilizamos os dados fornecidos exclusivamente para responder às
              suas mensagens, agendar atendimentos e prestar informações sobre
              nossos serviços. Não vendemos nem compartilhamos seus dados com
              terceiros para fins comerciais.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-2xl text-brown">
              3. Links e serviços externos
            </h2>
            <p>
              Ao clicar nos botões de WhatsApp, Instagram ou no mapa, você é
              direcionado a plataformas de terceiros (Meta e Google), que
              possuem suas próprias políticas de privacidade. Recomendamos a
              leitura dos termos desses serviços.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-2xl text-brown">
              4. Imagens e resultados
            </h2>
            <p>
              As imagens de resultados publicadas neste site foram divulgadas
              mediante autorização. Resultados de procedimentos estéticos podem
              variar de acordo com cada paciente.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-2xl text-brown">
              5. Seus direitos
            </h2>
            <p>
              Conforme a Lei Geral de Proteção de Dados (LGPD), você pode
              solicitar, a qualquer momento, informações sobre os dados que
              eventualmente tenha nos enviado, bem como sua correção ou
              exclusão.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-2xl text-brown">6. Contato</h2>
            <p>
              Em caso de dúvidas sobre esta política, entre em contato pelo
              e-mail{" "}
              <a
                href={`mailto:${contato.email}`}
                className="text-gold-dark underline-offset-2 hover:underline"
              >
                {contato.email}
              </a>
              .
            </p>
          </div>

          <p className="text-[12.5px] italic text-brown-mute">
            Última atualização: maio de 2026.
          </p>
        </div>
      </section>
    </>
  );
}
