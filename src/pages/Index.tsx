import { useEffect } from "react";
import { img } from "@/assets";
import { useReveal } from "@/hooks/useReveal";
import Hero from "@/components/Hero";
import Steps from "@/components/Steps";
import OfferBanner from "@/components/OfferBanner";
import TopDestinations from "@/components/TopDestinations";
import About from "@/components/About";
import Categories from "@/components/Categories";
import Marquee from "@/components/Marquee";
import Guides from "@/components/Guides";
import Testimonials from "@/components/Testimonials";
import Tours from "@/components/Tours";
import Blog from "@/components/Blog";
import Instagram from "@/components/Instagram";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import BackToTop from "@/components/BackToTop";

const Index = () => {
  // Decorative images used as CSS backgrounds
  useEffect(() => {
    const s = document.documentElement.style;
    s.setProperty("--dd", `url(${img.pattern})`);
    s.setProperty("--map", `url(${img.map})`);
    s.setProperty("--fp", `url(${img.fp})`);
    s.setProperty("--rg", `url(${img.ring})`);
  }, []);
  useReveal();

  return (
    <>
      <Cursor />
      <Hero />
      <Steps />
      <OfferBanner />
      <TopDestinations />
      <About />
      <Categories />
      <Marquee />
      <Guides />
      <Testimonials />
      <Tours />
      <Blog />
      <Instagram />
      <Footer />
      <BackToTop />
    </>
  );
};

export default Index;
