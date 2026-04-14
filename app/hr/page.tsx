import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import ParallaxDivider from "@/components/ParallaxDivider";
import Menu from "@/components/Menu";
import Testimonials from "@/components/Testimonials";
import FeaturedOn from "@/components/FeaturedOn";
import FindUs from "@/components/FindUs";
import Footer from "@/components/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Burger Bar JOJO",
  servesCuisine: "Burgeri, Brza Hrana",
  priceRange: "€",
  telephone: "+38520425632",
  url: "https://burgerbarjojo.hr/hr",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ul. U Pilama 1",
    addressLocality: "Dubrovnik",
    postalCode: "20000",
    addressCountry: "HR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 42.6424,
    longitude: 18.1044,
  },
  openingHoursSpecification: {
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "08:00",
    closes: "22:00",
  },
};

export default function HomeHR() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar lang="hr" />
      <main>
        <Hero lang="hr" />
        <Marquee lang="hr" />
        <FeaturedOn />
        <About lang="hr" />
        <ParallaxDivider lang="hr" />
        <Menu lang="hr" />
        <Testimonials lang="hr" />
        <FindUs lang="hr" />
      </main>
      <Footer />
    </>
  );
}
