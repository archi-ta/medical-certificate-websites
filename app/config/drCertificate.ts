
import type { BrandConfig } from "./brandConfig";

const drCertificate: BrandConfig = {
  name: "DrCertificate",
  primaryColor: "#214CA5",
 backgroundColor: "#EAF2FF",
  logo: "Dr. Certificate",
  applyUrl: "https://forms.drcertificate.com/",
  tagline: "Online medical certificates",
  heroTitle: "Medical certificates, without the unnecessary hassle.",
  heroDescription:
    "Fill in a short online form from your phone or laptop. A certified doctor checks your details. When approved, your certificate is sent to your email.",

  
legalPoints: [
  "The service is available to people aged 16 and above in 10 supported Southeast Asian countries.",

  "Every application is reviewed by an independent certified doctor. Issuing a certificate is at the doctor's discretion.",

  "Certificates cannot be used for submission in India, legal purposes or insurance.",

  "The service is intended for non-emergency situations only. Seek emergency medical care for urgent symptoms.",

  "Acceptance of online medical certificates depends on the employer, school, airline or organization receiving them.",

  "Consultations are conducted through digital chat only. Video and in-person consultations are not provided.",

  "Payment covers the doctor's review and does not guarantee certificate approval. Payments are generally non-refundable, subject to the published refund policy."
],


  services: [
    {
      title: "Sick Leave Certificate",
      description:
        "Documents a period of illness for your workplace, college or school."
    },
    {
      title: "Medical Fitness Certificate",
      description:
        "For jobs, university admission, travel, airlines and other fitness requirements."
    },
    {
      title: "Unfit to Fly Certificate",
      description:
        "For illness, injury or another health concern that means you should not travel by air."
    },
    {
      title: "General Medical Certificate",
      description:
        "For other personal or official needs where a doctor's certificate is requested."
    }
  ],

  steps: [
    {
      title: "Fill in the online application",
      description:
        "Add your details and the reason for your request."
    },
    {
      title: "A certified doctor reviews your request",
      description:
        "The doctor assesses your information and decides whether a certificate is medically appropriate."
    },
    {
      title: "Get your certificate by email",
      description:
      "Approved certificates are sent electronically to your email address."
    }
  ],

  faqs: [

    {
      question: "What is an online doctor certificate?",
      answer:
        "An online doctor certificate is a document from a doctor about your health status. It can record illness or physical fitness. A certified doctor (MBBS, MD or MS) reviews your request and decides whether to issue one. Acceptance depends on the organisation you submit it to, so check first."
    },
    {
      question: "When will I receive my medical certificate?",
      answer:
        "It usually takes about 30 minutes. For fitness cases, doctors review requests from 9 am to 9 pm IST Monday to Saturday, and 10 am to 8 pm IST on Sunday. If approved, your certificate is sent to your email as a PDF."
    },
    {
      question: "Which doctor can issue a medical certificate?",
      answer:
        "A certified doctor (MBBS, MD or MS) issues the certificate. The certificate is not for submission in India."
    }
  ]
};
export default drCertificate;
