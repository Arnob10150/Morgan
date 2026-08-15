"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteNavigation } from "../content";

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <nav className="navbar navbar-expand-xl fixed-top" id="mainNav">
      <div className="container-fluid px-lg-5">
        <a className="navbar-brand" href="/" data-sound="tap" aria-label="Morgan Design BD home">
          <Image
            src="/images/live/logo-white.png"
            alt="Morgan Design BD"
            width={355}
            height={77}
            className="navbar-logo"
            priority
          />
        </a>
        <button
          className="navbar-toggler border-0 shadow-none text-white"
          type="button"
          aria-controls="navbarResponsive"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <i className="bi bi-list fs-1" />
        </button>
        <div className="collapse navbar-collapse" id="navbarResponsive">
          <ul className="navbar-nav ms-auto py-4 py-xl-0">
            {siteNavigation.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li className="nav-item" key={item.href}>
                  <a className={`nav-link${active ? " active" : ""}`} href={item.href} data-sound="tap">
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a href="/contact-us" className="btn btn-accent-solid nav-quote-btn ms-xl-3" data-sound="tap">
            Get Quote <i className="bi bi-arrow-up-right ms-1" aria-hidden="true" />
          </a>
        </div>
      </div>
    </nav>
  );
}
