import { CtaOne } from './sections/CtaOne';
//import { Counter } from './sections/Counter';
import { FeaturesUI } from "./sections/Features";
import { Footer } from './sections/Footer';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { Packages } from './sections/Packages';
import { Services } from './sections/Services';
import { About } from './sections/About';

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Services />
      <CtaOne />
      {/* <Counter /> */}
      <Packages />
      <FeaturesUI />
      <Footer />
    </>
  );
}