import { useState, useEffect } from 'react';
import {
  Menu, X, Database, BarChart3, Globe, Mail, Phone, 
  ChevronRight, Code, Search, Terminal, CheckCircle2, Award
} from 'lucide-react';

// Custom SVG Icons for brands
function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

// ==================== NAVBAR ====================
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'About', href: '#home' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'glass-nav border-b border-slate-200 py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-brand-primary flex items-center justify-center text-brand-accent">
            <Terminal size={18} strokeWidth={2.5} />
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-900 uppercase">Rahma<span className="text-brand-accent">.</span></span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-semibold text-slate-600 hover:text-brand-accent transition-colors">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="px-5 py-2.5 bg-brand-primary text-white text-xs font-bold rounded-full hover:bg-slate-800 transition-all uppercase tracking-wider">
            Get in touch
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 p-6 absolute top-full left-0 right-0 animate-reveal">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-sm font-bold text-slate-600">
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

// ==================== HERO SECTION ====================
function HeroSection() {
  return (
    <section id="home" className="pt-40 pb-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="animate-reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-100 text-brand-accent text-xs font-bold uppercase tracking-widest mb-6">
            <Award size={14} /> Available for projects
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 leading-[1.1]">
            Rahma <br />
            <span className="text-brand-accent">Ramadan</span> Ahmed
          </h1>
          <p className="text-lg text-slate-500 mb-10 leading-relaxed max-w-lg">
            A multidisciplinary professional specializing in <span className="font-semibold text-slate-900 underline decoration-cyan-400 decoration-2 underline-offset-4">Data Analysis</span> and <span className="font-semibold text-slate-900 underline decoration-cyan-400 decoration-2 underline-offset-4">System Design</span>. I transform raw data into insights and complex requirements into structured systems.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="px-8 py-4 bg-brand-primary text-white rounded-xl font-bold hover:shadow-xl hover:shadow-cyan-100 transition-all flex items-center gap-2">
              View Projects <ChevronRight size={18} />
            </a>
            <div className="flex items-center gap-3">
              <a href="https://www.linkedin.com/in/rahmasoliman1" target="_blank" className="p-3 bg-slate-50 border border-slate-200 rounded-xl hover:text-brand-accent hover:border-brand-accent transition-all text-slate-600"><LinkedinIcon className="w-5 h-5" /></a>
              <a href="https://github.com/rez22-00" target="_blank" className="p-3 bg-slate-50 border border-slate-200 rounded-xl hover:text-brand-accent hover:border-brand-accent transition-all text-slate-600"><GithubIcon className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
        
        <div className="relative animate-reveal" style={{ animationDelay: '0.2s' }}>
          <div className="aspect-[4/5] bg-slate-100 rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-100 to-transparent opacity-50" />
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop" 
              alt="Rahma Ramadan" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-[200px]">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-cyan-100 flex items-center justify-center text-brand-accent">
                <BarChart3 size={20} />
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Focus Area</span>
            </div>
            <p className="font-bold text-slate-800 leading-tight text-sm">Actionable Data Visualization</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== SKILLS SECTION ====================
function SkillsSection() {
  const skills = [
    { category: 'Data & Analysis', items: ['Python', 'Looker Studio', 'SQL', 'Excel', 'Google Sheets'], icon: BarChart3, color: 'text-cyan-600 bg-cyan-50' },
    { category: 'Design & Engineering', items: ['Photoshop', 'Database Design', 'ERD', 'UI/UX Basics'], icon: Database, color: 'text-slate-600 bg-slate-50' },
    { category: 'Development & Logic', items: ['C++', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'], icon: Code, color: 'text-indigo-600 bg-indigo-50' },
    { category: 'Soft Skills', items: ['Problem Solving', 'System Analysis', 'Requirements Engineering', 'Project Planning'], icon: Search, color: 'text-emerald-600 bg-emerald-50' }
  ];

  return (
    <section id="skills" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Professional <span className="text-brand-accent underline decoration-cyan-100 underline-offset-8">Toolkit</span></h2>
          <p className="text-slate-500">The technologies and methodologies I use to deliver high-quality results.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-200">
              <div className={`w-12 h-12 rounded-xl ${skill.color} flex items-center justify-center mb-6`}>
                <skill.icon size={24} />
              </div>
              <h3 className="font-bold text-slate-900 mb-6">{skill.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span key={item} className="px-3 py-1.5 rounded-lg text-xs font-semibold skill-tag text-slate-600">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== PROJECTS SECTION ====================
function ProjectsSection() {
  const projects = [
    {
      title: 'Online Store Data Analysis',
      subtitle: 'Creativa Workshop | Jun 2025',
      desc: 'Analyzed raw store dataset covering the full pipeline from cleaning to visualization. Extracted meaningful insights using pivot tables and mathematical formulas.',
      tags: ['Google Sheets', 'Looker Studio', 'Pivot Tables', 'Data Cleaning'],
      icon: BarChart3,
      color: 'bg-cyan-500'
    },
    {
      title: 'Library Database System',
      subtitle: 'Academic | Database Design Project',
      desc: 'Designed and implemented a full management platform database. Created ERDs and implemented schemas using SQL with a simple functional UI.',
      tags: ['ERD', 'SQL', 'Database Design', 'UI Design'],
      icon: Database,
      color: 'bg-slate-700'
    },
    {
      title: 'Found & Lost System',
      subtitle: 'Academic | System Design & Analysis',
      desc: 'Conducted full planning phase including requirements gathering and feasibility studies (Technical, Operational, Financial).',
      tags: ['System Analysis', 'Feasibility Study', 'Requirements Engineering'],
      icon: Search,
      color: 'bg-emerald-600'
    },
    {
      title: 'Online Learning Platform',
      subtitle: 'Academic | Front-End Project',
      desc: 'Built a fully responsive online courses platform focusing on mobile-friendly UI/UX and intuitive navigation system.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
      icon: Globe,
      color: 'bg-indigo-600'
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4 font-['Plus_Jakarta_Sans']">Portfolio <span className="text-brand-accent">Highlights</span></h2>
            <p className="text-slate-500 max-w-md">A showcase of my projects across data analysis and engineering.</p>
          </div>
          <div className="flex items-center gap-2 text-brand-primary font-bold">
            <CheckCircle2 className="text-brand-accent" /> Academic & Certification Projects
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((proj, idx) => (
            <div key={idx} className="project-card bg-white p-8 rounded-3xl relative overflow-hidden group">
              <div className={`w-14 h-14 rounded-2xl ${proj.color} text-white flex items-center justify-center mb-6 shadow-lg shadow-slate-100`}>
                <proj.icon size={28} />
              </div>
              <p className="text-xs font-bold text-brand-accent uppercase tracking-widest mb-2">{proj.subtitle}</p>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-brand-accent transition-colors">{proj.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-8">{proj.desc}</p>
              <div className="flex flex-wrap gap-2">
                {proj.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-slate-50 text-[10px] font-bold text-slate-400 border border-slate-100 rounded-md uppercase tracking-tighter">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== CONTACT SECTION ====================
function ContactSection() {
  const info = [
    { label: 'Call me', value: '+20 1143582152', icon: Phone, href: 'tel:+201143582152' },
    { label: 'LinkedIn', value: 'rahmasoliman1', icon: LinkedinIcon, href: 'https://www.linkedin.com/in/rahmasoliman1' },
    { label: 'GitHub', value: 'rez22-00', icon: GithubIcon, href: 'https://github.com/rez22-00' }
  ];

  return (
    <section id="contact" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-6">Let's build something <span className="text-brand-accent italic">impactful</span>.</h2>
            <p className="text-slate-400 mb-12 max-w-md">I'm currently looking for new opportunities in Data Analysis and System Design. Feel free to reach out!</p>
            
            <div className="space-y-6">
              {info.map((item, idx) => (
                <a key={idx} href={item.href} target="_blank" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-brand-accent group-hover:text-slate-900 transition-all">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase">{item.label}</p>
                    <p className="font-semibold text-lg">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-md">
            <div className="flex items-center gap-3 mb-8">
              <Mail className="text-brand-accent" />
              <h3 className="text-xl font-bold">Send a Message</h3>
            </div>
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Name" className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-brand-accent text-white" />
                <input type="email" placeholder="Email" className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-brand-accent text-white" />
              </div>
              <textarea placeholder="Your Message" rows={4} className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-brand-accent text-white"></textarea>
              <button className="w-full py-4 bg-brand-accent text-slate-900 font-bold rounded-xl hover:bg-cyan-300 transition-colors uppercase tracking-widest text-xs">
                Send Inquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== FOOTER ====================
function Footer() {
  return (
    <footer className="py-10 border-t border-slate-100 bg-white text-center">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-brand-primary flex items-center justify-center text-brand-accent">
            <Terminal size={14} />
          </div>
          <span className="font-bold text-sm tracking-tight text-slate-900">Rahma Ramadan</span>
        </div>
        <p className="text-slate-400 text-xs font-medium">
          © {new Date().getFullYear()} Designed & Developed with React + Tailwind. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
