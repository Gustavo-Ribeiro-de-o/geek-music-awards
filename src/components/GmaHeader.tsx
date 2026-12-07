"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";

export function GmaHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <div className="header__inner" style={{ justifyContent: "center" }}>
        <Link href="/" className="logo">
          <Sparkles size={20} className="logo__icon" />
          <span>THE BEST <b>GEEK 2026</b></span>
        </Link>
      </div>
    </header>
  );
}
