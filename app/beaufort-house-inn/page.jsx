import LogoHeader from "../components/LogoHeader";
import BasicHeader from "../components/BasicHeader";
import DoubleImage from "../components/DoubleImage";
import WhatAwaitsYou from "../components/WhatAwaitsYou";

const whatAwaitsItems = [
  {
    heading: "Distinctive Guestrooms",
    body: "Uniquely designed rooms with private baths, some with private entrances in cottages and carriage houses.",
  },
  {
    heading: "Modern Comforts",
    body: "Wi-Fi, TVs, two-person Jacuzzis in select rooms, and complimentary snacks.",
  },
  {
    heading: "Inviting Spaces",
    body: "Relax indoors in the parlor or breakfast room, or outdoors in the gardens and on the wraparound porch.",
  },
  {
    heading: "Perfect for Special Stays",
    body: "Ideal for romantic getaways, anniversaries, honeymoons, or any occasion where setting matters.",
  },
];

export default function page() {
  return (
    <main>
      <header>
        <LogoHeader
          backgroundImage="/images/Beaufort/bb-hero.png"
          logo="/images/logos/BHI logo white.png"
          subtitle="The Gracious Southern Historian"
          buttons={[
            { label: "Book Now", href: "https://www.beauforthouse.com/" },
          ]}
        />
      </header>
      {/* Text Block */}
      <section>
        <BasicHeader
          title="step into storybook asheville"
          content="Nestled on 1.5 lush acres in Asheville’s historic Chestnut Hill district, Beaufort House Inn is a grand Queen Anne Victorian home (built in 1894) that invites you to enjoy elegance without pretension. Just a half-mile walk from downtown’s cafés, galleries, and summer festivals, but secluded enough to unwind in beautiful gardens, on the wrap-around porch, or in cozy interiors."
          buttons={[
            {
              label: "Reserve Your Stay",
              href: "https://resnexus.com/resnexus/reservations/book/9775008E-3A88-4DFB-86D1-EAA63A20FE77?_gl=1*myfw0o*_ga*MTM5NDM5NzUzNC4xNzU5MjUwNzQx*_ga_96QWCDPC41*czE3NjQ5NjMxNDgkbzEwJGcxJHQxNzY0OTYzMTkwJGoxOCRsMCRoMA..*_ga_21WN6F59MT*czE3NjQ5NjMxNDgkbzEyJGcxJHQxNzY0OTYzMTkwJGoxOCRsMCRoMA..&_ga=2.230046357.869826161.1764963148-1394397534.1759250741",
            },
          ]}
        />
      </section>
      {/* Image Gallery */}
      <DoubleImage
        image1="/images/Beaufort/ex-beaufort-1.png"
        alt1="A Flute of champagne and a plate of chocolate covered strawberries on a dining table."
        image2="/images/Beaufort/ex-beaufort-2.png"
        alt2="Wooden queen size bed in a historic guest room at the Beaufort House Inn"
      />
      {/* What Awaits You */}
      <WhatAwaitsYou
        title="What Awaits You"
        imageSrc="/images/Beaufort/swing-beaufort.png"
        imageAlt="Guest Bathroom with hard wood floors, full body mirror, and complimentry towels and toiltries"
        items={whatAwaitsItems}
      />
    </main>
  );
}
