"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const baseStyle = "text-secondary no-underline";
const activeClass = "underline";
const inactiveClass = "hover:bg-secondary hover:text-main ";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-main flex flex-row items-center justify-around">
      {/* Logo / Brand */}
      <Link href="/" className="inline-flex items-center">
        <img
          src="/images/logos/ash-historic-logo.png"
          alt="The Asheville Historic Inn Logo"
          className="h-[144px] w-auto"
        />
      </Link>

      {/* Nav links */}
      <div className="flex text-[24px] gap-[30px]">
        <Link
          href="/cedar-crest-inn"
          className={`${baseStyle} ${
            pathname === "/cedar-crest-inn" ? activeClass : inactiveClass
          }`}
        >
          Cedar Crest Inn
        </Link>
        <Link
          href="/beaufort-house-inn"
          className={`${baseStyle} ${
            pathname === "/beaufort-house-inn" ? activeClass : inactiveClass
          }`}
        >
          Beaufort House Inn
        </Link>
        <Link
          href="/albemarle-inn"
          className={`${baseStyle} ${
            pathname === "/albemarle-inn" ? activeClass : inactiveClass
          }`}
        >
          Albemarle Inn
        </Link>
        <Link
          href="/events"
          className={`${baseStyle} ${
            pathname === "/events" ? activeClass : inactiveClass
          }`}
        >
          Events
        </Link>
        <Link
          href="/packages"
          className={`${baseStyle} ${
            pathname === "/packages" ? activeClass : inactiveClass
          }`}
        >
          Packages
        </Link>
        <Link
          href="/contact"
          className={`${baseStyle} ${
            pathname === "/contact" ? activeClass : inactiveClass
          }`}
        >
          Contact
        </Link>
        <Link
          href="/gallery"
          className={`${baseStyle} ${
            pathname === "/gallery" ? activeClass : inactiveClass
          }`}
        >
          Gallery
        </Link>
      </div>
    </nav>
  );
}
