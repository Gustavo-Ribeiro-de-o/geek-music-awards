"use client";

import { useEffect, useState } from "react";
import { Code2, Vote } from "lucide-react";
import { DEFAULT_SETTINGS } from "@/data/gma-data";

const STORAGE_KEY = "gma-welcome-seen";

type Step = "credit" | "votes" | null;

export function WelcomeModal() {
  const [step, setStep] = useState<Step>(null);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    setStep("credit");
  }, []);

  const closeAll = () => {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setStep(null);
  };

  // Com a votação encerrada, não mostra a explicação de como votar.
  const afterCredit = () => (DEFAULT_SETTINGS.votingOpen ? setStep("votes") : closeAll());

  if (!step) return null;

  if (step === "credit") {
    return (
      <div className="modal-overlay" onClick={afterCredit}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <div className="modal__icon modal__icon--success">
            <Code2 size={28} />
          </div>
          <h3>The Best Geek 2026</h3>
          <p className="muted">Este sistema foi desenvolvido manualmente por: <strong style={{ color: "var(--white)" }}>BachiraMusic</strong></p>
          <div className="modal__actions">
            <button className="btn btn--primary" style={{ width: "100%" }} onClick={afterCredit}>
              Fechar
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={closeAll}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__icon modal__icon--success">
          <Vote size={28} />
        </div>
        <h3>Como funciona a votação</h3>
        <p className="muted">Você tem <strong style={{ color: "var(--white)" }}>5 votos por categoria</strong> (LENDAS, PRODÍGIOS e PEQUENOS GIGANTES).</p>
        <div className="modal__actions">
          <button className="btn btn--primary" style={{ width: "100%" }} onClick={closeAll}>
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
