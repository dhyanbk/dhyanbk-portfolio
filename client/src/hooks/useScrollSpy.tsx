import { useState, useEffect } from 'react';

interface UseScrollSpyOptions {
  offset?: number;
}

export function useScrollSpy(sectionIds: string[], options: UseScrollSpyOptions = {}) {
  const [activeSection, setActiveSection] = useState<string>('');
  const { offset = 0 } = options;

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset;
      
      for (const sectionId of sectionIds) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    // Set initial active section
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, offset]);

  return activeSection;
}
