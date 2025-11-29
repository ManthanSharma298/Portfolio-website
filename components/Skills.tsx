import React, { useState, useEffect, useRef } from 'react';
import { SKILLS } from '../constants';
import { SkillCategory } from '../types';
import { Gauge, Cpu, Activity } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

// Reusable Speedometer Component
const Speedometer = ({ level, colorClass }: { level: number, colorClass: string }) => {
  const [animatedLevel, setAnimatedLevel] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        // Animate from 0 to level
        setTimeout(() => setAnimatedLevel(level), 200);
        observer.disconnect();
      }
    }, { threshold: 0.5 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level]);

  // SVG Arc Calculations
  const radius = 45;
  const stroke = 8;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const arcLength = circumference * 0.75; // 270 degree gauge
  const strokeDashoffset = arcLength - (animatedLevel / 100) * arcLength;

  // Needle Rotation
  // 0% = -135deg, 100% = 135deg. Total sweep 270deg.
  const needleRotation = -135 + (animatedLevel / 100) * 270;

  // Extract color hex (simplified)
  const getColor = (c: string) => {
    if (c.includes('cyan')) return '#06b6d4';
    if (c.includes('yellow')) return '#eab308';
    if (c.includes('orange')) return '#f97316';
    if (c.includes('sky')) return '#0ea5e9';
    if (c.includes('red')) return '#ef4444';
    return '#cbd5e1';
  };
  const strokeColor = getColor(colorClass);

  return (
    <div ref={ref} className="relative w-32 h-32 flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-500">
      <svg
        height={radius * 2}
        width={radius * 2}
        className="rotate-[135deg] transform origin-center drop-shadow-lg"
      >
        {/* Track */}
        <circle
          stroke="#1e293b"
          strokeWidth={stroke}
          strokeDasharray={`${arcLength} ${circumference}`}
          fill="transparent"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          strokeLinecap="round"
        />
        {/* Progress */}
        <circle
          stroke={strokeColor}
          strokeWidth={stroke}
          strokeDasharray={`${arcLength} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          fill="transparent"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          strokeLinecap="round"
          className="transition-all duration-[2000ms] cubic-bezier(0.34, 1.56, 0.64, 1)"
          style={{ filter: `drop-shadow(0 0 6px ${strokeColor})` }}
        />
      </svg>
      
      {/* Needle Container */}
      <div className="absolute inset-0 flex items-center justify-center">
         {/* Center Point */}
         <div className="w-4 h-4 bg-slate-200 rounded-full z-10 shadow-lg border-2 border-slate-900"></div>
         {/* Needle */}
         <div 
            className="absolute w-[3px] h-[38px] bg-red-500 origin-bottom bottom-1/2 transition-transform duration-[2000ms] cubic-bezier(0.34, 1.56, 0.64, 1) z-0 rounded-t-full shadow-md"
            style={{ transform: `rotate(${needleRotation}deg)` }}
         ></div>
      </div>

      {/* Value Text */}
      <div className="absolute bottom-2 text-center w-full">
         <span className="text-xl font-bold font-display text-white tabular-nums tracking-tighter">
            {Math.round(animatedLevel)}
         </span>
         <span className="text-[9px] text-slate-500 block -mt-1 font-mono uppercase">RPM</span>
      </div>
    </div>
  );
};

const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', ...Object.values(SkillCategory)];

  const filteredSkills = activeCategory === 'All' 
    ? SKILLS 
    : SKILLS.filter(skill => skill.category === activeCategory);

  const featuredSkills = SKILLS.filter(s => s.featured);

  // Helper for brand colors
  const getSkillColorClass = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes('go')) return 'bg-cyan-500 text-cyan-500 shadow-cyan-500/50';
    if (n.includes('python')) return 'bg-yellow-500 text-yellow-500 shadow-yellow-500/50';
    if (n.includes('aws')) return 'bg-orange-500 text-orange-500 shadow-orange-500/50';
    if (n.includes('react')) return 'bg-sky-500 text-sky-500 shadow-sky-500/50';
    if (n.includes('redis') || n.includes('mysql')) return 'bg-red-500 text-red-500 shadow-red-500/50';
    return 'bg-slate-200 text-slate-200 shadow-slate-200/50';
  };

  return (
    <section id="skills" className="py-24 px-4 bg-gunmetal relative overflow-hidden">
      {/* Background Tech Pattern */}
      <div className="absolute inset-0 opacity-5">
         <svg className="w-full h-full" width="100%" height="100%">
            <defs>
               <pattern id="hex-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M20 0 L40 10 L40 30 L20 40 L0 30 L0 10 Z" fill="none" stroke="white" strokeWidth="1" />
               </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hex-grid)" />
         </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <RevealOnScroll>
            <div className="flex items-center gap-2 mb-2">
               <Activity className="text-raceRed animate-pulse" size={18} />
               <span className="text-raceRed font-mono text-sm tracking-widest uppercase">Engine Diagnostics</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-display text-white uppercase italic tracking-tighter">
              Performance <span className="text-transparent bg-clip-text bg-gradient-to-r from-raceRed to-orange-600">Specs</span>
            </h2>
          </RevealOnScroll>
          
          {/* Dashboard Switches (Filters) */}
          <RevealOnScroll animation="slide-in-right" delay={200}>
            <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-2 -skew-x-12 font-display text-sm tracking-wider uppercase transition-all duration-300 border-b-2 ${
                    activeCategory === cat 
                        ? 'bg-white text-carbon border-raceRed shadow-[0_0_20px_rgba(255,255,255,0.3)] scale-105' 
                        : 'bg-slate-800/50 text-slate-400 border-slate-700 hover:bg-slate-700 hover:text-white hover:border-slate-500'
                    }`}
                >
                    <span className="skew-x-12 block">{cat}</span>
                </button>
                ))}
            </div>
          </RevealOnScroll>
        </div>

        {/* Featured Skills (The V8 Engine) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-16">
          {featuredSkills.map((skill, index) => {
            const colorClass = getSkillColorClass(skill.name);
            const shadowColor = colorClass.split(' ').find(c => c.includes('shadow'))?.replace('shadow-', '') || 'white';
            
            return (
              <RevealOnScroll key={skill.name} delay={index * 100} animation="fade-up">
                <div 
                    className={`group relative bg-slate-900/60 backdrop-blur-sm border border-slate-700 p-6 rounded-2xl hover:border-white/40 transition-all duration-500 shadow-xl hover:shadow-[0_0_30px_-10px_rgba(0,0,0,0.5)]`}
                >
                    {/* Metallic Screw Accents */}
                    <div className="absolute top-3 left-3 w-1.5 h-1.5 rounded-full bg-slate-600 shadow-inner"></div>
                    <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-slate-600 shadow-inner"></div>
                    <div className="absolute bottom-3 left-3 w-1.5 h-1.5 rounded-full bg-slate-600 shadow-inner"></div>
                    <div className="absolute bottom-3 right-3 w-1.5 h-1.5 rounded-full bg-slate-600 shadow-inner"></div>

                    <div className="flex justify-center mb-4 relative">
                        <div className={`p-3 rounded-xl bg-slate-800 border border-slate-700 group-hover:scale-110 transition-transform duration-300 relative z-10`}>
                            {skill.icon}
                        </div>
                        {/* Glow behind icon */}
                        <div className={`absolute inset-0 blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 ${colorClass.split(' ')[0]}`}></div>
                    </div>
                    
                    <h3 className="text-lg font-display text-white text-center mb-2 italic uppercase tracking-wider group-hover:text-raceRed transition-colors">
                        {skill.name}
                    </h3>
                    
                    {/* Speedometer Gauge */}
                    <Speedometer level={skill.level} colorClass={colorClass} />
                </div>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* Secondary Specs Table */}
        <RevealOnScroll delay={400} animation="fade-up">
            <div className="bg-slate-900/80 border-t-4 border-slate-700 p-8 relative rounded-b-xl backdrop-blur-md shadow-2xl">
            <div className="absolute -top-3 left-8 bg-slate-700 px-4 py-1 text-xs font-mono text-white uppercase tracking-widest skew-x-[-12deg] shadow-lg">
                <span className="skew-x-[12deg] flex items-center gap-2"><Cpu size={12}/> Additional Parts</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-y-10 gap-x-8">
                {filteredSkills.filter(s => !s.featured).map((skill, idx) => {
                    const colorClass = getSkillColorClass(skill.name);
                    const barColor = colorClass.split(' ')[0].replace('bg-', 'bg-'); // Extract bg class
                    
                    return (
                    <RevealOnScroll key={skill.name} delay={idx * 50} animation="scale">
                        <div className="flex flex-col gap-2 group hover:bg-white/5 p-2 rounded transition-colors">
                            <div className="flex justify-between items-end">
                            <span className="text-slate-300 font-bold font-display uppercase text-sm group-hover:text-white group-hover:italic transition-all">
                                {skill.name}
                            </span>
                            <span className={`text-xs font-mono font-bold ${colorClass.split(' ')[1]}`}>
                                {skill.level}%
                            </span>
                            </div>
                            {/* Performance Bar */}
                            <div className="h-2 w-full bg-black/50 rounded-sm overflow-hidden border border-slate-700/50">
                                <div 
                                    className={`h-full ${barColor} relative overflow-hidden transition-all duration-1000 group-hover:brightness-125`} 
                                    style={{ width: `${skill.level}%` }}
                                >
                                    {/* Animated stripes on bar */}
                                    <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] animate-[gridMove_1s_linear_infinite]"></div>
                                </div>
                            </div>
                        </div>
                    </RevealOnScroll>
                )})}
            </div>
            </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default Skills;