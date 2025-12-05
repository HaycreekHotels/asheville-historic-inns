import LogoHeader from "../components/LogoHeader";
import BasicHeader from "../components/BasicHeader";
import DoubleImage from "../components/DoubleImage";
import WhatAwaitsYou from "../components/WhatAwaitsYou";

const whatAwaitsItems = [
  {
    heading: "Elegant Accommodations",
    body: "Eleven uniquely decorated rooms featuring canopy, sleigh, and brass beds, fine linens, sumptuous duvets, and tasteful décor throughout.",
  },
  {
    heading: "Restful Surroundings",
    body: "Relax on the expansive veranda, stroll through beautifully kept gardens, or unwind in common areas alive with natural light and quiet charm.",
  },
  {
    heading: "Art & Ambiance",
    body: "Original works by Asheville artist Rob Freet and classic craftsmanship (ornate woodwork, grand staircase) lend warmth and beauty to your stay.",
  },
  {
    heading: "Romantic Appeal",
    body: "Perfect for couples, honeymoons, or celebrations; weddings and events are also beautifully staged here.",
  },
  {
    heading: "Ideal Location",
    body: "In Grove Park District, close enough for Asheville’s downtown and Biltmore Village yet removed enough for peace & quiet.",
  },
];

export default function page() {
  return (
    <main>
      <header>
        <LogoHeader
          backgroundImage="/images/Exterior/albemarle-ex.png"
          logo="/images/logos/ABL White Logo.png"
          subtitle="The Graceful Romantic Host"
          buttons={[
            { label: "Book Now", href: "https://www.albemarleinn.com/" },
          ]}
        />
      </header>
      {/* Text Block */}
      <section>
        <BasicHeader
          title="Gracious hospitality & romantic, timeless appeal"
          content="Welcome to Albemarle Inn, a lovingly restored 1909 Greek Revival mansion in Asheville’s tranquil Grove Park District. Here you’ll find a quiet refuge from the rush. Grand columns, sweeping verandas, and lush gardens combine with elegant interiors and fine art touches. Whether you're wandering downtown, exploring Biltmore, or simply sipping coffee on the veranda, Albemarle offers elegance, comfort, and a heartfelt welcome for every guest."
          buttons={[
            {
              label: "Reserve Your Stay",
              href: "https://resnexus.com/resnexus/reservations/book/B7EFA5BE-DF3A-40B1-B566-17399263E703?_gl=1*uohkn8*_ga*MTIyMjgyNDUxNy4xNzQ4NjM4MTE2*_ga_9J1N3QWXZ6*czE3NjQ5NjM4OTgkbzM5JGcwJHQxNzY0OTYzODk4JGo2MCRsMCRoMA..*_ga_J2PTTM3113*czE3NjQ5NjM4OTkkbzM5JGcwJHQxNzY0OTYzODk5JGo2MCRsMCRoMA..&_ga=2.63503659.505645639.1764963899-1222824517.1748638116",
            },
          ]}
        />
      </section>
      {/* Image Gallery */}
      <DoubleImage
        image1="/images/Albemerle/int-albemerle-1.png"
        alt1="Two queen guestroom at the Albemarle Inn with original floral wallpaper, fixings but updated with air conditioner."
        image2="/images/Albemerle/int-albemerle-2.png"
        alt2="Luxrious Wooden staircase with original chandalier fixture."
      />
      {/* What Awaits You */}
      <WhatAwaitsYou
        title="What Awaits You"
        imageSrc="/images/Albemerle/ex-albemerle-1.png"
        imageAlt="Exterior of the Albemarle Inn back patio with iron patio furnitre in a sunny,warm spot. "
        items={whatAwaitsItems}
      />
    </main>
  );
}
