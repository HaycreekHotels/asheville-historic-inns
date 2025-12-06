"use client";

import { useState } from "react";

export default function TabbedGallery({ inns }) {
  const [activeId, setActiveId] = useState(inns[0]?.id);

  const activeInn = inns.find((inn) => inn.id === activeId);

  return (
    <section className="py-10 md:py-14">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/*Tab Bar*/}
        <div className="border-b border-main mb-10">
          <div className="flex justify-center gap-4">
            {inns.map((inn) => {
              const isActive = inn.id === activeId;

              return (
                <button
                  key={inn.id}
                  type="button"
                  onClick={() => setActiveId(inn.id)}
                  className={[
                    "px-6 md:px-8 py-2 md:py-3 text-xs md:text-sm tracking-[0.15em] uppercase",
                    "transition rounded-t-md -mb-px",
                    isActive
                      ? "bg-main text-secondary border border-main border-b-transparent"
                      : "text-main bg-transparent border border-transparent hover:bg-main hover:text-secondary",
                  ].join(" ")}
                >
                  {inn.name}
                </button>
              );
            })}
          </div>
        </div>
        {/* Active inn title */}
        {activeInn && (
          <h2 className="text-center text-lg md:text-xl font-semibold mb-8">
            {activeInn.name}
          </h2>
        )}

        {activeInn && (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 justify-items-center">
            {activeInn.images.map((image, i) => (
              <div
                key={image.src + i}
                className="w-full max-w-[320px] aspect-[4/3] rounded-xl overflow-hidden shadow-sm"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
