"use client";

export default function HeroHeader({
  backgroundImage,
  title,
  subtitle,
  buttons = [],
}) {
  return (
    <section className="relative w-full h-[90vh] min-h-[480px]">
      {/*Background Image*/}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />
      {/* Content Section */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="realtive z-10 h-full flex items-center justify-center">
          <div className="text-center px-4 max-w-4xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif italic text-secondary leading-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-base sm:text-lg text-secondary italic">
                {subtitle}
              </p>
            )}
            {buttons.length > 0 && (
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                {buttons.map((button) => (
                  <a
                    key={button.label}
                    href={button.href}
                    className="px-8 py-3 border border-secondary rounded-full text-sm tracking-[0.15em] uppercase text-secondary hover:bg-main transition"
                  >
                    {button.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
