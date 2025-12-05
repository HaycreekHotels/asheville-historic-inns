// components/InnDetailCard.jsx

export default function InnDetailCard({
  title,
  imageSrc,
  imageAlt,
  intro,
  features = [],
  buttonLabel,
  buttonHref,
  bgClass = "bg-main",
  textClass = "text-secondary",
}) {
  return (
    <section className={`${bgClass} ${textClass} py-10 md:py-12`}>
      <div className="max-w-5xl mx-auto ">
        <div className=" px-4 py-6 md:px-8 md:py-8">
          <div className="grid gap-8 md:grid-cols-[repeat(2,1fr)] items-start">
            {/* Image column */}
            <div>
              <div className="aspect-[4/5] overflow-hidden ">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Text column */}
            <div className="space-y-5 text-sm md:text-base">
              {/* Title */}
              <h3 className="text-lg md:text-xl font-semibold tracking-[0.15em] uppercase">
                {title}
              </h3>

              {/* Intro paragraph */}
              {intro && (
                <p className={`leading-relaxed ${textClass}`}>{intro}</p>
              )}

              {/* Feature blocks */}
              {features.map((feature) => (
                <div key={feature.heading}>
                  <h4 className="text-xs font-bold uppercase tracking-[0.18em] mb-1">
                    {feature.heading}
                  </h4>
                  <p
                    className={`text-sm md:text-base leading-relaxed ${textClass}`}
                  >
                    {feature.body}
                  </p>
                </div>
              ))}

              {/* Button */}
              {buttonLabel && buttonHref && (
                <div className="pt-2">
                  <a
                    href={buttonHref}
                    className="inline-flex px-8 py-3 rounded-full border border-current text-xs md:text-sm tracking-[0.18em] uppercase justify-center hover:bg-white/10 transition"
                  >
                    {buttonLabel}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
