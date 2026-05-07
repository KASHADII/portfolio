import { motion } from "framer-motion";
import { Mail, FileText, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export const Contact = () => {
  return (
    <section id="contact" className="relative py-24 px-6 max-w-4xl mx-auto">
      <div className="glass-dark p-8 md:p-12 rounded-3xl border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="text-center mb-12 relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Initialize <span className="text-gradient">Contact</span>
          </motion.h2>
          <p className="text-gray-400">Ready to build something extraordinary?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-white mb-6">Network Links</h3>
            <a href="https://github.com/kashadii" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:border-primary/50 group-hover:text-primary transition-colors">
                <FaGithub className="w-5 h-5" />
              </div>
              <div>
                <div className="font-medium text-white group-hover:text-primary transition-colors">GitHub</div>
                <div className="text-sm">github.com/kashadii</div>
              </div>
            </a>
            <a href="https://linkedin.com/in/aditya-sharma777" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:border-blue-500/50 group-hover:text-blue-500 transition-colors">
                <FaLinkedin className="w-5 h-5" />
              </div>
              <div>
                <div className="font-medium text-white group-hover:text-blue-500 transition-colors">LinkedIn</div>
                <div className="text-sm">in/aditya-sharma777</div>
              </div>
            </a>
            <a href="mailto:hello@example.com" className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:border-green-500/50 group-hover:text-green-500 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="font-medium text-white group-hover:text-green-500 transition-colors">Email</div>
                <div className="text-sm">Initiate Mail Sequence</div>
              </div>
            </a>
            
            <button className="w-full py-4 mt-8 glass border border-white/10 rounded-xl flex items-center justify-center gap-2 text-white hover:bg-white/10 hover:border-primary/50 transition-all duration-300">
              <FileText className="w-5 h-5" /> Download Resume
            </button>
          </div>

          <form className="space-y-4">
            <div>
              <input type="text" placeholder="Identity (Name)" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-primary/50 transition-colors" />
            </div>
            <div>
              <input type="email" placeholder="Return Address (Email)" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-primary/50 transition-colors" />
            </div>
            <div>
              <textarea placeholder="Transmission Payload (Message)" rows={4} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-primary/50 transition-colors resize-none" />
            </div>
            <button type="button" className="w-full py-4 bg-primary text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-primary/90 hover:scale-[1.02] transition-all duration-300 shadow-[0_0_20px_rgba(0,255,204,0.3)]">
              <Send className="w-5 h-5" /> Send Transmission
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
