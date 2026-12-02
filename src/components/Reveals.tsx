"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Fades in anything with class "reveal" as it scrolls into view. */
export default function Reveals() {
  const pathname = usePathname();

  useEffect(() => {
    const items = document.querySelectorAll(".reveal:not(.is-in)");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    items.forEach((item) => io.observe(item));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
