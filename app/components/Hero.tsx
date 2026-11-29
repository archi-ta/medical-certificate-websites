
import type { BrandConfig } from "../config/brandConfig";

type HeroProps = {
  brand: BrandConfig;
};

export default function Hero({ brand }: HeroProps) {
  return (
    <section
      id="home"
      className="px-6 py-20 text-center"
      style={{ backgroundColor: brand.backgroundColor }}
    >
      <h1
        className="text-4xl font-bold"
        style={{ color: brand.primaryColor }}
      >
        {brand.heroTitle || brand.name}
      </h1>

      <p className="mt-4 text-lg text-gray-600">
        {brand.heroDescription || brand.tagline}
      </p>

      <a
        href={brand.applyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-block rounded px-6 py-3 font-semibold text-white"
        style={{ backgroundColor: brand.primaryColor }}
      >
        Apply Now
      </a>
    </section>
  );
}
