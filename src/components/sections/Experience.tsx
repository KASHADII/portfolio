import { motion } from "framer-motion";
import { Briefcase, Users, Trophy, Award } from "lucide-react";

export const Experience = () => {
  return (
    <section id="experience" className="relative min-h-screen py-24 px-6 max-w-5xl mx-auto">
      {/* Journey Timeline */}
      <div className="mb-32">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
        >
          Journey <span className="text-gradient">Timeline</span>
        </motion.h2>

        <div className="relative border-l border-white/10 ml-6 md:ml-0 md:left-1/2 md:-translate-x-px space-y-16">
          
          {/* Experience Item */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 md:pl-0 md:w-1/2 md:-ml-[17px] md:pr-12 md:text-right"
          >
            <div className="absolute top-0 left-[-8px] md:left-auto md:right-[-8px] w-4 h-4 rounded-full bg-primary ring-4 ring-background" />
            <div className="glass-dark p-6 rounded-2xl border border-white/10 hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-3 mb-2 md:justify-end text-primary">
                <Briefcase className="w-5 h-5" />
                <span className="font-mono text-sm">Experience</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">React Intern</h3>
              <div className="text-gray-400 font-medium mb-4">Outline Systems India</div>
              <ul className="text-gray-400 text-sm space-y-2 md:list-inside md:text-right">
                <li>Worked on responsive UI components</li>
                <li>API integration and data handling</li>
                <li>Performance optimization</li>
                <li>Cross-functional team collaboration</li>
              </ul>
            </div>
          </motion.div>

          {/* Leadership Item */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 md:pl-0 md:w-1/2 md:ml-auto md:pl-12"
          >
            <div className="absolute top-0 left-[-8px] w-4 h-4 rounded-full bg-blue-500 ring-4 ring-background" />
            <div className="glass-dark p-6 rounded-2xl border border-white/10 hover:border-blue-500/30 transition-colors">
              <div className="flex items-center gap-3 mb-2 text-blue-400">
                <Users className="w-5 h-5" />
                <span className="font-mono text-sm">Leadership</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Content Lead</h3>
              <div className="text-gray-400 font-medium mb-4">Alexa Developers Community</div>
              <ul className="text-gray-400 text-sm space-y-2">
                <li>• Community leadership & management</li>
                <li>• Event organization & coordination</li>
                <li>• LinkedIn growth strategy</li>
                <li>• Driving tech community impact</li>
              </ul>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Achievements */}
      <div>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-12 text-center"
        >
          Milestones & <span className="text-gradient">Trophies</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="glass-dark p-6 rounded-2xl border border-yellow-500/20 text-center relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
            <Trophy className="w-12 h-12 text-yellow-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="text-lg font-bold text-white">Star Performer</h4>
            <p className="text-sm text-gray-400 mt-2">Awarded Star Performer of the Year</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="glass-dark p-6 rounded-2xl border border-primary/20 text-center relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
            <Award className="w-12 h-12 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="text-lg font-bold text-white">Tekathon Winner</h4>
            <p className="text-sm text-gray-400 mt-2">First place in Tekathon competition</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="glass-dark p-6 rounded-2xl border border-purple-500/20 text-center relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
            <Trophy className="w-12 h-12 text-purple-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="text-lg font-bold text-white">Hackathon Finalist</h4>
            <p className="text-sm text-gray-400 mt-2">5+ times Finalist in major hackathons</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
