import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Membership from "./components/Membership";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import CTABanner from "./components/CTABanner";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Membership />
      <Gallery />
      <Reviews />
      <CTABanner />
      <Footer />
    </main>
  );
}
