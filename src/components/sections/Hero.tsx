import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Terminal, Code, Globe } from "lucide-react";

export const Hero = () => {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const bootSequence = [
    "> INITIATING SYSTEM BOOT...",
    "> LOADING KERNEL MODULES... OK",
    "> CONNECTING TO GLOBAL NETWORK... SECURE",
    "> ESTABLISHING NEURAL LINK... 100%",
    "> WELCOME, ADITYA SHARMA."
  ];

  const [bootText, setBootText] = useState<string[]>([]);

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < bootSequence.length) {
        setBootText((prev) => [...prev, bootSequence[currentIndex]]);
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen w-full flex flex-col items-center justify-center pt-20 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] opacity-50 pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[100px] opacity-30 pointer-events-none" />

      {/* Floating Status Indicators */}
      <motion.div 
        animate={{ y: [0, -10, 0] }} 
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-32 left-10 md:left-32 glass-dark px-4 py-2 rounded-full flex items-center gap-2 text-xs text-primary font-mono border-primary/20 z-10 hidden sm:flex"
      >
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        SYSTEM ACTIVE
      </motion.div>
      
      <motion.div 
        animate={{ y: [0, 15, 0] }} 
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-32 right-10 md:right-32 glass-dark px-4 py-2 rounded-full flex items-center gap-2 text-xs text-blue-400 font-mono border-blue-400/20 z-10 hidden sm:flex"
      >
        <Globe className="w-4 h-4" />
        GLOBAL LINK
      </motion.div>

      {/* Terminal Boot Sequence */}
      <div className="w-full max-w-3xl px-6 mb-8 z-10">
        <div className="glass-dark border border-white/10 rounded-lg p-4 font-mono text-sm text-gray-400 min-h-[160px]">
          <div className="flex gap-2 mb-2 border-b border-white/10 pb-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          {bootText.map((text, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={i === bootSequence.length - 1 ? "text-primary mt-2" : ""}
            >
              {text}
            </motion.div>
          ))}
          {bootText.length === bootSequence.length && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: [0, 1, 0] }} 
              transition={{ repeat: Infinity, duration: 1 }}
              className="inline-block w-2 h-4 bg-primary ml-1 align-middle"
            />
          )}
        </div>
      </div>

      {/* Main Hero Content */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: bootText.length === bootSequence.length ? 1 : 0, y: bootText.length === bootSequence.length ? 0 : 30 }}
        transition={{ duration: 0.8 }}
        className="z-10 text-center px-6 max-w-4xl flex flex-col items-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          Building systems for <br className="hidden md:block" />
          <span className="text-gradient">people, freedom, and the future.</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl font-light">
          Full Stack Developer. Big Data & Analytics Student. <br className="hidden md:block" />
          Builder of impactful platforms. Escaping the ordinary.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a href="#projects" className="px-8 py-4 bg-white text-black rounded-full font-medium hover:scale-105 transition-transform flex items-center gap-2">
            <Code className="w-5 h-5" /> View Projects
          </a>
          <a href="#contact" className="px-8 py-4 glass text-white rounded-full font-medium hover:bg-white/10 transition-colors flex items-center gap-2 border border-white/20">
            <Terminal className="w-5 h-5" /> Initialize Contact
          </a>
        </div>
      </motion.div>

      {/* Real-time Clock */}
      <div className="absolute bottom-8 left-8 text-gray-500 font-mono text-sm tracking-widest hidden md:block">
        SYS.TIME: {time.toLocaleTimeString()}
      </div>
    </section>
  );
};
