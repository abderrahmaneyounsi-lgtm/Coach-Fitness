import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Programs from '@/components/Programs';
import Stats from '@/components/Stats';
import Trainers from '@/components/Trainers';
import Pricing from '@/components/Pricing';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="flex flex-col">
      <Navbar />
      <Hero />
      <Programs />
      <Stats />
      <Trainers />
      <Pricing />
      <Contact />
      <Footer />
    </main>
  );
}
