"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ParallaxPhoto({ image }) {
  const container = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      tl.fromTo(
        container.current,
        { yPercent: -10 },
        { yPercent: 10, ease: "none" },
        0
      );
    });

    return () => context.revert();
  }, []);
  return (
    <section className="relative w-full h-[70vh] min-h-[480px] overflow-hidden">
      <div
        ref={container}
        className="absolute inset-x-0 -top-10 -bottom-10 bg-cover bg-center will-change-transformr"
        style={{ backgroundImage: `url(${image})` }}
      />
    </section>
  );
}
