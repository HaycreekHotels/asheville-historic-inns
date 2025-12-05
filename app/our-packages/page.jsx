import HeroHeader from "../components/HeroHeader";
import SimpleHeader from "../components/SimpleHeader";
import InnDetailCard from "../components/InnDetailCard";

const cedarFeatures = [
  {
    heading: "Micro-Weddings & Elopements",
    body: "Up to 25 guests; garden or porch ceremonies, historic parlors, charming décor, all in the setting of the Pink Lady Victorian mansion.",
  },
  {
    heading: "Gathering & Retreats Package",
    body: "For small group retreats, family celebrations, bachelorette weekends; includes comfortable guest rooms, shared common spaces, gardens & verandas to gather and relax.",
  },
  {
    heading: "Pet-Friendly Get-Away",
    body: "Select rooms in Cottage/Carriage House; so your four-legged family members can be part of the memories.",
  },
];

const beaufortFeatures = [
  {
    heading: "ROmantic Getaways",
    body: "Ideal for honeymoons or anniversaries: cozy room, gourmet breakfast, private moments.",
  },
  {
    heading: "Special offers & Seasonal specials",
    body: "Watch for rotating deals, off-peak specials, or combo offers with Asheville experiences. ",
  },
  {
    heading: "Custom Packages on Request",
    body: "Want a special dinner, a spa add-on, or tickets to a show? Beaufort House works with you to personalize.",
  },
];

const albemarleFeatures = [
  {
    heading: "elopment package",
    body: "romantic ceremony for two: your choice of setting (fireplace, veranda, formal gardens), vows, officiant & witnesses, bouquet + boutonniere, cake for two, 2-night stay, and breakfasts. ",
  },
  {
    heading: "Mansion Wedding Weekend Package",
    body: "Full exclusive use for ~20 guests, two nights, full breakfasts, linens, floral centerpieces.",
  },
  {
    heading: "Sunday Afternoon Weddings",
    body: "Up to ~50 guests, short ceremony + set-up, options for reception food & drink.",
  },
];

export default function page() {
  return (
    <main>
      <header>
        <HeroHeader
          backgroundImage="/images/Hero/swing-hero.png"
          title="Our Packages"
        />
      </header>
      <section>
        <SimpleHeader
          title="Special stays. memorable moments."
          content="Make your next getaway extra meaningful with our thoughtfully designed packages. Whether it’s romance, relaxation, adventure, or celebration, there’s something here for every kind of traveler. Below you’ll find featured packages from Albemarle Inn, Beaufort House Inn, and Cedar Crest In"
          buttons={[{ label: "Contact Us", href: "/contact" }]}
        />
      </section>
      <section>
        <InnDetailCard
          title="Cedar Crest Inn"
          imageSrc="/images/Ceader/int-cedar-4.png"
          imageAlt="Close up of the firplace in the king suite at the Cedar Crest Inn"
          intro="Cedar Crest specializes in intimate and romantic getaways perfect if you want something small but special."
          features={cedarFeatures}
          buttonLabel="Explore More"
          buttonHref="/cedar-crest-inn"
        />
        <InnDetailCard
          title="Beaufort House Inn"
          imageSrc="/images/Beaufort/ex-beaufort-3.png"
          imageAlt="Micro shot of pink cherry blossoms as you can see the historic Beaufor House Inn in the blurry background."
          intro="From small, intimate moments to grand gatherings, Albemarle’s packages cater to every style."
          features={beaufortFeatures}
          buttonLabel="Explore More"
          buttonHref="/beaufort-house-inn"
          bgClass="bg-secondary"
          textClass="text-main"
        />
        <InnDetailCard
          title="Albemarle Inn"
          imageSrc="/images/Albemerle/int-albemerle-3.png"
          imageAlt="The Elopment Suite at Albemerle Inn Showing its king size bed, air conditioner, and two chair with a table in the middle that has two flutes of champagne."
          intro="From small, intimate moments to grand gatherings, Albemarle’s packages cater to every style."
          features={albemarleFeatures}
          buttonLabel="Explore More"
          buttonHref="/albemerle-inn"
        />
      </section>
    </main>
  );
}
