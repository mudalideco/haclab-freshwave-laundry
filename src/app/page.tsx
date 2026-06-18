import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Services } from '@/components/sections/Services';
import { Pricing } from '@/components/sections/Pricing';
import { Process } from '@/components/sections/Process';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Coverage } from '@/components/sections/Coverage';
import { SpecialOffers } from '@/components/sections/SpecialOffers';
import { Testimonials } from '@/components/sections/Testimonials';
import { FAQ } from '@/components/sections/FAQ';
import { Blog } from '@/components/sections/Blog';
import { Contact } from '@/components/sections/Contact';
import { BusinessHours } from '@/components/sections/BusinessHours';
import { Location } from '@/components/sections/Location';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Pricing />
        <Process />
        <WhyChooseUs />
        <Coverage />
        <SpecialOffers />
        <Testimonials />
        <FAQ />
        <Blog />
        <Contact />
        <BusinessHours />
        <Location />
      </main>
      <Footer />
    </>
  );
}