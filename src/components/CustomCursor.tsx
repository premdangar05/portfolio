"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useSpring(cursorX, { damping: 30, stiffness: 150, mass: 0.8 });
  const ringY = useSpring(cursorY, { damping: 30, stiffness: 150, mass: 0.8 });
  const ringScale = useSpring(1, { damping: 25, stiffness: 200 });
  const dotOpacity = useSpring(0, { damping: 20, stiffness: 300 });
  // Use state for touch detection to avoid SSR/hydration mismatch
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    // Detect touch device safely client-side only
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    
    if (isTouchDevice) {
      // Small timeout prevents the synchronous setState cascading render warning
      setTimeout(() => setIsTouch(true), 0);
      return;
    }
    
    // Explicitly set to false in case it was somehow true
    setTimeout(() => setIsTouch(false), 0);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      dotOpacity.set(1);
    };

    const handleMouseEnter = () => {
      ringScale.set(2.2);
      dotOpacity.set(0);
    };

    const handleMouseLeave = () => {
      ringScale.set(1);
      dotOpacity.set(1);
    };

    window.addEventListener("mousemove", moveCursor);

    // Track registered elements to avoid duplicate listeners
    const registered = new WeakSet<Element>();

    const registerElement = (el: Element) => {
      if (registered.has(el)) return;
      registered.add(el);
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    };

    // Register current interactive elements
    document.querySelectorAll(
      "a, button, [role='button'], input, textarea, [data-cursor-hover]"
    ).forEach(registerElement);

    // MutationObserver for dynamically added elements — uses WeakSet to prevent duplicates
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType !== Node.ELEMENT_NODE) return;
          const el = node as Element;
          el.querySelectorAll(
            "a, button, [role='button'], input, textarea, [data-cursor-hover]"
          ).forEach(registerElement);
          if (el.matches("a, button, [role='button'], input, textarea, [data-cursor-hover]")) {
            registerElement(el);
          }
        });
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      observer.disconnect();
      // Note: WeakSet cleanup is handled automatically by GC
    };
  }, [cursorX, cursorY, dotOpacity, ringScale]);

  // Don't render on touch devices (uses state, not direct window check, to avoid SSR mismatch)
  if (isTouch) return null;

  return (
    <div className="custom-cursor pointer-events-none fixed inset-0 z-[9999] hidden md:block mix-blend-difference" aria-hidden="true">
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 w-[6px] h-[6px] rounded-full bg-white"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: dotOpacity,
        }}
      />

      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 w-[36px] h-[36px] rounded-full border border-white/40"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          scale: ringScale,
          opacity: dotOpacity,
        }}
      />
    </div>
  );
}
