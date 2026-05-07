import { motion } from "framer-motion";
import { Plane, Globe, Coffee, MonitorSmartphone } from "lucide-react";

export const FutureVision = () => {
  return (
    <section className="relative py-24 px-6 max-w-6xl mx-auto overflow-hidden">
      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Future <span className="text-gradient">Vision</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 max-w-2xl mx-auto"
        >
          Building a location-independent life, one line of code at a time.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Globe, title: "Global Impact", desc: "Software that crosses borders and makes a difference." },
          { icon: Plane, title: "Remote Work", desc: "Location independence. Code from anywhere." },
          { icon: Coffee, title: "Café Coding", desc: "Seoul aesthetics. Coffee fueled architecture." },
          { icon: MonitorSmartphone, title: "Startups", desc: "Building from zero to one. Founder mindset." },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-dark p-8 rounded-2xl border border-white/5 text-center group hover:border-primary/30 transition-colors"
          >
            <item.icon className="w-12 h-12 mx-auto mb-6 text-gray-500 group-hover:text-primary transition-colors" />
            <h4 className="text-xl font-bold text-white mb-3">{item.title}</h4>
            <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
