import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Skills } from '../components/sections/Skills';
import { Projects } from '../components/sections/Projects';
import { Experience } from '../components/sections/Experience';
import { FutureVision } from '../components/sections/FutureVision';
import { Contact } from '../components/sections/Contact';

export const Home = () => {
  return (
    <main className="w-full overflow-hidden">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <FutureVision />
      <Contact />
      
      {/* Footer minimal */}
      <footer className="text-center py-8 text-sm text-gray-600 font-mono">
        SYSTEM.OUT.PRINTLN("© {new Date().getFullYear()} ADITYA SHARMA. ALL SYSTEMS NOMINAL.");
      </footer>
    </main>
  );
};
