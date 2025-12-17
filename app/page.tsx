"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, Linkedin, Mail, ExternalLink, 
  Code2, Terminal, Award, BookOpen, Briefcase, 
  Cpu, TrendingUp, Trophy, FileText, ArrowRight, Zap, Database, DollarSign, Globe,
  X 
} from 'lucide-react';

// --- 1. DATA CONFIGURATION ---

const SKILLS = [
  "PYTHON", "ALGO TRADING", "FINANCIAL MODELING", 
  "REACT.JS", "SQL", "VALUATION", "NEXT.JS", "DATA SCIENCE"
];

// --- 2. COMPONENTS ---

// Navbar
const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-lg bg-[#0B0B0F]/90 border-b border-white/5">
    <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
        <div className="text-xl font-bold tracking-tight text-white">NJ<span className="text-purple-500">.</span></div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
        {['About', 'Skills', 'Experience', 'Projects', 'Leadership'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors relative group">
            {item}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-500 transition-all group-hover:w-full"></span>
            </a>
        ))}
        </div>
        <a 
        href="https://wa.me/917889118258" 
        target="_blank" 
        rel="noopener noreferrer"
        className="px-5 py-2 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all text-sm shadow-[0_0_15px_rgba(255,255,255,0.3)] flex items-center gap-2"
        >
        <Zap size={16} className="fill-black" /> Contact Me
        </a>
    </div>
  </nav>
);

// Loader
const Loader = ({ setLoading }: { setLoading: (val: boolean) => void }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + 1;
      });
    }, 20);
    return () => clearInterval(interval);
  }, [setLoading]);

  return (
    <motion.div 
      className="fixed inset-0 z-[100] bg-[#050507] flex flex-col items-center justify-center text-white"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="text-4xl font-bold mb-4 tracking-tighter">NEERAJ JINDAL</div>
      <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
        <motion.div className="h-full bg-purple-500" style={{ width: `${count}%` }} />
      </div>
      <div className="mt-2 font-mono text-purple-400 text-sm">{count}%</div>
    </motion.div>
  );
};

// Typewriter
const Typewriter = () => {
  const texts = ["Neeraj Jindal", "Finance Enthusiast", "Founder of Momentum Mail", "President HPS SRCC"];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const timeout2 = setTimeout(() => setBlink((prev) => !prev), 500);
    return () => clearTimeout(timeout2);
  }, [blink]);

  useEffect(() => {
    if (subIndex === texts[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 2000); return;
    }
    if (subIndex === 0 && reverse) {
      setReverse(false); setIndex((prev) => (prev + 1) % texts.length); return;
    }
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, Math.max(reverse ? 50 : subIndex === texts[index].length ? 1000 : 50, parseInt(String(Math.random() * 100))));
    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  return (
    <div className="h-20 flex items-center">
      <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">
        I am <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-purple-400">{texts[index].substring(0, subIndex)}</span>
        <span className={`text-purple-400 ml-1 ${blink ? "opacity-100" : "opacity-0"}`}>|</span>
      </h1>
    </div>
  );
};

// Section Header
const SectionHeader = ({ title, subtitle }: { title: string, subtitle: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="mb-12"
  >
    <span className="text-purple-400 font-bold tracking-widest text-xs uppercase mb-2 block">{subtitle}</span>
    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{title}</h2>
  </motion.div>
);

// Floating Icons
const FloatingIcons = () => {
  const icons = [
    { Icon: Code2, color: "text-blue-400", delay: 0 },
    { Icon: TrendingUp, color: "text-green-400", delay: 1 },
    { Icon: Database, color: "text-purple-400", delay: 2 },
    { Icon: DollarSign, color: "text-yellow-400", delay: 3 },
    { Icon: Terminal, color: "text-cyan-400", delay: 4 },
  ];
  return (
    <div className="absolute inset-0 pointer-events-none z-20 hidden md:block">
       {icons.map((item, i) => (
         <motion.div
           key={i}
           animate={{ rotate: 360 }}
           transition={{ duration: 20, repeat: Infinity, ease: "linear", delay: -item.delay * 4 }}
           className="absolute w-full h-full flex items-center justify-center"
         >
            <div className={`w-12 h-12 bg-[#0B0B0F]/80 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center ${item.color} shadow-lg absolute -top-10 md:-top-20`}>
               <item.Icon size={24} />
            </div>
         </motion.div>
       ))}
    </div>
  );
};

// Expandable Project Card
const ProjectCard = ({ project }: { project: any }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.div 
        layoutId={`card-container-${project.id}`}
        onClick={() => setIsOpen(true)}
        className="bg-[#1a1a1f] border border-white/5 rounded-3xl overflow-hidden group hover:border-purple-500/30 transition-all duration-300 cursor-pointer relative h-full flex flex-col"
      >
         <motion.div layoutId={`card-image-${project.id}`} className="h-48 bg-black/50 relative flex items-center justify-center overflow-hidden">
            {project.image ? (
               <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
            ) : (
               <div className={`absolute inset-0 bg-gradient-to-br from-white/5 to-transparent flex items-center justify-center`}>
                  <span className="text-gray-700 font-mono text-xs">[ {project.title} PREVIEW ]</span>
               </div>
            )}
         </motion.div>
         <div className="p-8 flex-1 flex flex-col">
            <motion.div layoutId={`card-cat-${project.id}`} className={`text-xs font-bold uppercase tracking-widest mb-2 ${project.color}`}>{project.category}</motion.div>
            <motion.h3 layoutId={`card-title-${project.id}`} className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">{project.title}</motion.h3>
            <p className="text-gray-400 text-sm mb-6 line-clamp-3 flex-1">{project.shortDesc}</p>
            <div className="flex items-center gap-2 text-sm font-medium text-white/50 group-hover:text-white transition-colors mt-auto">
               Read Details <ArrowRight size={14} />
            </div>
         </div>
      </motion.div>
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsOpen(false)} className="absolute inset-0 bg-black/90 backdrop-blur-sm" />
            <motion.div layoutId={`card-container-${project.id}`} className="w-full max-w-3xl bg-[#121214] border border-white/10 rounded-3xl overflow-hidden relative z-10 shadow-2xl max-h-[90vh] overflow-y-auto">
               <button onClick={(e) => { e.stopPropagation(); setIsOpen(false); }} className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white z-20 hover:bg-white/20"><X size={20} /></button>
               <motion.div layoutId={`card-image-${project.id}`} className="h-64 md:h-80 bg-black relative">
                  {project.image ? (<img src={project.image} alt={project.title} className="w-full h-full object-cover" />) : (<div className="w-full h-full bg-gradient-to-r from-purple-900/20 to-blue-900/20"></div>)}
               </motion.div>
               <div className="p-8 md:p-10 space-y-6">
                  <div>
                     <motion.div layoutId={`card-cat-${project.id}`} className={`text-xs font-bold uppercase tracking-widest mb-2 ${project.color}`}>{project.category}</motion.div>
                     <motion.h3 layoutId={`card-title-${project.id}`} className="text-3xl md:text-4xl font-bold text-white">{project.title}</motion.h3>
                  </div>
                  <p className="text-gray-300 text-lg leading-relaxed border-l-4 border-white/10 pl-6">{project.fullDesc}</p>
                  
                  <div className="space-y-2">
                     <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">Technologies</div>
                     <div className="flex flex-wrap gap-2">{project.tech.map((t: string) => (<span key={t} className="px-3 py-1 bg-white/5 rounded-lg text-xs text-gray-300 border border-white/5 font-mono">{t}</span>))}</div>
                  </div>

                  <div className="flex gap-4 pt-6 border-t border-white/10">
                     <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="flex-1 py-3 bg-white text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors"><ExternalLink size={18} /> Live Demo</a>
                     <a href={project.gitLink} target="_blank" rel="noopener noreferrer" className="flex-1 py-3 border border-white/20 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"><Github size={18} /> Source Code</a>
                  </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

// --- 3. MAIN PAGE ---

export default function Portfolio() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white font-sans selection:bg-purple-500/30 overflow-x-hidden">
      
      <AnimatePresence>
        {loading && <Loader setLoading={setLoading} />}
      </AnimatePresence>

      {!loading && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
          
          <Navbar />

          {/* --- HERO SECTION --- */}
          <section id="home" className="h-screen relative flex items-center overflow-hidden">
            <div className="absolute inset-0 z-0">
               {/* 3D SPHERE - FULL WIDTH - NO CUTOFF */}
               <div className="absolute inset-0 w-full h-full opacity-80">
                  <iframe src='https://my.spline.design/reactiveorb-b8U0dMX5Z4j7GfKV9PuHB7vk/' frameBorder='0' width='100%' height='100%' className="w-full h-full"></iframe>
                  <FloatingIcons />
               </div>
               {/* GRADIENT OVERLAY - Only on left to make text readable */}
               <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0F] via-[#0B0B0F]/50 to-transparent pointer-events-none w-[70%]"></div>
            </div>

            {/* ALIGNED CONTENT */}
            <div className="max-w-7xl mx-auto px-6 w-full z-10 relative">
              <div className="md:w-1/2">
                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="inline-block px-3 py-1 mb-6 border border-purple-500/30 bg-purple-500/10 rounded-full text-purple-400 font-bold tracking-widest text-xs uppercase">Welcome to my Portfolio</motion.div>
                <Typewriter />
                <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }} className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg mt-4">Bridging the gap between <strong className="text-white">High Finance</strong> and <strong className="text-white">Full-Stack Architecture</strong>. Building systems, not just websites.</motion.p>
                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8 }} className="flex gap-4">
                  <a href="#projects" className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all text-sm tracking-wide shadow-lg shadow-white/10">View My Work</a>
                  <a href="https://wa.me/917889118258" target="_blank" className="px-8 py-3 border border-white/20 bg-black/20 backdrop-blur-md text-white font-bold rounded-full hover:bg-white/10 transition-all text-sm tracking-wide">Contact Me</a>
                </motion.div>
              </div>
            </div>
          </section>

          {/* --- ABOUT SECTION --- */}
          <section id="about" className="py-24 border-b border-white/5">
             <div className="max-w-7xl mx-auto px-6">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                  <div className="space-y-8 order-2 md:order-1">
                     <SectionHeader title="About Me" subtitle="The Quant Architect" />
                     <p className="text-gray-400 text-lg leading-relaxed">I am not your ordinary finance guy. I am a 2nd-year student at <strong className="text-white">SRCC</strong> pursuing <strong className="text-white">B.Com (Hons)</strong>, but my passion lies in building scalable products.</p>
                     <p className="text-gray-400 text-lg leading-relaxed">With strong roots in <strong className="text-purple-400">Product Management</strong> and excellent communication skills, I bridge the gap between business logic and code. I am a lifelong learner, equally comfortable analyzing balance sheets as I am debugging Python scripts.</p>
                     <div className="grid grid-cols-2 gap-4 pt-2">
                        <motion.div whileHover={{ y: -5 }} className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                           <h3 className="text-2xl font-bold text-purple-400">10,000+</h3>
                           <p className="text-sm text-gray-400 mt-1">Lines of Code Written</p>
                        </motion.div>
                        <motion.div whileHover={{ y: -5 }} className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                           <h3 className="text-2xl font-bold text-cyan-400">3</h3>
                           <p className="text-sm text-gray-400 mt-1">Case Comp Wins</p>
                        </motion.div>
                        <motion.div whileHover={{ y: -5 }} className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors col-span-2 md:col-span-1">
                           <h3 className="text-2xl font-bold text-green-400">2</h3>
                           <p className="text-sm text-gray-400 mt-1">Research Publications</p>
                        </motion.div>
                     </div>
                  </div>
                  <div className="order-1 md:order-2 flex justify-center">
                     <motion.div whileHover={{ scale: 1.05 }} className="w-80 h-80 rounded-full border border-purple-500/30 flex items-center justify-center relative bg-gradient-to-tr from-purple-900/20 to-transparent p-2 cursor-pointer">
                        <div className="absolute inset-0 border-t-2 border-purple-500 rounded-full animate-spin"></div>
                        <div className="w-full h-full rounded-full overflow-hidden bg-[#1a1a1f] relative">
                           <img src="/profile.jpg" alt="Neeraj Jindal" className="w-full h-full object-cover opacity-90 hover:opacity-100 hover:scale-110 transition-all duration-500" />
                        </div>
                     </motion.div>
                  </div>
               </div>
             </div>
          </section>

          {/* --- SKILLS MARQUEE --- */}
          <section id="skills" className="py-10 bg-white/5 border-y border-white/5 overflow-hidden">
             <div className="max-w-7xl mx-auto px-6">
                <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ repeat: Infinity, duration: 20, ease: "linear" }} className="flex gap-16 whitespace-nowrap items-center">
                    {SKILLS.map((s, i) => (
                    <div key={i} className="text-xl font-bold text-gray-500 flex items-center gap-4">
                        <Cpu size={20} className="text-purple-500" /> {s}
                    </div>
                    ))}
                </motion.div>
             </div>
          </section>

          {/* --- EXPERIENCE SECTION --- */}
          <section id="experience" className="py-24">
             <div className="max-w-7xl mx-auto px-6">
                <SectionHeader title="Experience" subtitle="Professional History" />
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-gradient-to-br from-[#121214] to-black border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden group hover:border-purple-500/30 transition-colors duration-500 w-full">
                   <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none group-hover:bg-purple-600/20 transition-all"></div>
                   <div className="relative z-10">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 pb-8 border-b border-white/10">
                         <div className="flex items-center gap-6">
                            <a href="https://okayainc.com/" target="_blank" rel="noopener noreferrer">
                               <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center p-2 shadow-lg cursor-pointer hover:scale-105 transition-transform">
                                  <img src="/okaya-logo.jpg" alt="Okaya" className="w-full h-full object-contain" />
                               </div>
                            </a>
                            <div>
                               <h3 className="text-3xl font-bold text-white">Finance & Accounts Intern</h3>
                               <a href="https://okayainc.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-purple-400 text-lg font-medium hover:text-purple-300 transition-colors group/link">Okaya Infocom Pvt. Ltd. <ExternalLink size={16} className="opacity-0 group-hover/link:opacity-100 transition-opacity" /></a>
                               <div className="text-gray-500 text-sm mt-1">US Staffing Giant • Okaya Group</div>
                            </div>
                         </div>
                         <div className="text-right">
                            <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-mono text-gray-300">July 2025 (1 Month)</div>
                         </div>
                      </div>
                      <div className="space-y-8">
                         <p className="text-gray-200 text-lg leading-relaxed italic border-l-4 border-purple-500 pl-6">"During my internship, I went beyond regular finance tasks. I used my coding skills to build tools that saved the team hours of manual work every week."</p>
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <motion.div whileHover={{ scale: 1.02 }} className="p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all cursor-pointer group/card relative overflow-hidden"><div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover/card:opacity-100 transition-opacity"></div><div className="p-3 bg-blue-500/20 w-fit rounded-lg text-blue-400 mb-4 relative z-10"><Zap size={24}/></div><h4 className="text-white font-bold mb-2 relative z-10">Automated Mailing System</h4><p className="text-sm text-gray-400 leading-relaxed relative z-10">Created a tool using Google Apps Script to send emails automatically. This replaced a manual process with a single click.</p></motion.div>
                            <motion.div whileHover={{ scale: 1.02 }} className="p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all cursor-pointer group/card relative overflow-hidden"><div className="absolute inset-0 bg-purple-500/10 opacity-0 group-hover/card:opacity-100 transition-opacity"></div><div className="p-3 bg-purple-500/20 w-fit rounded-lg text-purple-400 mb-4 relative z-10"><FileText size={24}/></div><h4 className="text-white font-bold mb-2 relative z-10">Policy Drafting</h4><p className="text-sm text-gray-400 leading-relaxed relative z-10">Helped create key policy documents for the organization. These drafts are now used to manage international business operations.</p></motion.div>
                            <motion.div whileHover={{ scale: 1.02 }} className="p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all cursor-pointer group/card relative overflow-hidden"><div className="absolute inset-0 bg-green-500/10 opacity-0 group-hover/card:opacity-100 transition-opacity"></div><div className="p-3 bg-green-500/20 w-fit rounded-lg text-green-400 mb-4 relative z-10"><Globe size={24}/></div><h4 className="text-white font-bold mb-2 relative z-10">US Market Analysis</h4><p className="text-sm text-gray-400 leading-relaxed relative z-10">Learned how the US accounting system works and managed daily financial entries in Tally with high accuracy.</p></motion.div>
                         </div>
                      </div>
                   </div>
                </motion.div>
             </div>
          </section>

          {/* --- PROJECTS --- */}
          <section id="projects" className="py-24 bg-[#0F0F12] relative">
             <div className="max-w-7xl mx-auto px-6">
               <SectionHeader title="Featured Projects" subtitle="Explore my latest work" />
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <ProjectCard project={{ id: 1, title: "Momentum Mail", category: "SaaS Product", image: "/momentum.png", shortDesc: "Automated cold email infrastructure. Send personalized emails effortlessly.", fullDesc: "The free tool for students to manage outreach. A superior, free alternative to MailMeteor with open tracking and templates.", tech: ["Python", "Flask", "React", "Celery"], liveLink: "https://momentum-mail.org/", gitLink: "https://github.com/NJDevelops98/momentum-mail", color: "text-yellow-400" }} />
                  <ProjectCard project={{ id: 2, title: "FinMod System", category: "FinTech Core", image: "/finmod.png", shortDesc: "Zero-touch pipeline converting raw data into investor models in <60s.", fullDesc: "Transforms raw Screener.in data into dynamic investor-grade reports. Automatically structures 10+ years of data and forecasts.", tech: ["Pandas", "Excel Automation", "Python"], liveLink: "https://drive.google.com/file/d/1_okSt1jMLSPZnnFsfXFarJuRd2z7jMTH/view?usp=sharing", gitLink: "https://drive.google.com/file/d/1_okSt1jMLSPZnnFsfXFarJuRd2z7jMTH/view?usp=sharing", color: "text-purple-400" }} />
                  <ProjectCard project={{ id: 3, title: "Automated Stock Portfolio", category: "Quant Automation", image: "/stock-dashboard.png", shortDesc: "100% automated portfolio tracking engine with 90+ daily data points.", fullDesc: "Architected an end-to-end stock analysis platform. Collects 90+ unique financial data points daily using Google Apps Script.", tech: ["Google Apps Script", "Automation"], liveLink: "https://docs.google.com/spreadsheets/d/11htHbJRWZRw0tXQ6sorhImYcCU-mJBwCOnVYbxinFtg/edit?usp=sharing", gitLink: "https://docs.google.com/spreadsheets/d/11htHbJRWZRw0tXQ6sorhImYcCU-mJBwCOnVYbxinFtg/edit?usp=sharing", color: "text-green-400" }} />
                  
                  <ProjectCard project={{ id: 4, title: "Data Cleaning Wizard", category: "AI Data Engine", image: "/cleaning-wiz.png", shortDesc: "Full-stack AI engine to clean datasets. 8+ modules, Auto-Pipeline.", fullDesc: "Production-grade data processing engine (1800+ lines). Features intelligent 'Automatic Pipeline' to scan and clean raw CSVs.", tech: ["Python", "Flask", "Pandas", "ML"], liveLink: "https://data-cleaning-automatic.onrender.com", gitLink: "https://github.com/NJDevelops98/data-cleaning-wizard", color: "text-orange-400" }} />
                  <ProjectCard project={{ id: 5, title: "Pizza Sales Analytics", category: "SQL & BI", image: "/pizza.png", shortDesc: "Comprehensive SQL analysis of pizza sales patterns and trends.", fullDesc: "Executed complex SQL queries to identify best-selling products and peak sales hours. Optimized for inventory management.", tech: ["SQL", "Data Analysis"], liveLink: "https://github.com/NJDevelops98/Pizza_Sale-SQL-Project", gitLink: "https://github.com/NJDevelops98/Pizza_Sale-SQL-Project", color: "text-blue-400" }} />
                  <ProjectCard project={{ id: 6, title: "UK Railway Revenue", category: "Excel Dashboard", image: "/railway.png", shortDesc: "Interactive dashboard visualizing revenue, delays, and customer trends.", fullDesc: "Advanced Excel dashboard using Pivot Tables and Charts to visualize key performance metrics for UK Railways.", tech: ["Advanced Excel", "Dashboarding"], liveLink: "https://github.com/NJDevelops98/NJDevelops98-UK-Railway-Revenue-Analysis", gitLink: "https://github.com/NJDevelops98/NJDevelops98-UK-Railway-Revenue-Analysis", color: "text-red-400" }} />
               </div>
             </div>
          </section>

          {/* --- ACHIEVEMENTS --- */}
          <section id="achievements" className="py-24">
             <div className="max-w-7xl mx-auto px-6">
                <SectionHeader title="Honors & Awards" subtitle="Recognition" />
                <div className="flex overflow-x-auto gap-6 pb-8 px-2 scrollbar-hide">
                    {[
                    { title: "National Winner", org: "Productopedia (SRCC)", stat: "15,380+ Impressions", img: "/srcc-logo.png" },
                    { title: "1st Runner Up", org: "Rajneeti (IIT Kanpur)", stat: "40,000+ Impressions", img: "/iitk-logo.png" },
                    { title: "2nd Runner Up", org: "Videshniti (IIT Kanpur)", stat: "26,000+ Impressions", img: "/iitk-logo.png" },
                    { title: "Research Author", org: "IIM Shillong Mag", stat: "Published Analysis", img: "/iim-logo.png" },
                    { title: "Key Publication", org: "Pratyakash (180DC)", stat: "Official Consulting Mag", img: "/srcc-logo.png" }
                    ].map((item, i) => (
                    <motion.div key={i} whileHover={{ y: -5 }} className="min-w-[280px] p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors text-center cursor-pointer group snap-center"><div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center mb-4 shadow-lg p-1 overflow-hidden"><img src={item.img} alt={item.org} className="w-full h-full object-contain" /></div><h4 className="text-lg font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">{item.title}</h4><p className="text-xs text-gray-400 uppercase tracking-wide mb-4">{item.org}</p><div className="text-xs text-purple-400 font-mono border-t border-white/10 pt-4">{item.stat}</div></motion.div>
                    ))}
                </div>
             </div>
          </section>

          {/* --- LEADERSHIP (HPS - FIXED COMPACT) --- */}
          <section id="leadership" className="py-24">
             <div className="max-w-6xl mx-auto px-6">
                <div className="bg-gradient-to-r from-[#0f0f13] to-[#1a1a20] border border-purple-500/20 rounded-3xl p-8 md:p-10 relative overflow-hidden group">
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-purple-900 via-transparent to-transparent"></div>
                    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="flex-1 space-y-4">
                        <div><div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 font-mono text-xs uppercase tracking-widest mb-4"><Award size={14} /> Elected Unopposed</div><h2 className="text-3xl md:text-4xl font-bold text-white mb-1">President, <span className="text-purple-500">HPS SRCC</span></h2><h3 className="text-lg text-gray-400 font-medium">90 Years of Legacy</h3></div>
                        <div className="space-y-3 text-base text-gray-400 leading-relaxed"><p>Leading a dedicated core team of <strong className="text-white">60+ members</strong> to drive policy research and awareness.</p><p>Spearheaded the launch of the flagship magazine <strong className="text-purple-400">'NITI'</strong>, garnering over <strong className="text-white">50,000+ impressions</strong> across all platforms.</p></div>
                        <div className="flex gap-12 border-t border-white/10 pt-6"><div><div className="text-3xl font-bold text-white">50K+</div><div className="text-xs text-purple-400 uppercase tracking-widest mt-1">Impressions</div></div><div><div className="text-3xl font-bold text-white">60+</div><div className="text-xs text-purple-400 uppercase tracking-widest mt-1">Core Team</div></div></div>
                    </div>
                    <motion.div whileHover={{ scale: 1.05 }} className="relative flex-shrink-0"><div className="absolute inset-0 bg-purple-500/30 blur-3xl rounded-full"></div><div className="w-64 h-64 bg-white rounded-full flex items-center justify-center border-4 border-purple-500/50 shadow-2xl relative z-10 overflow-hidden"><img src="/hps-logo.png" alt="HPS SRCC" className="w-[85%] h-[85%] object-contain" /></div></motion.div>
                    </div>
                </div>
             </div>
          </section>

          {/* --- FOOTER --- */}
          <footer className="relative pt-20 pb-10 bg-[#050507] border-t border-white/5 overflow-hidden">
             <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[600px] h-[300px] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none"></div>
             <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
                   <div className="space-y-8">
                      <div><span className="text-purple-400 font-bold tracking-widest text-xs uppercase mb-2 block">GET IN TOUCH</span><h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Let's Work Together</h2><p className="text-gray-400 text-lg">Have a project in mind or just want to chat about Finance & Tech? I'm always open to new opportunities.</p></div>
                      <div className="space-y-4">
                         <a href="mailto:Neeraj98150jindal@gmail.com" className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors group"><div className="p-3 bg-blue-500/20 text-blue-400 rounded-lg group-hover:scale-110 transition-transform"><Mail size={20}/></div><div><div className="text-xs text-gray-500 uppercase tracking-wider">Email</div><div className="text-white font-medium">Neeraj98150jindal@gmail.com</div></div></a>
                         <a href="https://wa.me/917889118258" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors group"><div className="p-3 bg-green-500/20 text-green-400 rounded-lg group-hover:scale-110 transition-transform"><Zap size={20}/></div><div><div className="text-xs text-gray-500 uppercase tracking-wider">WhatsApp</div><div className="text-white font-medium">+91 78891 18258</div></div></a>
                         <div className="flex gap-4 pt-2"><a href="www.linkedin.com/in/neeraj-jindal-356b20250" className="p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-blue-600 hover:border-blue-600 hover:text-white text-gray-400 transition-all"><Linkedin size={20}/></a><a href="https://github.com/NJDevelops98" className="p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-gray-200 hover:border-gray-200 hover:text-black text-gray-400 transition-all"><Github size={20}/></a></div>
                      </div>
                   </div>
                   <div className="relative h-[400px] w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.467007802244!2d77.21272731508404!3d28.675653182400844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd8e329ee38b%3A0xf606d2994eb8e3d3!2sShri%20Ram%20College%20of%20Commerce!5e0!3m2!1sen!2sin!4v1645512345678!5m2!1sen!2sin" width="100%" height="100%" style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }} allowFullScreen loading="lazy" className="opacity-80 hover:opacity-100 transition-opacity duration-500"></iframe>
                      <div className="absolute bottom-6 left-6 bg-black/80 backdrop-blur-md border border-white/10 p-4 rounded-xl"><div className="flex items-center gap-3"><div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div><span className="text-white text-sm font-medium">Based in Delhi, India</span></div><div className="text-gray-500 text-xs mt-1 ml-5">SRCC Boys Hostel</div></div>
                   </div>
                </div>
                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                   <div className="text-xl font-bold tracking-tight text-white">NJ<span className="text-purple-500">.</span></div>
                   <p className="text-gray-600 font-mono text-sm">Designed & Engineered by Neeraj Jindal.</p>
                </div>
             </div>
          </footer>

        </motion.div>
      )}
    </div>
  );
}