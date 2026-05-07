import { motion } from "framer-motion";
import { Coffee, MapPin, Laptop, Rocket } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="relative min-h-screen py-24 flex items-center justify-center">
      <div className="max-w-6xl w-full px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left column: Visual/Abstract */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative h-[600px] w-full rounded-3xl overflow-hidden glass-dark border border-white/10 p-8 flex flex-col justify-between"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px]" />
          
          <div className="z-10 text-gray-400 font-mono text-sm tracking-widest uppercase">
            // Developer Log
          </div>
          
          <div className="z-10">
            <h3 className="text-3xl font-bold text-white mb-8">System Identity</h3>
            <ul className="space-y-6">
              <li className="flex items-center gap-5 text-gray-300 hover:text-white transition-colors">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary shadow-[0_0_15px_rgba(0,255,204,0.3)]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-medium text-white">Location</div>
                  <div className="text-sm text-gray-400">Chandigarh University, India</div>
                </div>
              </li>
              <li className="flex items-center gap-5 text-gray-300 hover:text-white transition-colors">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                  <Laptop className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-medium text-white">Focus</div>
                  <div className="text-sm text-gray-400">Big Data & Analytics / Full-Stack</div>
                </div>
              </li>
              <li className="flex items-center gap-5 text-gray-300 hover:text-white transition-colors">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-green-400 shadow-[0_0_15px_rgba(74,222,128,0.3)]">
                  <Rocket className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-medium text-white">Ambition</div>
                  <div className="text-sm text-gray-400">Startups, Remote Work, Global Impact</div>
                </div>
              </li>
              <li className="flex items-center gap-5 text-gray-300 hover:text-white transition-colors">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.3)]">
                  <Coffee className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-medium text-white">Fuel</div>
                  <div className="text-sm text-gray-400">Curiosity & Caffeine</div>
                </div>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Right column: Text content */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Not just writing code. <br />
            <span className="text-gradient">Architecting freedom.</span>
          </h2>
          
          <div className="space-y-6 text-lg text-gray-400 font-light leading-relaxed">
            <p>
              I am a student at Chandigarh University, diving deep into Computer Science Engineering with a specialization in Big Data & Analytics. But outside the classroom, I am a builder.
            </p>
            <p>
              My passion lies in full-stack development, cloud technologies, and scalable systems. I don't just want to build features; I want to build platforms that matter. Products that solve real problems.
            </p>
            <p>
              I operate with a startup mentality. Continuous self-learning, rapid iteration, and a relentless drive to escape the ordinary. My ultimate goal? A location-independent life, working from cafés around the world, building software that has a global footprint.
            </p>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
};
