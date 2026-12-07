"use client";

import { Reveal } from "./ui";
import { ArtistCard } from "./ArtistCard";
import { ARTISTS } from "@/data/gma-data";
import { getTier, TIER_LABEL, type Tier } from "@/lib/tiers";

const TIERS: Tier[] = ["lendas", "prodigios", "pequenos-gigantes"];

// Todos os indicados de 2026, separados por faixa.
export function NomineesList() {
  return (
    <>
      {TIERS.map((tier) => (
        <div key={tier} className="nominees__tier">
          <h3 className="nominees__tier-title">{TIER_LABEL[tier]}</h3>
          <div className="grid grid--artists">
            {ARTISTS.filter((a: any) => getTier(a.subscriberCount) === tier).map((a: any, i: number) => (
              <Reveal key={a.id} delay={(i % 4) * 60}>
                <ArtistCard artist={a} votingOpen={false} />
              </Reveal>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
