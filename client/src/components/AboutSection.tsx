import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";

export default function AboutSection() {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [counters, setCounters] = useState({ projects: 0, years: 0, clients: 0, technologies: 0 });

  const finalCounts = { projects: 7, years: 2, clients: 5, technologies: 20 };

  useEffect(() => {
    if (inView) {
      const duration = 2000;
      const steps = 60;
      const stepTime = duration / steps;

      Object.entries(finalCounts).forEach(([key, finalValue]) => {
        let currentValue = 0;
        const increment = finalValue / steps;
        
        const timer = setInterval(() => {
          currentValue += increment;
          if (currentValue >= finalValue) {
            currentValue = finalValue;
            clearInterval(timer);
          }
          setCounters(prev => ({ ...prev, [key]: Math.floor(currentValue) }));
        }, stepTime);
      });
    }
  }, [inView]);

  return (
    <section id="about" className="py-20" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
          data-aos="fade-up"
          data-testid="about-header"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto"></div>
        </motion.div>

        <div className="grid lg:grid-cols-1 gap-12 items-center max-w-4xl mx-auto">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 text-center"
            data-aos="fade-up"
            data-testid="about-content"
          >
            <h3 className="text-2xl font-semibold text-accent mb-4">Passionate Developer & Technology Enthusiast</h3>
            <p className="text-muted-foreground leading-relaxed">
              Hi, I'm <strong>Dhyan BK</strong>, a passionate developer and technology enthusiast. 
              I specialize in <strong>AI & ML, web development, and interactive projects</strong>. 
              Currently pursuing <strong>B.E. in Computer Science (AI & ML)</strong> with a CGPA of 8.5 at Sahyadri College of Engineering and Management, Mangaluru.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              This portfolio highlights my <strong>skills, projects, and achievements</strong> in building innovative and practical solutions. 
              I focus on creating impactful technology solutions that solve real-world problems through AI, machine learning, and modern web development.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 sm:gap-6 pt-6">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass-effect p-3 sm:p-6 rounded-lg text-center"
                data-testid="stat-projects"
              >
                <div className="text-2xl sm:text-3xl font-bold text-accent mb-1 sm:mb-2">{counters.projects}+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Projects Completed</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass-effect p-3 sm:p-6 rounded-lg text-center"
                data-testid="stat-experience"
              >
                <div className="text-2xl sm:text-3xl font-bold text-secondary mb-1 sm:mb-2">{counters.years}+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Years Learning</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass-effect p-3 sm:p-6 rounded-lg text-center"
                data-testid="stat-clients"
              >
                <div className="text-2xl sm:text-3xl font-bold text-accent mb-1 sm:mb-2">{counters.clients}+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Projects Delivered</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass-effect p-3 sm:p-6 rounded-lg text-center"
                data-testid="stat-technologies"
              >
                <div className="text-2xl sm:text-3xl font-bold text-secondary mb-1 sm:mb-2">{counters.technologies}+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Technologies</div>
              </motion.div>
            </div>
          </motion.div>


        </div>
      </div>
    </section>
  );
}
