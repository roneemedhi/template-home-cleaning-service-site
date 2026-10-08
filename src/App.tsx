import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Coverage from '@/components/Coverage';
import HowItWorks from '@/components/HowItWorks';
import WhyChooseUs from '@/components/WhyChooseUs';
import Reviews from '@/components/Reviews';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Coverage />
        <HowItWorks />
        <WhyChooseUs />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
