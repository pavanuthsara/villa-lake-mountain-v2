import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import IntroSection from "../components/IntroSection";
import VillaSection from "../components/VillaSection";
import ServicesSection from "../components/ServicesSection";
import LocationSection from "../components/LocationSection";
import ReviewsSection from "../components/ReviewsSection";
import Footer from "../components/Footer";
import { useDocumentTitle } from "../lib/useDocumentTitle";

function HomePage() {
  useDocumentTitle();

  return (
    <>
      <Navbar overlay />
      <main id="main" className="page-enter">
        <Hero />
        <IntroSection />
        <VillaSection />
        <ServicesSection />
        <LocationSection />
        <ReviewsSection />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
