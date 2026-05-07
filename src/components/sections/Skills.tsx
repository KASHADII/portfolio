import { motion } from "framer-motion";

const skills = [
  { name: "React.js", color: "text-[#61DAFB]", bg: "bg-[#61DAFB]/5", border: "border-[#61DAFB]/20", hoverBg: "hover:bg-[#61DAFB]/20" },
  { name: "Node.js", color: "text-[#339933]", bg: "bg-[#339933]/5", border: "border-[#339933]/20", hoverBg: "hover:bg-[#339933]/20" },
  { name: "Express.js", color: "text-white", bg: "bg-white/5", border: "border-white/20", hoverBg: "hover:bg-white/20" },
  { name: "MongoDB", color: "text-[#47A248]", bg: "bg-[#47A248]/5", border: "border-[#47A248]/20", hoverBg: "hover:bg-[#47A248]/20" },
  { name: "JavaScript", color: "text-[#F7DF1E]", bg: "bg-[#F7DF1E]/5", border: "border-[#F7DF1E]/20", hoverBg: "hover:bg-[#F7DF1E]/20" },
  { name: "Python", color: "text-[#3776AB]", bg: "bg-[#3776AB]/5", border: "border-[#3776AB]/20", hoverBg: "hover:bg-[#3776AB]/20" },
  { name: "Git/GitHub", color: "text-[#F05032]", bg: "bg-[#F05032]/5", border: "border-[#F05032]/20", hoverBg: "hover:bg-[#F05032]/20" },
  { name: "HTML/CSS", color: "text-[#E34F26]", bg: "bg-[#E34F26]/5", border: "border-[#E34F26]/20", hoverBg: "hover:bg-[#E34F26]/20" },
  { name: "REST APIs", color: "text-[#FF6C37]", bg: "bg-[#FF6C37]/5", border: "border-[#FF6C37]/20", hoverBg: "hover:bg-[#FF6C37]/20" },
  { name: "Authentication", color: "text-purple-400", bg: "bg-purple-400/5", border: "border-purple-400/20", hoverBg: "hover:bg-purple-400/20" },
  { name: "Responsive UI", color: "text-pink-400", bg: "bg-pink-400/5", border: "border-pink-400/20", hoverBg: "hover:bg-pink-400/20" },
];

export const Skills = () => {
  return (
    <section id="skills" className="relative min-h-screen py-24 flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />
      
      <div className="max-w-6xl w-full px-6 z-10 text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Skill <span className="text-gradient">Galaxy</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 max-w-2xl mx-auto"
        >
          The technical foundation powering my digital universe.
        </motion.p>
      </div>

      <div className="max-w-5xl w-full px-6 z-10">
        <div className="flex flex-wrap justify-center gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className={`px-6 py-4 rounded-full border backdrop-blur-md cursor-pointer transition-all duration-300 ${skill.bg} ${skill.border} ${skill.hoverBg} shadow-lg`}
            >
              <span className={`font-medium ${skill.color}`}>
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
