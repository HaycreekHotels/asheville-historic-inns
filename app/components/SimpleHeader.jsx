"use client";

export default function SimpleHeader({ title, content, cta, buttons = [] }) {
  return (
    <section className="flex flex-col justify-center gap-8 text-center py-5 px-5 md:py-24 md:px-64 bg-transparent text-main ">
      <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl uppercase">
        {title}
      </h3>
      <p className="text-sm sm:text-md md:text-lg lg:text-xl px-0 md:px-18">
        {content}
      </p>
      {buttons.length > 0 && (
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {buttons.map((button) => (
            <a
              key={button.label}
              href={button.href}
              className="px-8 py-3 border border-main rounded-full text-sm tracking-[0.15em] uppercase text-main hover:bg-main hover:text-secondary hover:border-main transition"
            >
              {button.label}
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
