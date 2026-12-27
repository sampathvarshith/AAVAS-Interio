"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface HeroRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "p";
  delay?: number;
}

/**
 * Word-by-word masked reveal for hero headlines.
 * Keeps original text accessible in the DOM and respects prefers-reduced-motion.
 */
export function HeroReveal({
  text,
  className = "",
  as: Tag = "h1",
  delay = 0.08,
}: HeroRevealProps) {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = el.querySelectorAll<HTMLElement>("[data-word-inner]");
    if (!words.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.035,
          delay: 0.02,
          ease: "power3.out",
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, text]);

  const wordList = text.split(" ");

  return (
    <Tag
      ref={containerRef as never}
      className={className}
      aria-label={text}
    >
      {wordList.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom pb-[0.06em] mr-[0.26em] last:mr-0"
          aria-hidden="true"
        >
          <span data-word-inner className="inline-block will-change-transform">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}

interface SectionHeadingRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}

/**
 * Scroll-triggered word reveal for section headings.
 */
export function SectionHeadingReveal({
  text,
  className = "",
  as: Tag = "h2",
}: SectionHeadingRevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = el.querySelectorAll<HTMLElement>("[data-heading-word]");
    if (!words.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { yPercent: 90, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.04,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text]);

  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom pb-[0.06em] mr-[0.25em] last:mr-0"
          aria-hidden="true"
        >
          <span data-heading-word className="inline-block will-change-transform">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}

interface BlockRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Subtle upward & opacity reveal for paragraphs, cards, and CTAs.
 */
export function BlockReveal({ children, className = "", delay = 0 }: BlockRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          delay,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  scaleFrom?: number;
}

/**
 * Cinematic image/video mask reveal + gentle scroll scaling.
 */
export function ParallaxFrame({
  children,
  className = "",
  scaleFrom = 1.08,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const media = el.querySelector<HTMLElement>("[data-parallax-media]");
    if (!media) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        media,
        { scale: scaleFrom },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [scaleFrom]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
