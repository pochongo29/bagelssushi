import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Concept from "@/components/Concept";
import Stats from "@/components/Stats";
import MenuHighlights from "@/components/MenuHighlights";
import FullMenu from "@/components/FullMenu";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import LocationHours from "@/components/LocationHours";
import Reservations from "@/components/Reservations";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Concept />
        <Stats />
        <MenuHighlights />
        <FullMenu />
        <Gallery />
        <Testimonials />
        <LocationHours />
        <Reservations />
      </main>
      <Footer />
    </>
  );
}
