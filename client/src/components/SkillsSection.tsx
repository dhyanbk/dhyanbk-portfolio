import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";

const skills = [
  { name: "Python", percentage: 90, icon: "fab fa-python", color: "text-blue-400" },
  { name: "JavaScript", percentage: 85, icon: "fab fa-js-square", color: "text-yellow-400" },
  { name: "React.js", percentage: 88, icon: "fab fa-react", color: "text-cyan-400" },
  { name: "Java", percentage: 80, icon: "fab fa-java", color: "text-orange-400" },
  { name: "C++", percentage: 85, icon: "fas fa-code", color: "text-purple-400" },
];

const tools = [
  { name: "VLSI Design", icon: "fas fa-microchip", color: "text-accent" },
  { name: "Cadence Virtuoso", icon: "fas fa-cogs", color: "text-orange-500" },
  { name: "Blender", icon: "fas fa-cube", color: "text-green-400" },
  { name: "MongoDB", icon: "fas fa-database", color: "text-blue-400" },
  { name: "OpenCV", icon: "fas fa-eye", color: "text-cyan-400" },
  { name: "Unity", icon: "fab fa-unity", color: "text-purple-400" },
];

export default function SkillsSection() {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [animatedSkills, setAnimatedSkills] = useState<boolean[]>(new Array(skills.length).fill(false));

  useEffect(() => {
    if (inView) {
      setTimeout(() => {
        setAnimatedSkills(new Array(skills.length).fill(true));
      }, 500);
    }
  }, [inView]);

  return (
    <section id="skills" className="py-20 bg-card" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
          data-aos="fade-up"
          data-testid="skills-header"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit spanning AI & ML, web development, and various technologies that I use to create innovative solutions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
            data-aos="fade-right"
            data-testid="technical-skills"
          >
            <h3 className="text-2xl font-semibold mb-6 text-accent">Core Programming Languages</h3>

            {skills.map((skill, index) => (
              <div key={skill.name} className="skill-item" data-testid={`skill-${skill.name.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase()}`}>
                <div className="flex justify-between items-center mb-3">
                  <span className="font-medium flex items-center">
                    <i className={`${skill.icon} ${skill.color} mr-3 text-xl`}></i>
                    {skill.name}
                  </span>
                  <span className="text-accent font-bold">{skill.percentage}%</span>
                </div>
                <div className="skill-bar">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: animatedSkills[index] ? `${skill.percentage}%` : 0 }}
                    transition={{ duration: 1.5, delay: index * 0.2 }}
                    className="skill-progress"
                  />
                </div>
              </div>
            ))}
          </motion.div>

          {/* Tools & Technologies */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
            data-aos="fade-left"
            data-testid="tools-technologies"
          >
            <h3 className="text-2xl font-semibold mb-6 text-secondary">Frameworks & Technologies</h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  whileHover={{ scale: 1.05 }}
                  className="glass-effect p-3 sm:p-4 rounded-lg text-center hover:scale-105 transition-all duration-300 group"
                  data-testid={`tool-${tool.name.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase()}`}
                >
                  <i className={`${tool.icon} text-2xl sm:text-3xl ${tool.color} mb-2 sm:mb-3 group-hover:scale-110 transition-transform`}></i>
                  <div className="text-xs sm:text-sm font-medium">{tool.name}</div>
                </motion.div>
              ))}
            </div>

            {/* Workflow */}
            <div className="mt-12">
              <h4 className="text-xl font-semibold mb-6 text-secondary">Development Workflow</h4>
              <div className="space-y-4">
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-4 glass-effect p-4 rounded-lg"
                  data-testid="workflow-step-1"
                >
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-sm font-bold">1</div>
                  <div>
                    <div className="font-medium">Research & Analysis</div>
                    <div className="text-sm text-muted-foreground">Problem analysis, data collection, and solution design</div>
                  </div>
                </motion.div>
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-4 glass-effect p-4 rounded-lg"
                  data-testid="workflow-step-2"
                >
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center text-sm font-bold">2</div>
                  <div>
                    <div className="font-medium">Development & Implementation</div>
                    <div className="text-sm text-muted-foreground">AI/ML models, web applications, and system integration</div>
                  </div>
                </motion.div>
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-4 glass-effect p-4 rounded-lg"
                  data-testid="workflow-step-3"
                >
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-sm font-bold">3</div>
                  <div>
                    <div className="font-medium">Testing & Optimization</div>
                    <div className="text-sm text-muted-foreground">Model validation, performance tuning, and deployment</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
