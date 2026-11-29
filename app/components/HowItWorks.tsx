
import type { BrandConfig } from "../config/brandConfig";

type HowItWorksProps = {
  brand: BrandConfig;
};

export default function HowItWorks({ brand }: HowItWorksProps) {
  return (
    <section id="how-it-works" className="px-6 py-14 text-center">
      <h2
        className="mb-8 text-3xl font-bold"
        style={{ color: brand.primaryColor }}
      >
        How It Works
      </h2>

      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
        {brand.steps?.map((step, index) => (
          <div key={index} className="rounded-xl bg-white p-6 shadow">
            <div
              className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full text-white"
              style={{ backgroundColor: brand.primaryColor }}
            >
              {index + 1}
            </div>

            <h3 className="text-lg font-bold">{step.title}</h3>
            <p className="mt-3 text-gray-600">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
