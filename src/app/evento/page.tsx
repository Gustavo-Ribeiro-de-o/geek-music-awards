import Link from "next/link";
import { Calendar, Trophy } from "lucide-react";
import { Reveal } from "@/components/ui";

export default function EventPage() {
  return (
    <section className="section section--top event-page">
      <Reveal>
        <span className="eyebrow"><Calendar size={14} /> Cerimônia oficial</span>
        <h1 className="page-title">A premiação 2026 já aconteceu</h1>
        <p className="muted">A votação foi encerrada e os campeões já foram anunciados.</p>
      </Reveal>

      <Reveal delay={80}>
        <Link href="/" className="btn btn--primary" style={{ marginTop: "1.5rem" }}>
          <Trophy size={16} /> VER OS VENCEDORES
        </Link>
      </Reveal>
    </section>
  );
}
