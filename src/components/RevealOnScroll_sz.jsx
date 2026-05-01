// src/components/RevealOnScroll_sz.jsx
import React, { useEffect, useRef, useState } from "react";

const RevealOnScroll_sz = ({ children, delay = 0 }) => {
  const [isVisible_sz, setIsVisible_sz] = useState(false);
  const domRef_sz = useRef();

  useEffect(() => {
    const observer_sz = new IntersectionObserver(
      (entries) => {
        // Only trigger once when it enters the screen
        if (entries[0].isIntersecting) {
          setIsVisible_sz(true);
          // Unobserve after revealing so it doesn't animate again if they scroll up
          if (domRef_sz.current) {
            observer_sz.unobserve(domRef_sz.current);
          }
        }
      },
      {
        threshold: 0.15, // Triggers when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px", // Triggers slightly before it fully hits the bottom
      },
    );

    const currentRef_sz = domRef_sz.current;
    if (currentRef_sz) {
      observer_sz.observe(currentRef_sz);
    }

    return () => {
      if (currentRef_sz) {
        observer_sz.unobserve(currentRef_sz);
      }
    };
  }, []);

  return (
    <div
      ref={domRef_sz}
      className={`animate-on-scroll ${isVisible_sz ? "is-visible" : ""}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default RevealOnScroll_sz;
