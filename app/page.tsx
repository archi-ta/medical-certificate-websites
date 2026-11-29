"use client";

import Footer from "./components/Footer";
import FAQ from "./components/FAQ";
import HowItWorks from "./components/HowItWorks";
import Services from "./components/Services";
import LegalSection from "./components/LegalSection";
import Hero from "./components/Hero";
import { useState } from "react";
import Header from "./components/Header";
import drCertificate from "./config/drCertificate";
import getMedicalCertificate from "./config/getMedicalCertificate";

export default function Home() {
  const [selectedBrand, setSelectedBrand] = useState("dr");

  const brand =
    selectedBrand === "dr"
      ? drCertificate
      : getMedicalCertificate;

  return (
    <main
      style={{ backgroundColor: brand.backgroundColor }}
      className="min-h-screen"
    >
      <div className="flex justify-center gap-4 p-5">
        <button
          onClick={() => setSelectedBrand("dr")}
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          DrCertificate
        </button>

        <button
          onClick={() => setSelectedBrand("get")}
          className="rounded bg-green-600 px-4 py-2 text-white"
        >
          GetMedicalCertificate
        </button>
      </div>

      <Header brand={brand} />
<Hero brand={brand} />
<Services brand={brand} />
<HowItWorks brand={brand} />
<FAQ brand={brand} />
<LegalSection brand={brand} />
<Footer brand={brand} />
    </main>
  );
}
