type Props = {
  eyebrow?: string;
  titulo: string;
  descricao?: string;
  centro?: boolean;
  claro?: boolean;
};

export default function SectionHeading({
  eyebrow,
  titulo,
  descricao,
  centro = false,
  claro = false,
}: Props) {
  return (
    <div className={`${centro ? "mx-auto text-center" : ""} max-w-2xl`}>
      {eyebrow && (
        <p
          className={`mb-4 text-[11px] font-medium uppercase tracking-widest2 ${
            claro ? "text-gold-light" : "text-gold-dark"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-4xl leading-tight md:text-[2.75rem] ${
          claro ? "text-cream" : "text-brown"
        }`}
      >
        {titulo}
      </h2>
      {descricao && (
        <p
          className={`mt-5 text-[15px] leading-relaxed ${
            claro ? "text-cream/80" : "text-brown-soft"
          }`}
        >
          {descricao}
        </p>
      )}
    </div>
  );
}
