const contactInns = [
  {
    name: "Cedar Crest Inn",
    addressLine1: "674 Biltmore Avenue",
    addressLine2: "Asheville, NC 28803",
    directionsUrl:
      "https://maps.google.com/?q=674+Biltmore+Ave+Asheville+NC+28803",
  },
  {
    name: "Beaufort House Inn",
    addressLine1: "61 North Liberty Street",
    addressLine2: "Asheville, NC 28801",
    directionsUrl:
      "https://maps.google.com/?q=61+N+Liberty+St+Asheville+NC+28801",
  },
  {
    name: "Albemarle Inn",
    addressLine1: "86 Edgemont Road",
    addressLine2: "Asheville, NC 28801",
    directionsUrl:
      "https://maps.google.com/?q=86+Edgemont+Rd+Asheville+NC+28801",
  },
];

export default function page() {
  return (
    <main className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <section className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)] items-start">
          {/* Left: Map + inn list */}
          <MapAndInnsCard inns={contactInns} />

          {/* Right: Contact form */}
          <ContactForm />
        </section>
      </div>
    </main>
  );
}
