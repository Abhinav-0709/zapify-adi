import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, Phone, MapPin, Code, Briefcase, GraduationCap, Award, ExternalLink, ChevronDown } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const skills = {
    languages: ['JavaScript (Advanced)', 'Python (Basics with DSA, ML/DL)', 'Java'],
    frontend: ['React.js', 'GSAP', 'Framer Motion', 'Tailwind CSS'],
    backend: ['Node.js', 'Express', 'MongoDB', 'MySQL', 'RESTful APIs'],
    aiAutomation: ['AI Integration', 'n8n (Workflow Automation)'],
    fullStack: ['MERN Stack (MongoDB, Express, React, Node.js)']
  };

  const projects = [
    {
      title: 'Campus-Copilot',
      date: 'May 2025',
      description: 'A full-stack AI-powered campus assistant that provides information and support through a web interface. It leverages a knowledge base and various AI models to answer user queries. It also works as an ERP System for colleges.',
      tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Supabase', 'ChromaDB', 'LangChain', 'OpenAI', 'TypeScript'],
      type: 'Team Project'
    },
    {
      title: 'BookVerse - AI-Powered Book Review Platform',
      date: 'Sep 2025',
      description: 'A full-stack MERN app where users review books and engage with a community. It integrates AI to generate personalized recommendations based on ratings and to summarize long reviews.',
      tech: ['MongoDB', 'Express', 'React', 'Node.js', 'AI Integration', 'Tailwind CSS', 'RESTful APIs'],
      impact: 'The platform provides a smart, centralized hub for readers, using AI to drive personalized book discovery and improve user engagement.'
    },
    {
      title: 'AI-Powered Invoice Generator',
      date: 'Oct 2025',
      description: 'An n8n workflow that uses an AI model to read project data, extract billable items and hours, and automatically populate a professional invoice template.',
      tech: ['n8n', 'AI Integration', 'Workflow Automation'],
      impact: 'This automation saves hours of administrative work, ensures billing accuracy, and allows for faster invoice dispatch and payment.'
    }
  ];

  const experience = [
    {
      title: 'Web Developer Intern',
      company: 'Vault of Code',
      period: 'Aug 2025 - Sep 2025',
      description: 'Collaborated on client projects to design and develop responsive, visually appealing, and user-friendly landing pages. Implemented modern UI/UX principles, optimized websites for performance, and ensured cross-browser compatibility.',
      achievements: [
        'Translated client requirements into functional, aesthetic web solutions',
        'Used HTML, CSS, JavaScript with animations and interactive elements',
        'Enhanced engagement through modern UI/UX implementation'
      ]
    },
    {
      title: 'AI/ML Intern',
      company: 'Microsoft & AICTE',
      period: 'May 2025 - June 2025',
      description: 'Completed a 4-week internship focused on AI, Machine Learning, Deep Learning, and Generative AI using Microsoft Azure.',
      achievements: [
        'Gained hands-on experience through real-world projects',
        'Worked on supervised learning (classification & regression)',
        'Explored unsupervised learning, computer vision, and neural networks',
        'Participated in expert-led masterclasses and earned co-branded certificate'
      ]
    }
  ];

  const certificates = [
    'Responsive Web Design – FreeCodeCamp',
    'MongoDB Basics – MongoDB',
    'Fundamentals of C – IIT Bombay',
    'Frontend Dev - GeeksforGeeks',
    'Software Engineer Simulation - ForageXJPMorgan',
    'Internship - VaultofCode (AICTE Approved)'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              AG
            </div>

            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`transition-colors hover:text-purple-400 ${activeSection === item.toLowerCase() ? 'text-purple-400' : 'text-gray-300'}`}
                >
                  {item}
                </button>
              ))}
            </div>

            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-md">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-3 py-2 hover:bg-purple-900/50 rounded transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Abhinav Gupta
            </h1>
            <div className="text-xl md:text-2xl text-gray-300 mb-6">
              MERN Stack Developer | AI Enthusiast | n8n Automator
            </div>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
              Full-stack developer specializing in building intelligent SaaS products and modern web applications with AI integration
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <a href="mailto:mrxsahil247@gmail.com" className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors">
                <Mail size={20} /> Contact Me
              </a>
              <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
                <Github size={20} /> GitHub
              </a>
            </div>
          </div>
          <button onClick={() => scrollToSection('about')} className="animate-bounce">
            <ChevronDown size={32} className="text-purple-400" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              I am a full-stack developer specializing in the MERN stack with a strong focus on AI integration. I build intelligent SaaS products and modern web applications, taking projects from initial concept to full deployment.
            </p>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              I also leverage automation tools like n8n to create efficient and powerful backend workflows. I am a collaborative partner focused on bringing your complex ideas to life.
            </p>
            <div className="grid md:grid-cols-3 gap-4 mt-8">
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin className="text-purple-400" size={20} />
                <span>Bhagalpur, Bihar</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Phone className="text-purple-400" size={20} />
                <span>+91 87577 36901</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="text-purple-400" size={20} />
                <span>mrxsahil247@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 hover:bg-slate-800/70 transition-all hover:scale-105">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">Programming Languages</h3>
              <div className="space-y-2">
                {skills.languages.map((skill, i) => (
                  <div key={i} className="text-gray-300">{skill}</div>
                ))}
              </div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 hover:bg-slate-800/70 transition-all hover:scale-105">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">Frontend</h3>
              <div className="space-y-2">
                {skills.frontend.map((skill, i) => (
                  <div key={i} className="text-gray-300">{skill}</div>
                ))}
              </div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 hover:bg-slate-800/70 transition-all hover:scale-105">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">Backend & Databases</h3>
              <div className="space-y-2">
                {skills.backend.map((skill, i) => (
                  <div key={i} className="text-gray-300">{skill}</div>
                ))}
              </div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 hover:bg-slate-800/70 transition-all hover:scale-105">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">AI & Automation</h3>
              <div className="space-y-2">
                {skills.aiAutomation.map((skill, i) => (
                  <div key={i} className="text-gray-300">{skill}</div>
                ))}
              </div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 hover:bg-slate-800/70 transition-all hover:scale-105 md:col-span-2 lg:col-span-1">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">Full Stack Expertise</h3>
              <div className="space-y-2">
                {skills.fullStack.map((skill, i) => (
                  <div key={i} className="text-gray-300">{skill}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Professional Experience
          </h2>
          <div className="space-y-8">
            {experience.map((exp, i) => (
              <div key={i} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 hover:bg-slate-800/70 transition-all">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-purple-400">{exp.title}</h3>
                    <div className="text-lg text-gray-300">{exp.company}</div>
                  </div>
                  <div className="text-gray-400 mt-2 md:mt-0">{exp.period}</div>
                </div>
                <p className="text-gray-300 mb-4">{exp.description}</p>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, j) => (
                    <li key={j} className="flex items-start gap-2 text-gray-400">
                      <span className="text-purple-400 mt-1">•</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <div key={i} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 hover:bg-slate-800/70 transition-all hover:scale-105">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-purple-400">{project.title}</h3>
                  <Code size={20} className="text-gray-400" />
                </div>
                <div className="text-sm text-gray-400 mb-3">{project.date}</div>
                <p className="text-gray-300 mb-4 text-sm">{project.description}</p>
                {project.impact && (
                  <p className="text-gray-400 mb-4 text-sm italic">{project.impact}</p>
                )}
                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 4).map((tech, j) => (
                    <span key={j} className="px-2 py-1 bg-purple-900/50 rounded text-xs text-purple-300">
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="px-2 py-1 bg-purple-900/50 rounded text-xs text-purple-300">
                      +{project.tech.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Education & Certifications
          </h2>
          <div className="space-y-6">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8">
              <div className="flex items-start gap-4">
                <GraduationCap className="text-purple-400 mt-1" size={28} />
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-purple-400 mb-2">Bachelor of Technology in CSE</h3>
                  <div className="text-lg text-gray-300">Roorkee Institute of Technology</div>
                  <div className="text-gray-400">Aug 2024 - July 2028 (Ongoing)</div>
                  <div className="text-gray-400 mt-2">CGPA: 7.5/10</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8">
              <div className="flex items-start gap-4 mb-6">
                <Award className="text-purple-400 mt-1" size={28} />
                <div>
                  <h3 className="text-2xl font-semibold text-purple-400 mb-2">Certifications</h3>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {certificates.map((cert, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-purple-400 mt-1">✓</span>
                    <span className="text-gray-300">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto w-full text-center">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-12">
            <p className="text-xl text-gray-300 mb-8">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="mailto:mrxsahil247@gmail.com" className="flex items-center gap-3 px-8 py-4 bg-purple-600 hover:bg-purple-700 rounded-lg transition-all hover:scale-105">
                <Mail size={24} />
                <span className="text-lg">Email Me</span>
              </a>
              <a href="https://www.linkedin.com/in/abhinav-gupta-a2a103334/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg transition-all hover:scale-105">
                <Linkedin size={24} />
                <span className="text-lg">LinkedIn</span>
              </a>
              <a href="https://github.com/Abhinav-0709" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-8 py-4 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all hover:scale-105">
                <Github size={24} />
                <span className="text-lg">GitHub</span>
              </a>
            </div>
            <div className="mt-8 text-gray-400">
              <p>Bhagalpur, Bihar, India</p>
              <p>+91 87577 36901</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900/50 backdrop-blur-sm py-8 px-4">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>© 2025 Abhinav Gupta. Built with React & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}