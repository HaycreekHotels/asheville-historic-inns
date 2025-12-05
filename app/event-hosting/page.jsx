import HeroHeader from "../components/HeroHeader";
import SimpleHeader from "../components/SimpleHeader";
import InnComparisonSection from "../components/InnComparisonSection";
import ParallaxPhoto from "../components/ParallaxPhoto";
import WhatAwaitsYou from "../components/WhatAwaitsYou";

const inns = [
  {
    name: "Albemarle Inn",
    sections: [
      {
        label: "Ideal For",
        body: "Elegant garden weddings, intimate ceremonies & family-focused celebrations.",
      },
      {
        label: "The Ambience",
        body: "Greek Revival mansion with spacious veranda, formal gardens; views, grand staircase, fireplaces, both indoor & outdoor ceremony sites.",
      },
      {
        label: "Guest Capacity",
        body: "Up to ~50 people; lots of flexibility via five wedding packages: elopement, mansion wedding, Sunday afternoon weddings, etc.",
      },
    ],
    buttonLabel: "Albemarle Inn",
    buttonHref: "/albemarle-inn",
  },
  {
    name: "Beaufort House Inn",
    sections: [
      {
        label: "Ideal For",
        body: "Low-key but refined gatherings: retreats, family milestones, bachelorette weekends, business offsite meetings etc.",
      },
      {
        label: "The Ambience",
        body: "Beautiful gardens, wrap-around porch, indoor parlors; historic Queen Anne setting for elegant yet relaxed gatherings.",
      },
      {
        label: "Guest Capacity",
        body: "Smaller gatherings, cozy size that feels personal and authentic.",
      },
    ],
    buttonLabel: "Beaufort House Inn",
    buttonHref: "/beaufort-house-inn",
  },
  {
    name: "Cedar Crest Inn",
    sections: [
      {
        label: "Ideal For",
        body: "Micro-weddings, elopements, romantic vows, memorable small celebrations.",
      },
      {
        label: "The Ambience",
        body: "Iconic pink Victorian mansion with porches, gardens, formal parlors, terraces; both outdoor garden and indoor formal rooms.",
      },
      {
        label: "Guest Capacity",
        body: "Up to ~25 guests for intimate weddings; for larger parties up to ~150 for outdoor events (seasonal).",
      },
    ],
    buttonLabel: "Cedar Crest Inn",
    buttonHref: "/cedar-crest-inn",
  },
];
const whatAwaitsItems = [
  {
    heading: "Albemarle Inn: Customizable Wedding Packages",
    body: "ranging from elopements for two up to full weddings with receptions.",
  },
  {
    heading: "Ceremonies in gardens, on veranda, by fireplace",
    body: "Grand staircase, or indoors in elegant parlors depending on weather and comfort.",
  },
  {
    heading: "Seasonal Charm",
    body: "outdoor space shines in Spring-Fall; for colder months, we have indoor rooms, formal foyers, fireplaces.",
  },
  {
    heading: "Personal Touches",
    body: "decor, florals, cake, toasts, photography; flexible layouts to reflect your taste.",
  },
  {
    heading: "Gatherings Beyond Weddings:",
    body: "family celebrations, reunions, retreats, small business meetings, bachelorette weeks all in inspiring historic settings.",
  },
];

export default function page() {
  return (
    <main>
      <header>
        <HeroHeader
          backgroundImage="images/Hero/wedding.png"
          title="Event hosting at asheville historic inns"
        />
      </header>
      {/* Intro */}
      <section>
        <SimpleHeader
          title="Where your special moments find a home in history, charm, and grace."
          content="Our three historic inns each offer something unique for weddings, gatherings, and celebrations. Whether you're planning an intimate elopement, a family reunion, or a dreamy outdoor ceremony, we’re here to help you craft meaningful events in places that inspire and linger long in the heart."
        />
      </section>
      {/* Comparison Section */}
      <section>
        <InnComparisonSection title="Which Inn Fits Your Vision" inns={inns} />
      </section>
      {/* Parallax Photo */}
      <section>
        <ParallaxPhoto image="/images/Hero/champagne.png" />
      </section>
      {/* What We Include */}
      <section>
        <WhatAwaitsYou
          title="What we include & Can Tailor"
          imageSrc="/images/Albemerle/ex-albemerle-2.png"
          imageAlt="Exterior view of the front lobby doors to the Albemarle Inn with its two story high columns and historic trees"
          items={whatAwaitsItems}
        />
      </section>
    </main>
  );
}
