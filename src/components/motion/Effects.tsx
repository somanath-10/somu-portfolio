import { useEffect, useState } from "react";

export function useSystemMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  return reduced;
}

export function readPreference(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}

export function savePreference(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* Storage is optional. */ }
}

export function Monogram() {
  return (
    <svg className="monogram" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M44 15H24l-9 9v8h20v8l-9 9H14M39 15l10 10v8l-8 7 9 9" stroke="currentColor" strokeWidth="3.8" strokeLinecap="square" strokeLinejoin="bevel" />
    </svg>
  );
}
