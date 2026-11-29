
import type { BrandConfig } from "../config/brandConfig";

type FooterProps = {
  brand: BrandConfig;
};

export default function Footer({ brand }: FooterProps) {
  return (
    <footer
      className="px-6 py-10 text-center"
      style={{
        backgroundColor: brand.primaryColor,
        color: "white",
      }}
    >
      <h2 className="text-xl font-bold">{brand.logo}</h2>

      <p className="mt-3 text-sm">
        {brand.tagline}
      </p>

      <div className="mt-5 flex justify-center gap-6 text-sm">
        <a href="#home">Home</a>
        <a href="#services">Services</a>
        <a href="#faqs">FAQs</a>
        <a href="#legal">Legal Information</a>
      </div>

      <p className="mt-8 text-xs opacity-80">
        © {new Date().getFullYear()} {brand.name}. All rights reserved.
      </p>
    </footer>
  );
}
