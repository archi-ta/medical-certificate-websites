
import type { BrandConfig } from "./brandConfig";

const getMedicalCertificate: BrandConfig = {
  name: "GetMedicalCertificate",
  primaryColor: "#2457A6",
 backgroundColor: "#EAF7EF",
  logo: "GetMedicalCertificate",

  applyUrl:
    "https://forms.getmedicalcertificate.com/healthworkstech/form/GetYourMedicalCertificateNow/formperma/Bj5SHi3vWq2NM-1azgtWfnE_NvPXUERoDzL63fw6ug8",

  tagline: "Telemedicine & medical certificates",
  heroTitle: "Get a medical certificate online - same day from €34.99",
  heroDescription:
    "Get started with an online medical certificate application.",

 legalPoints: [
  "The service is intended for non-emergency medical certificate requests.",

  "A licensed doctor independently reviews each application and decides whether to issue a certificate.",

  "Submitting an application does not guarantee that a certificate will be issued.",

  "Acceptance of online medical certificates depends on the employer or institution receiving them.",

  "The platform does not replace emergency medical care.",

  "Payments and refunds are subject to the published Payments & Refunds Policy."
],

 services: [
  {
    title: "Sick Leave Certificate",
    description:
      "Confirms illness and inability to work. Also called a Fit Note or Sick Note.",
    price: "€34.99",
  },
  {
    title: "Fitness Certificate",
    description:
      "Confirms general physical fitness for gyms, work, study and travel.",
    price: "€34.99",
  },
  {
    title: "Sports Fitness Certificate",
    description:
      "Provides medical clearance for sports, training and competitions. Valid for 12 months.",
    price: "€34.99",
  },
  {
    title: "Medical Certificate",
    description:
      "Confirms health status for insurance, visa applications, university and other institutional requirements.",
    price: "€34.99",
  },
],

  steps: [
    {
      title: "Apply Online",
      description: "Complete the online application.",
    },
    {
      title: "Doctor Review",
      description: "Your application is reviewed by a doctor.",
    },
    {
      title: "Receive Certificate",
      description: "Receive your certificate if approved.",
    },
  ],

  faqs: [
    {
      question: "How much does an online medical certificate cost?",
      answer: "The advertised starting price is €34.99.",
    },
    {
      question: "Can my employer reject a certificate issued online?",
      answer:
        "Acceptance may depend on your employer's requirements and applicable rules.",
    },
    {
      question: "How long does it take?",
      answer:
        "Processing time depends on the application and doctor's review.",
    },
  ],
};

export default getMedicalCertificate;
