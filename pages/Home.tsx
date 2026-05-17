import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustSection } from "@/components/TrustSection";
import { ServicesGrid } from "@/components/ServicesGrid";
import { ReferencesGrid } from "@/components/ReferencesGrid";
import { Testimonials } from "@/components/Testimonials";
import { AboutTeaser } from "@/components/AboutTeaser";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";
import { MobileCta } from "@/components/MobileCta";
import { SEO } from "@/components/SEO";

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    "name": "Andreas Goldberg Dachdeckerei",
    "image": "https://goldberg-dach.de/logo.png",
    "url": "https://goldberg-dach.de",
    "telephone": "+494012345678",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Handwerkerstraße 42",
      "addressLocality": "Hamburg",
      "postalCode": "22769",
      "addressCountry": "DE"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 53.551086,
      "longitude": 9.993682
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "08:00",
      "closes": "16:00"
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <SEO 
        title="Andreas Goldberg Dachdeckerei Hamburg | Ihr Dachdecker in Hamburg"
        description="Ihr bodenständiger Meisterbetrieb für Dachdeckerarbeiten, Dachsanierung und Reparaturen in Hamburg. Zuverlässig, ehrlich und mit über 20 Jahren Erfahrung."
        schema={schema}
      />
      <Header />
      <main className="flex-grow">
        <Hero />
        <TrustSection />
        <ServicesGrid />
        <ReferencesGrid />
        <Testimonials />
        <AboutTeaser />
        <CtaSection />
      </main>
      <Footer />
      <MobileCta />
    </div>
  );
}
