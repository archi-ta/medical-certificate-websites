import type { BrandConfig } from "../config/brandConfig";

type ServicesProps = {
  brand: BrandConfig;
};

export default function Services({ brand }: ServicesProps) {
  return (
    <section id="services" className="px-6 py-12">
      <h2
        className="mb-8 text-center text-3xl font-bold"
        style={{ color: brand.primaryColor }}
      >
        Our Services
      </h2>

      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
        {brand.services?.map((service, index) => (
          <div key={index} className="rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="text-xl font-semibold">{service.title}</h3>
            <p className="mt-3 text-gray-600">{service.description}</p>

            {service.price && (
              <p className="mt-3 font-bold" style={{ color: brand.primaryColor }}>
                {service.price}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}