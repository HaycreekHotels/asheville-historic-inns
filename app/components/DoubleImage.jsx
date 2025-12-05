"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function DoubleImage({ image1, alt1, image2, alt2 }) {
  const imageContainer = useRef(null);

  useLayoutEffect(() => {
    const q = gsap.utils.selector(imageContainer);

    const context = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: imageContainer.current,
          start: "top 70%",
          toggleActions: "play none none none",
          once: true,
        },
      });

      tl.fromTo(
        q(".image-wrapper img"),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 2.5, stagger: 0.5 },
        "-=0.25"
      );
    });
    return () => context.revert();
  }, []);

  return (
    <section
      ref={imageContainer}
      className="bg-main flex flex-col md:flex-row justify-center items-center gap-12 py-8 px-8 md:px-44 md:py-12 lg:px-24"
    >
      <div className="image-wrapper">
        <img src={image1} alt={alt1} />
      </div>
      <div className="image-wrapper">
        <img src={image2} alt={alt2} />
      </div>
    </section>
  );
}
