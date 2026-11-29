
import type { BrandConfig } from "../config/brandConfig";

type LegalSectionProps = {
  brand: BrandConfig;
};

export default function LegalSection({ brand }: LegalSectionProps) {
  const policies =
    brand.name === "DrCertificate"
      ? [
          {
            title: "Privacy Policy",
            url: "https://drcertificate.com/privacy-policy/",
          },
          {
            title: "Terms of Use",
            url: "https://drcertificate.com/terms-of-use/",
          },
          {
            title: "Refund & Cancellation Policy",
            url: "https://drcertificate.com/refund-cancellation-policy/",
          },
        ]
      : [
          {
            title: "Privacy & Data Protection Policy",
            url: "https://getmedicalcertificate.com/privacy-policy/",
          },
          {
            title: "Terms of Service",
            url: "https://getmedicalcertificate.com/terms/",
          },
          {
            title: "Payments & Refunds Policy",
            url: "https://getmedicalcertificate.com/refund-cancellation-policy/",
          },
        ];

  return (
    <section
      id="legal"
      className="bg-gray-50 px-6 py-16"
    >
      <div className="mx-auto max-w-4xl">
        <h2
          className="text-center text-2xl font-bold"
          style={{ color: brand.primaryColor }}
        >
          Legal Information
        </h2>

        <ul className="mt-8 space-y-4 text-left text-sm leading-7 text-gray-700">
          {brand.legalPoints.map((point, index) => (
            <li key={index} className="flex gap-3">
              <span style={{ color: brand.primaryColor }}>•</span>
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap justify-center gap-6">
          {policies.map((policy) => (
            <a
              key={policy.title}
              href={policy.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium underline"
              style={{ color: brand.primaryColor }}
            >
              {policy.title}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
