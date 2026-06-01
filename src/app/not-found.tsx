import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-cream">
      <div className="container-site flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <p className="text-[11px] font-medium uppercase tracking-widest2 text-gold-dark">
          Página não encontrada
        </p>
        <h1 className="mt-4 font-serif text-5xl text-brown">404</h1>
        <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-brown-soft">
          A página que você procura não existe ou foi movida.
        </p>
        <div className="mt-8">
          <Button href="/" variant="secundario">
            Voltar ao início
          </Button>
        </div>
      </div>
    </section>
  );
}
