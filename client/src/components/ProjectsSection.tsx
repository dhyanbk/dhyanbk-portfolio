import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { portfolioData } from "@/data/portfolio";

type FilterType = 'all' | 'react' | 'fullstack' | 'ai-ml' | 'ui-ux';

export default function ProjectsSection() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filteredProjects = portfolioData.projects.filter(project => 
    activeFilter === 'all' || project.category.includes(activeFilter)
  );

  return (
    <section id="projects" className="py-20" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
          data-aos="fade-up"
          data-testid="projects-header"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            A showcase of my best work, featuring AI/ML systems, web applications, and innovative solutions built with modern technologies
          </p>
        </motion.div>

        {/* Project Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
          data-aos="fade-up"
          data-aos-delay="200"
          data-testid="project-filters"
        >
          {[
            { key: 'all', label: 'All Projects' },
            { key: 'ai-ml', label: 'AI & ML' },
            { key: 'react', label: 'React' },
            { key: 'fullstack', label: 'Full Stack' },
            { key: 'ui-ux', label: 'UI/UX' },
          ].map((filter) => (
            <motion.button
              key={filter.key}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(filter.key as FilterType)}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                activeFilter === filter.key
                  ? 'bg-accent text-primary'
                  : 'bg-muted text-muted-foreground hover:bg-accent hover:text-primary'
              }`}
              data-testid={`filter-${filter.key}`}
            >
              {filter.label}
            </motion.button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8" data-testid="projects-grid">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 * index }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="project-card glass-effect rounded-xl overflow-hidden group"
              data-aos="fade-up"
              data-aos-delay={100 * index}
              data-testid={`project-card-${project.id}`}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex space-x-2">
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      href={project.liveUrl}
                      className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-primary hover:scale-110 transition-transform"
                      data-testid={`project-live-link-${project.id}`}
                      aria-label="View live project"
                    >
                      <i className="fas fa-external-link-alt text-sm"></i>
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      href={project.githubUrl}
                      className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-primary hover:scale-110 transition-transform"
                      data-testid={`project-github-link-${project.id}`}
                      aria-label="View GitHub repository"
                    >
                      <i className="fab fa-github text-sm"></i>
                    </motion.a>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg sm:text-xl font-semibold" data-testid={`project-title-${project.id}`}>{project.title}</h3>
                  <div className="flex space-x-2">
                    {project.technologies.slice(0, 2).map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className={`px-2 py-1 text-primary text-xs rounded-full ${
                          techIndex === 0 ? 'bg-accent' : 'bg-secondary'
                        }`}
                        data-testid={`project-tech-${project.id}-${techIndex}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground mb-4 leading-relaxed" data-testid={`project-description-${project.id}`}>
                  {project.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground" data-testid={`project-date-${project.id}`}>{project.date}</div>
                  {project.liveUrl !== '#' && (
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 bg-accent text-primary text-xs font-semibold rounded-full hover:bg-accent/80 transition-colors"
                      data-testid={`project-learn-more-${project.id}`}
                    >
                      Learn More
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
          data-aos="fade-up"
          data-aos-delay="600"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-accent text-accent rounded-lg font-semibold hover:bg-accent hover:text-primary transition-all duration-300"
            data-testid="view-all-projects-button"
          >
            <i className="fab fa-github mr-2"></i>
            View All Projects on GitHub
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
