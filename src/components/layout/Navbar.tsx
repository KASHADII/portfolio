import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export const Navbar = () => {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="fixed top-0 inset-x-0 z-40 px-6 py-4 flex items-center justify-between pointer-events-none"
    >
      <div className="pointer-events-auto text-xl font-bold tracking-tighter text-gradient">
        A.S
      </div>
      
      <nav className="pointer-events-auto hidden md:flex items-center gap-8 glass px-6 py-3 rounded-full">
        {['About', 'Skills', 'Projects', 'Experience'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-gray-300 hover:text-primary transition-colors font-medium">
            {item}
          </a>
        ))}
      </nav>

      <div className="pointer-events-auto flex items-center gap-4">
        <a href="https://github.com/kashadii" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
          <FaGithub className="w-5 h-5" />
        </a>
        <a href="https://linkedin.com/in/aditya-sharma777" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
          <FaLinkedin className="w-5 h-5" />
        </a>
      </div>
    </motion.header>
  );
};
