import type { BrandConfig } from "../config/brandConfig";

type FAQProps = {
  brand: BrandConfig;
};

export default function FAQ({ brand }: FAQProps) {
  return (
    <section id="faqs" className="px-6 py-12">
      <h2
        className="mb-8 text-center text-3xl font-bold"
        style={{ color: brand.primaryColor }}
      >
        Frequently Asked Questions
      </h2>

      <div className="mx-auto max-w-3xl space-y-4">
        {brand.faqs?.map((faq, index) => (
          <details key={index} className="rounded-lg border bg-white p-5">
            <summary className="cursor-pointer font-semibold">
              {faq.question}
            </summary>
            <p className="mt-3 text-gray-600">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}