"use client";

export default function BasicHeader({ title, content, cta, buttons = [] }) {
  return (
    <section className="flex flex-col justify-center gap-8 text-center py-5 px-5 md:py-24 md:px-64 bg-main text-secondary ">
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
              className="px-8 py-3 border border-secondary rounded-full text-sm tracking-[0.15em] uppercase text-secondary hover:bg-secondary hover:text-main hover:border-secondary transition"
            >
              {button.label}
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
