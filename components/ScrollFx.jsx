"use client";

import { useEffect } from "react";

/**
 * Attaches the prototype's scroll behaviors to the static markup:
 *  - nav blur/condense after scrolling
 *  - subtle parallax on [data-parallax] background blobs
 *  - scroll-triggered fade-up reveals via IntersectionObserver (+ fallback)
 *
 * Renders nothing; runs purely as side effects so the page stays a
 * server-rendered static document (good for SEO + first paint).
 */
export default function ScrollFx() {
  useEffect(() => {
    const nav = document.getElementById("nav");

    const onScroll = () => {
      if (nav) {
        if (window.scrollY > 20) nav.classList.add("scrolled");
        else nav.classList.remove("scrolled");
      }
      const y = window.scrollY;
      document.querySelectorAll("[data-parallax]").forEach((el) => {
        const f = parseFloat(el.getAttribute("data-parallax"));
        el.style.transform = `translateY(${y * f}px)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const reveals = [...document.querySelectorAll(".reveal")];
    const show = (el) => el.classList.add("in");
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            show(e.target);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach((el) => io.observe(el));

    const fallbackCheck = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      document.querySelectorAll(".reveal:not(.in)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > 0) show(el);
      });
    };
    const onScrollFallback = () => requestAnimationFrame(fallbackCheck);
    window.addEventListener("scroll", onScrollFallback, { passive: true });
    window.addEventListener("resize", fallbackCheck);
    window.addEventListener("load", fallbackCheck);
    fallbackCheck();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onScrollFallback);
      window.removeEventListener("resize", fallbackCheck);
      window.removeEventListener("load", fallbackCheck);
      io.disconnect();
    };
  }, []);

  return null;
}
