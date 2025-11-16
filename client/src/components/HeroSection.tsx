import { motion } from "framer-motion";
import { useTypewriter } from "@/hooks/useTypewriter";
import { ChevronDownIcon } from "lucide-react";
import profileImage from "@assets/WhatsApp Image 2025-08-27 at 21.37.50_01ef0927_1756310894451.jpg";

export default function HeroSection() {
  const typewriterText = useTypewriter([
    'AI & ML Developer',
    'Full Stack Developer', 
    'Technology Enthusiast',
    'Computer Science Student'
  ], 100, 2000);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-background to-muted opacity-50"></div>
      <div className="absolute top-10 left-4 md:top-20 md:left-20 w-48 h-48 md:w-72 md:h-72 bg-accent opacity-20 rounded-full filter blur-3xl floating-animation"></div>
      <div className="absolute bottom-10 right-4 md:bottom-20 md:right-20 w-64 h-64 md:w-96 md:h-96 bg-secondary opacity-20 rounded-full filter blur-3xl floating-animation" style={{animationDelay: '-3s'}}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
          data-aos="fade-up"
        >
          {/* Profile Image */}
          <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-6 sm:mb-8 rounded-full overflow-hidden border-4 border-accent shadow-2xl">
            <motion.img 
              whileHover={{ scale: 1.05 }}
              src={profileImage}
              alt="Dhyan BK - AI & ML Developer" 
              className="w-full h-full object-cover"
              data-testid="hero-profile-image"
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6"
          data-aos="fade-up"
          data-aos-delay="200"
          data-testid="hero-title"
        >
          Hi, I'm <span className="gradient-text">Dhyan BK</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-6 sm:mb-8 h-12 sm:h-16"
          data-aos="fade-up"
          data-aos-delay="400"
          data-testid="hero-subtitle"
        >
          <div className="typewriter">
            {typewriterText}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto mb-8 sm:mb-12 leading-relaxed px-2 sm:px-0"
          data-aos="fade-up"
          data-aos-delay="600"
          data-testid="hero-description"
        >
          Passionate developer and technology enthusiast specializing in AI & ML, web development, and interactive projects. 
          Currently pursuing B.E. in Computer Science (AI & ML) with expertise in building innovative and practical solutions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          data-aos="fade-up"
          data-aos-delay="800"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
            onClick={() => scrollToSection('projects')}
            data-testid="view-work-button"
          >
            <i className="fas fa-rocket mr-2"></i>
            View My Work
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-accent text-accent rounded-lg font-semibold hover:bg-accent hover:text-primary transition-all duration-300"
            onClick={() => scrollToSection('contact')}
            data-testid="contact-button"
          >
            <i className="fas fa-envelope mr-2"></i>
            Get In Touch
          </motion.button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex justify-center space-x-6 mt-12"
          data-aos="fade-up"
          data-aos-delay="1000"
          data-testid="social-links"
        >
          {[
            { icon: 'fab fa-github', href: 'https://github.com/dhyanbk', label: 'GitHub' },
            { icon: 'fab fa-linkedin', href: 'https://www.linkedin.com/in/dhyanbk', label: 'LinkedIn' },
            { icon: 'fas fa-envelope', href: 'mailto:dhyan6272@gmail.com', label: 'Email' },
            { icon: 'fas fa-phone', href: 'tel:+916364618436', label: 'Phone' },
          ].map((social, index) => (
            <motion.a
              key={index}
              whileHover={{ scale: 1.2, y: -3 }}
              href={social.href}
              className="text-2xl text-muted-foreground hover:text-accent transition-colors"
              data-testid={`social-link-${social.label.toLowerCase()}`}
              aria-label={social.label}
            >
              <i className={social.icon}></i>
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        onClick={() => scrollToSection('about')}
        data-testid="scroll-indicator"
      >
        <div className="w-6 h-10 border-2 border-accent rounded-full flex justify-center">
          <div className="w-1 h-3 bg-accent rounded-full mt-2"></div>
        </div>
      </motion.div>



      {/* 3D Spline Integration Area */}
      <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1/3 h-1/2 opacity-30">
        <div className="w-full h-full bg-gradient-to-l from-accent to-secondary opacity-20 rounded-full filter blur-3xl"></div>
      </div>
    </section>
  );
}
