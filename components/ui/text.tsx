"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { emphasis } from "@/lib/i18n";

const EASE = [0.2, 1, 0.3, 1] as const;

/**
 * Words rise through a mask one after another. Split by word, never by letter, so
 * Arabic stays joined. *Starred* words get `em`.
 */
export function Rise({
  text,
  className = "",
  em = "font-bold lime-text",
  delay = 0,
  now = false,
}: {
  text: string;
  className?: string;
  em?: string;
  delay?: number;
  /** Play on mount instead of on first view. */
  now?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = emphasis(text);
  const stagger = Math.min(0.07, 0.5 / Math.max(words.length, 1));
  return (
    <motion.span
      className={className}
      initial={reduce ? false : "hide"}
      {...(now
        ? { animate: "show" }
        : { whileInView: "show", viewport: { once: true, margin: "0px 0px -6% 0px" } })}
    >
      {words.map((w, i) => (
        <Fragment key={`${w.text}-${i}`}>
          <span className="-my-[0.26em] inline-block overflow-hidden py-[0.26em] align-bottom">
            <motion.span
              className={`inline-block will-change-transform ${w.em ? em : ""}`}
              variants={{
                hide: { y: "110%", rotate: 3 },
                show: {
                  y: "0%",
                  rotate: 0,
                  transition: { duration: 0.9, delay: delay + i * stagger, ease: EASE },
                },
              }}
            >
              {w.text}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </motion.span>
  );
}

/** Fades and lifts into place the first time it scrolls into view. */
export function Appear({
  children,
  delay = 0,
  y = 30,
  className,
  as = "div",
  onEnter,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "p" | "span";
  /** Runs the first time it scrolls into view. */
  onEnter?: () => void;
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      onViewportEnter={onEnter}
    >
      {children}
    </Tag>
  );
}

/** Section heading: eyebrow, then a big light line with heavy starred words. */
export function Heading({
  eyebrow,
  title,
  lead,
  className = "",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  className?: string;
}) {
  return (
    <div className={`max-w-4xl ${className}`}>
      <Appear>
        <span className="eyebrow">{eyebrow}</span>
      </Appear>
      <h2 className="h-section mt-6">
        <Rise text={title} />
      </h2>
      {lead ? (
        <Appear delay={0.15}>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/65 sm:text-xl">{lead}</p>
        </Appear>
      ) : null}
    </div>
  );
}
