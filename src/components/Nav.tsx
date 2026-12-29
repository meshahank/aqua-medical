"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { house } from "@/lib/content";

const links = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms" },
  { href: "/dining", label: "Dining" },
  { href: "/spa", label: "Spa" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-nav">
      <div className="nav-inner">
        <Link href="/" className="brand" aria-label="Stillwater House — home">
          <span className="brand-name">Stillwater House</span>
          <span className="brand-sub">{house.established}</span>
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          {links
            .filter((l) => l.href !== "/")
            .map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="nav-link"
                data-active={pathname.startsWith(l.href)}
              >
                {l.label}
              </Link>
            ))}
          <Link href="/contact" className="nav-cta">
            Inquire
          </Link>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      {open ? (
        <div id="mobile-menu" className="mobile-menu">
          <nav aria-label="Mobile">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="mobile-link">
                {l.label}
              </Link>
            ))}
            <Link href="/contact" className="mobile-link mobile-cta">
              Inquire about a stay
            </Link>
          </nav>
          <div className="mobile-foot">
            <p>{house.address.join(" · ")}</p>
            <p>{house.phone}</p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
