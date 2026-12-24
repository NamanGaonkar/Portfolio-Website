import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import BentoOverview from '@/components/BentoOverview';
import Projects from '@/components/Projects';
import ExperienceEducation from '@/components/ExperienceEducation';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-bg text-fg">
      <Navbar />
      <div id="home">
        <Hero />
      </div>
      <Projects />
      <BentoOverview />
      <ExperienceEducation />
      <Contact />
      <Footer />
    </main>
  );
}
