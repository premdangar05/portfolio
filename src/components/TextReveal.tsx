"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface TextRevealProps {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  splitBy?: "word" | "char";
  staggerDelay?: number;
}

export default function TextReveal({
  children,
  className = "",
  as: Tag = "span",
  delay = 0,
  splitBy = "word",
  staggerDelay = 0.04,
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const units = splitBy === "char" ? children.split("") : children.split(" ");

  return (
    <Tag className={className} aria-label={children}>
      <span ref={ref} className="inline" aria-hidden="true">
        {units.map((unit, i) => (
          <span key={i} className="inline-block overflow-hidden pl-[0.3em] -ml-[0.3em] pr-[0.3em] -mr-[0.3em] pt-[0.3em] -mt-[0.3em] pb-[0.3em] -mb-[0.3em]">
            <motion.span
              className="inline-block origin-bottom-left"
              initial={{ y: "110%" }}
              animate={isInView ? { y: "0%" } : { y: "110%" }}
              transition={{
                duration: 0.7,
                delay: delay + i * staggerDelay,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {unit}
              {splitBy === "word" && i < units.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
