
"use client";

import { useState } from "react";
import type { BrandConfig } from "../config/brandConfig";

type HeaderProps = {
  brand: BrandConfig;
};

export default function Header({ brand }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "How it works", href: "#how-it-works" },
    { label: "FAQs", href: "#faqs" },
    { label: "Legal", href: "#legal" },
  ];

  return (
    <header
      className="relative flex items-center justify-between px-6 py-5 shadow-sm md:px-10"
      style={{ backgroundColor: brand.backgroundColor }}
    >
      <a
        href="#home"
        className="text-xl font-bold"
        style={{ color: brand.primaryColor }}
      >
        {brand.logo}
      </a>

      {/* Desktop navigation */}
      <nav className="hidden items-center gap-6 md:flex">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm font-medium hover:opacity-70"
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Mobile menu button */}
      <button
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        className="rounded border px-3 py-2 text-sm font-medium md:hidden"
        style={{
          color: brand.primaryColor,
          borderColor: brand.primaryColor,
        }}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? "Close ✕" : "Menu ☰"}
      </button>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav className="absolute left-0 top-full z-50 flex w-full flex-col gap-4 border-t bg-white p-6 shadow-md md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-medium"
              style={{ color: brand.primaryColor }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
