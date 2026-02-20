import Hero from "../../components/home/Hero";
import ShortenBox from "../../components/home/ShortenBox";
import Statistics from "../../components/home/Statistics";
import Boost from "../../components/home/Boost";
import Footer from "../../components/layout/Footer";

export default function Home({ pricingLinks }) {
  return (
    <>
      <Hero />
      <ShortenBox pricingLinks={pricingLinks} />
      <Statistics />
      <Boost />
      <Footer />
    </>
  );
}
