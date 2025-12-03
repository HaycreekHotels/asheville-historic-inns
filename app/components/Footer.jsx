"use client";

export default function Footer() {
  return (
    <footer className="bg-main text-secondary">
      <div className="max-w-5xl mx-auto flex justify-evenly gap-10 py-8">
        {/* Logo */}
        <img
          src="/images/logos/ash-historic-logo.png"
          alt="The Asheville Historic Inn Logo"
          className="h-[144px] w-auto flex-shrink-0"
        />

        {/* Inns */}
        <div className="grid grid-cols-[repeat(3,1fr)] grid-rows-[1fr] gap-x-[40px]">
          {/* Cedar Crest Inn */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-1">
              Cedar Crest Inn
            </h3>
            <p className="text-sm">
              <a
                href="tel:18283732300"
                className="hover:underline no-underline text-secondary"
              >
                (828) 373-2300
              </a>
            </p>
            <p className="text-sm mt-1 leading-snug">
              674 Biltmore Avenue,
              <br />
              Asheville, North Carolina
            </p>
          </div>

          {/* Beaufort House Inn */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-1 ">
              Beaufort House Inn
            </h3>
            <p className="text-sm">
              <a
                href="tel:18287134100"
                className="hover:underline no-underline text-secondary  "
              >
                (828) 713-4100
              </a>
            </p>
            <p className="text-sm mt-1 leading-snug">
              61 North Liberty St,
              <br />
              Asheville, North Carolina
            </p>
          </div>

          {/* Albemarle Inn */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-1">
              Albemarle Inn
            </h3>
            <p className="text-sm">
              <a
                href="tel:18283732300"
                className="hover:underline no-underline text-secondary font-heit"
              >
                (828) 373-2300
              </a>
            </p>
            <p className="text-sm mt-1 leading-snug">
              61 North Liberty St,
              <br />
              Asheville, North Carolina
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
