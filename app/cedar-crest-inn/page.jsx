import LogoHeader from "../components/LogoHeader";
import BasicHeader from "../components/BasicHeader";
import DoubleImage from "../components/DoubleImage";
import WhatAwaitsYou from "../components/WhatAwaitsYou";

const whatAwaitsItems = [
  {
    heading: "Complimentary Breakfast & Afternoon Wine",
    body: "Start your mornings with fresh offerings and wind down with a glass in the afternoon.",
  },
  {
    heading: "Spaces to Unwind",
    body: "Cozy porches, parlors, and quiet nooks perfect for reading, conversation, or simply soaking in the atmosphere.",
  },
  {
    heading: "Complimentary Comforts",
    body: "Free parking, Wi-Fi, tea, coffee, and cookies to make you feel at home.",
  },
  {
    heading: "Historic Ambience",
    body: "Victorian architecture, antique décor, and photo-worthy details throughout.",
  },
  {
    heading: "Unbeatable Location",
    body: "Just minutes from the Biltmore Estate entrance and a short stroll to Biltmore Village shops and dining.",
  },
];

export default function page() {
  return (
    <main>
      <header>
        <LogoHeader
          backgroundImage="/images/Ceader/cc-hero.png"
          logo="/images/logos/CCI white logo.png"
          subtitle="The Whimsical Lady of Charm"
          buttons={[
            { label: "Book Now", href: "https://www.cedarcrestinn.com/" },
          ]}
        />
      </header>
      {/* Text Block */}
      <section>
        <BasicHeader
          title="Asheville’s iconic pink lady"
          content="Step into history at the Cedar Crest Inn, a grand 1891 Victorian mansion lovingly known as Asheville’s “Pink Lady.” Surrounded by lush gardens and wraparound porches, this inn blends Southern charm, historic character, and modern comfort making it a favorite for romantic escapes, family getaways, and picture-perfect stays near the Biltmore Estate."
          buttons={[
            {
              label: "Reserve Your Stay",
              href: "https://resnexus.com/resnexus/reservations/book/AA4F98F2-C8F3-4FBF-9EE6-272E858DF5F2?_gl=1*otqxcm*_ga*NDA1MDE5Mjg1LjE3NTkyNTM5NjA.*_ga_G-MG9Y97GK2F*czE3NjQ5NjMyNDAkbzckZzAkdDE3NjQ5NjMyNDAkajYwJGwwJGgw*_ga_0M4Y9JBKHC*czE3NjQ5NjMyNDAkbzE1JGcwJHQxNzY0OTYzMjQwJGo2MCRsMCRoMA..*_ga_FMXHM6VS9F*czE3NjQ5NjMyNDAkbzckZzAkdDE3NjQ5NjMyNDAkajYwJGwwJGgw",
            },
          ]}
        />
      </section>
      {/* Image Gallery */}
      <DoubleImage
        image1="/images/Ceader/Int-ceader-1.png"
        alt1="A lavious chair place at the top of wodden stairs with historic floral wallpaper and blue curtains."
        image2="/images/Ceader/int-ceader-2.png"
        alt2="Historic stay in a king size bed room with orginal wooden fixtures and green chair."
      />
      {/* What Awaits You */}
      <WhatAwaitsYou
        title="What Awaits You"
        imageSrc="/images/Ceader/Int-ceader-3.png"
        imageAlt="Guest Bathroom with hard wood floors, full body mirror, and complimentry towels and toiltries"
        items={whatAwaitsItems}
      />
    </main>
  );
}
