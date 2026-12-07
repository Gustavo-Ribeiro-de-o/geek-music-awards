"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useVote } from "./VoteProvider";

// Garante que só um player toque por vez entre todos os cards da página:
// ao começar a tocar um, pausa o que estava tocando antes.
let activeCardAudio: HTMLAudioElement | null = null;

function handleCardAudioPlay(e: React.SyntheticEvent<HTMLAudioElement>) {
  const audio = e.currentTarget;
  if (activeCardAudio && activeCardAudio !== audio) {
    activeCardAudio.pause();
  }
  activeCardAudio = audio;
}

// O navegador limita quantos players de áudio podem existir ao mesmo tempo
// (no celular, cerca de 40), então cada card só carrega o áudio quando está
// perto da tela e solta quando sai.
function CardAudio({ src }: { src: string }) {
  const ref = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = ref.current;
    if (!audio) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!audio.getAttribute("src")) audio.src = src;
        } else if (audio.paused && audio.getAttribute("src")) {
          audio.removeAttribute("src");
          audio.load();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(audio);
    return () => io.disconnect();
  }, [src]);

  return <audio ref={ref} controls preload="metadata" className="artist-card__audio" onPlay={handleCardAudioPlay} />;
}

type Artist = {
  id: string;
  slug: string;
  name: string;
  genre: string;
  short: string;
  color: string;
  accent: string;
  photo?: string;
  photoPosition?: string;
  clipTitle?: string;
  clipUrl?: string;
};

export function ArtistCard({ artist, votingOpen }: { artist: Artist; votingOpen: boolean }) {
  const { openVote } = useVote();

  return (
    <div className="card artist-card">
      <div
        className="artist-card__avatar"
        style={{ background: artist.photo ? undefined : "linear-gradient(160deg, rgba(255,214,10,0.35), transparent)" }}
      >
        {artist.photo ? (
          <img
            src={artist.photo}
            alt={artist.name}
            className="artist-card__photo"
            style={artist.photoPosition ? { objectPosition: artist.photoPosition } : undefined}
          />
        ) : (
          <span>{artist.name[0]}</span>
        )}
      </div>
      <div className="artist-card__body">
        <h3>{artist.name}</h3>
        {artist.clipUrl ? (
          <div className="artist-card__clip">
            <p className="muted small">
              {artist.clipTitle ? (
                <>Faixa que os fãs gostam: <strong>{artist.clipTitle}</strong></>
              ) : (
                "Ouça um trecho:"
              )}
            </p>
            <CardAudio src={artist.clipUrl} />
          </div>
        ) : (
          <p className="muted small">{artist.short}</p>
        )}
        <div className="artist-card__actions">
          <Link
            href={`/artistas/${artist.slug}`}
            className="btn btn--ghost btn--sm"
            style={votingOpen ? undefined : { flex: 1 }}
          >
            VER PERFIL
          </Link>
          {votingOpen && (
            <button className="btn btn--primary btn--sm" onClick={() => openVote(artist)}>
              VOTAR
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
