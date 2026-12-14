import Hero from '../components/home/Hero.jsx';
import Services from '../components/home/Services.jsx';
import About from '../components/home/About.jsx';
import Matches from '../components/home/Matches.jsx';
import CafePreview from '../components/home/CafePreview.jsx';
import CallToAction from '../components/home/CallToAction.jsx';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Matches />
      <CafePreview />
      <CallToAction />
    </>
  );
}
