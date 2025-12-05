import HeroHeader from "./components/HeroHeader";
import BasicHeader from "./components/BasicHeader";
import ParallaxPhoto from "./components/ParallaxPhoto";

const imgCard = "object-cover h-[400px] w-78 rounded-xl";

export default function Home() {
  return (
    <main className="">
      <header>
        <HeroHeader
          backgroundImage="/images/Hero/home-hero.png"
          title="Experience the charm of asheville’s Historic Inns"
          subtitle="Your Personal Guide to Southern Hospitality"
          buttons={[
            { label: "Cedar Crest Inn", href: "/cedar-crest-inn" },
            { label: "Beaufort House Inn", href: "/beaufort-house-inn" },
            { label: "Albemarle Inn", href: "/albemarle-inn" },
          ]}
        />
      </header>
      {/* Intro Para */}
      <section className="text-main flex flex-col justify-center gap-8 text-center py-5 px-5 md:py-24 md:px-64">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif uppercase">
          Where timeless architecture meets heartfelt hospitality
        </h2>
        <p className="text-sm sm:text-md md:text-lg lg:text-xl px-0 md:px-18">
          Asheville Historic Inns brings together three of the city’s most
          beloved bed and breakfasts,<strong> Albemarle Inn</strong>,{" "}
          <strong> Beaufort House Inn</strong>, and
          <strong> Cedar Crest Inn</strong>, each with its own story, style, and
          Southern grace. Whether you’re here for a romantic escape, a family
          gathering, or simply to slow down and savor Asheville’s charm, our
          inns offer a stay that feels personal, peaceful, and unforgettable.
        </p>
      </section>
      {/*Photo Card*/}
      <section className="flex flex-col md:flex-row justify-center items-center w-full py-8 gap-8">
        {/* Card 1 */}
        <div className="relative">
          <a href="/cedar-crest-inn">
            {/* Base image */}
            <img
              src="/images/Exterior/ceader-crest-ex.png"
              alt="Exterior shot of the historic pink Cedar Crest Inn during midday."
              className={imgCard}
            />

            {/* overlay */}
            <div className="absolute inset-0 bg-black/60 rounded-lg" />

            {/* Text overlay */}
            <div className="absolute inset-0 z-10 flex items-end justify-center py-8">
              <p className="text-secondary text-2xl leading-tight">
                Cedar Crest Inn
              </p>
            </div>
          </a>
        </div>
        {/* Card 2 */}
        <div className="relative">
          <a href="/beaufort-house-inn">
            {/* Base image */}
            <img
              src="/images/Exterior/beaufort-ex.png"
              alt="Exterior shot of the historic pink beaufort House Inn during midday."
              className={imgCard}
            />

            {/* overlay */}
            <div className="absolute inset-0 bg-black/60 rounded-lg" />

            {/* Text overlay */}
            <div className="absolute inset-0 z-10 flex items-end justify-center py-8">
              <p className="text-secondary text-2xl leading-tight">
                Beaufort House Inn
              </p>
            </div>
          </a>
        </div>
        {/* Card 3 */}
        <div className="relative">
          <a href="/albemarle-inn">
            {/* Base image */}
            <img
              src="/images/Exterior/albemarle-ex.png"
              alt="Exterior shot of the historic Albemarle Inn with tall columns surrounding the lobby door during midday."
              className={imgCard}
            />

            {/* overlay */}
            <div className="absolute inset-0 bg-black/60 rounded-lg" />

            {/* Text overlay */}
            <div className="absolute inset-0 z-10 flex items-end justify-center py-8">
              <p className="text-secondary text-2xl leading-tight">
                Albemarle Inn
              </p>
            </div>
          </a>
        </div>
        {/* Card 4 */}
        <div className="relative">
          <a href="/event-hosting">
            {/* Base image */}
            <img
              src="/images/Exterior/event-card.png"
              alt="Exterior shot of the historic pink Cedar Crest Inn during midday."
              className={imgCard}
            />

            {/* overlay */}
            <div className="absolute inset-0 bg-black/60 rounded-lg" />

            {/* Text overlay */}
            <div className="absolute inset-0 z-10 flex items-end justify-center py-8">
              <p className="text-secondary text-2xl leading-tight">
                Event Hosting
              </p>
            </div>
          </a>
        </div>
      </section>
      {/* Text Block */}
      <section>
        <BasicHeader
          title="Stay, savor, and celebrate"
          content="At Asheville Historic Inns, we believe every stay should feel a little extra special. That’s why we’ve crafted thoughtfully designed packages that bring out the best of Asheville and our historic homes."
          buttons={[{ label: "Explore Our Packages", href: "/our-packages" }]}
        />
      </section>
      {/*Parallax Photo */}
      <ParallaxPhoto image="/images/Exterior/Parallax-one.png" />
      {/* Text Block */}
      <section>
        <BasicHeader
          title="minutes from everything, miles from ordinary"
          content="At Asheville Historic Inns, we believe every stay should feel a little extra special. That’s why we’ve crafted thoughtfully designed packages that bring out the best of Asheville and our historic homes."
          buttons={[{ label: "Explore Our Packages", href: "/our-packages" }]}
        />
      </section>
    </main>
  );
}
