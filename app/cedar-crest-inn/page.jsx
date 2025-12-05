import LogoHeader from "../components/LogoHeader";
import BasicHeader from "../components/BasicHeader";
import DoubleImage from "../components/DoubleImage";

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
              href: "https://resnexus.com/resnexus/reservations/book/AA4F98F2-C8F3-4FBF-9EE6-272E858DF5F2?_gl=1*6kgelu*_ga*NDA1MDE5Mjg1LjE3NTkyNTM5NjA.*_ga_G-MG9Y97GK2F*czE3NjQ5MTM0NzEkbzYkZzEkdDE3NjQ5MTM3NDIkajYwJGwwJGgw*_ga_FMXHM6VS9F*czE3NjQ5MTM0NzEkbzYkZzEkdDE3NjQ5MTM3NDIkajYwJGwwJGgw*_ga_0M4Y9JBKHC*czE3NjQ5MTM0NzEkbzE0JGcxJHQxNzY0OTEzNzQyJGo2MCRsMCRoMA..",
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
    </main>
  );
}
