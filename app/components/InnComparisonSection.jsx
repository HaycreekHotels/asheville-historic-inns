export default function InnComparisonSection({ title, inns = [] }) {
  return (
    <section className="bg-[#3a2b28] py-16 md:py-20 text-white">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Heading */}
        <h2 className="text-center text-lg md:text-xl tracking-[0.3em] uppercase mb-6">
          {title}
        </h2>

        {/* Separator line */}
        <div className="h-px w-full bg-white/40 mb-10 md:mb-12" />

        {/* Columns */}
        <div className="grid gap-10 md:gap-8 md:grid-cols-3">
          {inns.map((inn) => (
            <article key={inn.name} className="flex flex-col gap-6">
              {/* Inn name */}
              <h3 className="text-lg md:text-xl font-semibold">{inn.name}</h3>

              {/* Info sections */}
              <div className="space-y-5 text-sm md:text-base">
                {inn.sections.map((section) => (
                  <div key={section.label}>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.18em] mb-1">
                      {section.label}
                    </h4>
                    <p className="text-sm md:text-base leading-relaxed text-[#f2e8df]">
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Button */}
              <div className="mt-4">
                <a
                  href={inn.buttonHref}
                  className="inline-flex  px-8 py-3 rounded-full border border-white bg-white/0 text-xs md:text-sm tracking-[0.18em] uppercase justify-center hover:bg-white/10 transition"
                >
                  {inn.buttonLabel}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
