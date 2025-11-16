export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string[];
  date: string;
  liveUrl: string;
  githubUrl: string;
}

export const portfolioData = {
  projects: [
    {
      id: 'defect-detection-system',
      title: 'Automated Detection of Surface and Dimensional Defects',
      description: 'Vision-based system combining camera and LiDAR to detect surface & dimensional defects. Used LiDAR-based 3D scanning for tolerance validation.',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
      technologies: ['Python', 'TensorFlow', 'OpenCV', 'Streamlit'],
      category: ['ai-ml', 'python'],
      date: 'Nov 2024',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 'sign-language-converter',
      title: 'Dynamic Sign Language Converter (LSTM)',
      description: 'Real-time LSTM-based system that detects hand gestures and converts them into text/speech. Enhances communication accessibility for speech and hearing-impaired users.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
      technologies: ['Python', 'LSTM', 'OpenCV', 'TensorFlow'],
      category: ['ai-ml', 'python'],
      date: 'Oct 2024',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 'esports-points-table',
      title: 'Esports Points Table Generator Website',
      description: 'Built a dynamic website to generate, manage, and display esports tournament points tables. Supports team rankings, match results, and leaderboard updates in real-time.',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
      technologies: ['React', 'Node.js', 'MongoDB', 'JavaScript'],
      category: ['react', 'fullstack'],
      date: 'Sep 2024',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 'ai-image-replica',
      title: 'AI-Powered Image Replica Website',
      description: 'Web application where users can upload an image and receive an AI-generated replica. Demonstrates AI-based image transformation and processing.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
      technologies: ['Python', 'Flask', 'AI Models', 'JavaScript'],
      category: ['ai-ml', 'fullstack'],
      date: 'Aug 2024',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 'southern-offroad-website',
      title: 'Southern Experience India – Adventure Sports Platform',
      description: 'Premier off-road expedition website featuring motorsports events, adventure experiences, and challenging terrain expeditions. Built with responsive design, dynamic event galleries, registration system, and testimonials. Showcases Southern Offroad Challenge, Monsoon Mudventure, and camp experiences across India.',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
      technologies: ['React', 'Next.js', 'Tailwind CSS', 'Netlify'],
      category: ['react', 'ui-ux'],
      date: 'Jul 2024',
      liveUrl: 'https://southern-experience-india.netlify.app/',
      githubUrl: '#'
    },
    {
      id: 'aparna-steel-website',
      title: 'Aparna Steel Industries – Agricultural Machinery Website',
      description: 'Professional corporate website for leading agricultural machinery manufacturer. Features comprehensive product catalog including Arecanut Dehusking Machine, Pepper Peeler, and Coconut Dehusker. Implemented responsive design, WhatsApp integration, customer testimonials, and detailed product specifications for farmers and agricultural processors.',
      image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
      category: ['fullstack', 'ui-ux'],
      date: 'Jun 2024',
      liveUrl: 'https://www.aparnasteelindustries.in/',
      githubUrl: '#'
    },
    {
      id: 'cueclub-management',
      title: 'CueClub – Café Order Management System',
      description: 'Desktop-based system using Java Swing, JDBC, and MySQL for order & inventory management. Improved real-time tracking of orders and stock.',
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
      technologies: ['Java', 'Java Swing', 'JDBC', 'MySQL'],
      category: ['fullstack', 'java'],
      date: 'May 2024',
      liveUrl: '#',
      githubUrl: '#'
    }
  ]
};
