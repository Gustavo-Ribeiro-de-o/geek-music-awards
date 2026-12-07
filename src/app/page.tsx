import { Trophy } from "lucide-react";
import { Reveal } from "@/components/ui";
import { NomineesList } from "@/components/NomineesList";

// Artes oficiais dos campeões da edição 2026 (public/vencedores).
const WINNERS = [
  { image: "/vencedores/lendas-m4rkim.webp", alt: "Campeão da categoria Lendas: M4rkim" },
  { image: "/vencedores/prodigios-slow-gm.webp", alt: "Campeão da categoria Prodígios: Slow GM" },
  { image: "/vencedores/pequenos-gigantes-ark-king.webp", alt: "Campeão da categoria Pequenos Gigantes: Ark King" },
  { image: "/vencedores/favorito-publico-anirap.webp", alt: "Campeão de Artista Favorito do Público: AniRap" },
];

export default function HomePage() {
  return (
    <section className="section section--top winners">
      <Reveal>
        <span className="eyebrow"><Trophy size={14} /> Geek Music Awards 2026</span>
        <h1 className="page-title">Os vencedores</h1>
      </Reveal>

      <div className="winners__grid">
        {WINNERS.map((w, i) => (
          <Reveal key={w.image} delay={i * 80}>
            <img src={w.image} alt={w.alt} width={846} height={1058} className="winners__art" />
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <h2 className="winners__next">
          Estamos preparando a <span className="grad-text">premiação de 2027!</span>
        </h2>
      </Reveal>

      <Reveal delay={80}>
        <h2 className="nominees__title">Nossos parabéns para as indicações de 2026!!</h2>
        <p className="muted nominees__text">
          Parabéns a cada artista indicado, em todas as categorias! Vocês fizeram a primeira edição do
          Geek Music Awards acontecer. Foram mais de 16 mil votos de uma comunidade que ouve, apoia e
          acredita no trabalho de vocês. Ser indicado já é uma grande conquista: continuem criando,
          porque a cena geek é gigante por causa de vocês. Nos vemos em 2027!
        </p>
      </Reveal>

      <NomineesList />
    </section>
  );
}
