import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "HelpHive",
    description: "A volunteer management platform connecting NGOs with volunteers and students. Features role-based authentication, task posting, and impact tracking.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    gradient: "from-blue-500/20 to-purple-500/20",
    link: "#",
    github: "#"
  },
  {
    title: "Jewelry E-Commerce Platform",
    description: "A modern e-commerce platform with secure authentication, product management, and responsive design.",
    tech: ["React", "Node.js", "MongoDB", "Tailwind CSS", "REST APIs"],
    gradient: "from-yellow-500/20 to-orange-500/20",
    link: "#",
    github: "#"
  },
  {
    title: "Life_OS",
    description: "A personal productivity operating system for life management. Futuristic and premium design tailored for ambitious builders.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    gradient: "from-primary/20 to-blue-500/20",
    link: "#",
    github: "#"
  },
  {
    title: "Cal Clone",
    description: "A visually polished calendar application clone with modern UI interactions and productivity-focused design.",
    tech: ["Next.js", "Tailwind CSS", "Prisma", "PostgreSQL"],
    gradient: "from-zinc-500/20 to-gray-500/20",
    link: "#",
    github: "#"
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="relative min-h-screen py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-20">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Selected <span className="text-gradient">Projects</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 max-w-2xl"
        >
          Architecting scalable platforms and premium digital experiences.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative rounded-2xl overflow-hidden glass-dark border border-white/10"
          >
            {/* Visual Header */}
            <div className={`h-48 w-full bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden relative`}>
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="w-3/4 h-3/4 bg-background/80 rounded-t-xl border border-white/10 border-b-0 shadow-2xl flex items-center justify-center font-mono text-gray-500 transition-transform duration-500"
              >
                [Mockup Preview]
              </motion.div>
            </div>

            {/* Content */}
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map(tech => (
                  <span key={tech} className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-gray-300">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <a href={project.github} className="flex items-center gap-2 text-sm font-medium text-white hover:text-primary transition-colors">
                  <FaGithub className="w-4 h-4" /> Code
                </a>
                <a href={project.link} className="flex items-center gap-2 text-sm font-medium text-white hover:text-primary transition-colors">
                  <ExternalLink className="w-4 h-4" /> Live Demo
                </a>
              </div>
            </div>
            
            {/* Hover Glow */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/20 rounded-2xl transition-colors pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};
