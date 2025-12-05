"use client";

export default function Footer() {
  return (
    <footer className="w-full bg-main text-secondary">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10 md:px-8">
        {/* Top row: logo + inns */}
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Logo */}
          <div className="flex justify-center md:justify-start">
            <img
              src="/images/logos/ash-historic-logo.png"
              alt="The Asheville Historic Inn Logo"
              className="h-[150px] w-auto md:h-[188px]"
            />
          </div>

          {/* Inns */}
          <div className="grid w-full gap-y-6 gap-x-12 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {/* Cedar Crest Inn */}
            <div>
              <h3 className="font-serif text-lg font-semibold mb-1">
                Cedar Crest Inn
              </h3>
              <p>
                <a
                  href="tel:18283732300"
                  className="hover:underline text-secondary"
                >
                  (828) 373-2300
                </a>
              </p>
              <p className="mt-1 leading-snug">
                674 Biltmore Avenue,
                <br />
                Asheville, North Carolina
              </p>
            </div>

            {/* Beaufort House Inn */}
            <div>
              <h3 className="font-serif text-lg font-semibold mb-1">
                Beaufort House Inn
              </h3>
              <p>
                <a
                  href="tel:18287134100"
                  className="hover:underline text-secondary"
                >
                  (828) 713-4100
                </a>
              </p>
              <p className="mt-1 leading-snug">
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
              <p>
                <a
                  href="tel:18283732300"
                  className="hover:underline text-secondary"
                >
                  (828) 373-2300
                </a>
              </p>
              <p className="mt-1 leading-snug">
                61 North Liberty St,
                <br />
                Asheville, North Carolina
              </p>
            </div>
          </div>
        </div>

        {/* Copyright + divider */}
        <div className="w-full">
          <p className="text-xs md:text-sm">
            &copy; 2025 Asheville Historic Inns. All Rights Reserved.
          </p>
          <div className="mt-4 h-px w-full bg-secondary" />
        </div>

        {/* Bottom row: Managed by / Designed by */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="mb-2 text-sm">Managed by</p>
            <img
              src="/images/logos/HC-White-logo.png"
              alt="Hay Creek Hotels logo"
              className="h-3 w-auto md:h-5"
            />
          </div>

          <div className="md:text-right">
            <p className="mb-2 text-sm">Designed by</p>
            <img
              src="/images/logos/10and5-White-logo.png"
              alt="Ten and Five Creative Design logo"
              className="h-10 w-auto md:h-12"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
