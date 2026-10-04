"use client";

import { useEffect, useState } from "react";
import LogoMark from "./LogoMark";

const STORAGE_KEY = "as-intro-seen";

// Pantalla de entrada: hace pasar los títulos de los trabajos y se retira.
// Se muestra una vez por sesión y se salta si el usuario prefiere menos movimiento.
export default function IntroLoader({ items }: { items: string[] }) {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1";
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // sin acceso a sessionStorage: mostramos la intro igual
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const skip = seen || reduced;
    const tick = skip ? null : setInterval(() => setIndex((i) => i + 1), 140);
    const leave = setTimeout(() => setLeaving(true), skip ? 0 : 1800);
    const hide = setTimeout(() => setVisible(false), skip ? 0 : 2500);

    return () => {
      if (tick) clearInterval(tick);
      clearTimeout(leave);
      clearTimeout(hide);
    };
  }, []);

  if (!visible) return null;

  const words = items.length > 0 ? items : ["Andrés Sbrancia"];
  const current = words[index % words.length];

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-paper transition-transform duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] ${
        leaving ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <LogoMark height={120} priority />
      <p className="font-display h-8 px-6 text-center text-xl font-black uppercase md:text-2xl">{current}</p>
    </div>
  );
}
