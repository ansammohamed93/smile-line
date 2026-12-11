import Hero from "../sections/Hero.jsx";
import Ticker from "../sections/Ticker.jsx";
import TreatmentsRail from "../sections/TreatmentsRail.jsx";
import SmileMap from "../sections/SmileMap.jsx";
import ClinicStrip from "../sections/ClinicStrip.jsx";
import Steps from "../sections/Steps.jsx";
import Feature from "../sections/Feature.jsx";
import Reviews from "../sections/Reviews.jsx";
import Faq from "../sections/Faq.jsx";
import Hours from "../sections/Hours.jsx";
import Cta from "../sections/Cta.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <TreatmentsRail />
      <SmileMap />
      <ClinicStrip />
      <Steps />
      <Feature />
      <Reviews />
      <Faq />
      <Hours />
      <Cta />
    </>
  );
}
