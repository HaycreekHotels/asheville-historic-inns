"use client";

export default function WhatAwaitsYou({
  title,
  imageSrc,
  imageAlt,
  items = [],
}) {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h3 className="text-center text-xl md:text-2xl tracking-[0.3em] uppercase text-slate-900 mb-10 md:mb-14">
          {title}
        </h3>
        <div className="grid gap-10 md:gap-14 md:grid-cols-2 items-start">
          <div className=" overflow-hidden">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <ul className="space-y-6">
              {items.map((item) => (
                <li key={item.heading} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-900" />

                  <div>
                    <h4 className="font-semibold text-slate-900">
                      {item.heading}
                    </h4>
                    <p className="mt-1 text-sm md:text-base text-slate-700 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
