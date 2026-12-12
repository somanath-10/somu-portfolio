import { useEffect } from "react";

export default function Reveals({ high }: { high: boolean }) {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>("main > section:not(#home)");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove("pending");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -4%" });
    targets.forEach(element => {
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.classList.add("reveal", "pending");
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      targets.forEach(element => element.classList.remove("reveal", "pending"));
    };
  }, [high]);
  return null;
}
