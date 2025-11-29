import React from 'react';
import { EXPERIENCES, EDUCATION } from '../constants';
import { Flag, MapPin, ChevronRight, Timer } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-4 bg-carbon text-white relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        
        <RevealOnScroll className="flex items-center gap-4 mb-20">
          <div className="bg-white text-black p-3 skew-x-[-12deg] shadow-[5px_5px_0px_#ef4444]">
             <Flag size={32} className="skew-x-[12deg]" />
          </div>
          <h2 className="text-5xl md:text-6xl font-display uppercase italic text-white tracking-tighter">
            Track <span className="text-raceRed">Record</span>
          </h2>
        </RevealOnScroll>

        <div className="space-y-16 relative">
          {/* Animated Asphalt Line */}
          <div className="absolute left-[28px] top-6 bottom-0 w-4 bg-slate-800 border-l border-r border-slate-600 hidden md:block overflow-hidden rounded-full">
             {/* Moving Road Stripes */}
             <div className="w-0.5 h-[200%] mx-auto border-r-2 border-dashed border-yellow-500/50 animate-grid-move"></div>
          </div>

          {EXPERIENCES.map((exp, index) => (
            <div key={index} className="relative pl-0 md:pl-24 group">
              {/* Pit Stop Marker */}
              <div className="hidden md:flex absolute left-0 top-0 w-[60px] h-[60px] z-10">
                 <RevealOnScroll delay={index * 200} animation="scale">
                    <div className="w-[60px] h-[60px] bg-slate-900 border-2 border-slate-500 rounded-full flex items-center justify-center group-hover:border-raceRed group-hover:scale-110 transition-all duration-300 shadow-[0_0_20px_rgba(0,0,0,0.8)]">
                        <div className="w-[50px] h-[50px] bg-slate-800 rounded-full flex items-center justify-center border border-dashed border-slate-600 group-hover:animate-spin-slow">
                            <span className="text-[10px] font-mono font-bold text-slate-400">LAP {EXPERIENCES.length - index}</span>
                        </div>
                    </div>
                 </RevealOnScroll>
              </div>

              {/* Card */}
              <RevealOnScroll delay={index * 200 + 100} animation="slide-in-right">
                <div className="relative bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 p-8 border-l-4 border-slate-600 group-hover:border-raceRed shadow-2xl skew-x-[-3deg] transition-all duration-500 hover:translate-x-2 hover:shadow-[10px_10px_0px_rgba(0,0,0,0.3)]">
                    <div className="skew-x-[3deg]">
                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 border-b border-white/10 pb-4">
                            <div>
                                <h3 className="text-2xl font-display uppercase italic text-white group-hover:text-raceRed transition-colors tracking-wide">{exp.company}</h3>
                                <div className="text-lg text-slate-300 font-mono flex items-center gap-2">
                                    {exp.role}
                                </div>
                            </div>
                            <div className="flex flex-col items-start md:items-end gap-2 mt-4 md:mt-0">
                                <span className="inline-flex items-center gap-2 px-3 py-1 bg-raceRed text-white text-xs font-bold uppercase tracking-widest skew-x-[-12deg] shadow-lg">
                                    <span className="skew-x-[12deg] flex items-center gap-1"><Timer size={12}/> {exp.duration}</span>
                                </span>
                                <span className="text-slate-500 text-xs uppercase tracking-wider flex items-center gap-1">
                                    <MapPin size={12} /> {exp.location}
                                </span>
                            </div>
                        </div>

                        <ul className="space-y-3">
                            {exp.points.map((point, i) => (
                            <li key={i} className="text-slate-400 text-sm md:text-base flex items-start gap-3 group/item">
                                <ChevronRight size={16} className="text-raceRed mt-1 flex-shrink-0 group-hover/item:translate-x-1 transition-transform" />
                                <span className="leading-relaxed">{point}</span>
                            </li>
                            ))}
                        </ul>
                    </div>
                </div>
              </RevealOnScroll>
            </div>
          ))}

          {/* Education - The Starting Line */}
          <div className="relative pl-0 md:pl-24 mt-20">
              <div className="hidden md:block absolute left-0 top-0 z-10">
                 <RevealOnScroll delay={600} animation="scale">
                    <div className="w-[60px] h-[60px] bg-white text-black rounded-full flex items-center justify-center border-4 border-raceRed shadow-[0_0_20px_#ef4444] animate-pulse">
                        <span className="font-display text-xs font-bold">START</span>
                    </div>
                 </RevealOnScroll>
              </div>

              <RevealOnScroll delay={700} animation="fade-up">
                <div className="bg-slate-900 p-8 border border-slate-700 relative overflow-hidden rounded-r-xl group hover:border-white/30 transition-colors">
                    {/* Checkered Flag Background Pattern */}
                    <div className="absolute top-0 right-0 w-48 h-full opacity-5" style={{ backgroundImage: 'repeating-conic-gradient(#fff 0 90deg, transparent 0 180deg)', backgroundSize: '20px 20px' }}></div>
                    
                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-6">
                        <div>
                            <div className="text-xs font-mono text-raceRed mb-1 uppercase tracking-widest">Education & Training</div>
                            <h4 className="text-2xl font-display text-white uppercase tracking-wide">{EDUCATION.institute}</h4>
                            <p className="text-lg font-bold text-slate-300 mt-1">{EDUCATION.degree}</p>
                        </div>
                        <div className="text-left md:text-right">
                            <div className="text-slate-500 font-mono mb-1">{EDUCATION.duration}</div>
                            <div className="inline-block px-4 py-2 bg-slate-800 rounded border border-slate-700">
                                <span className="text-white text-lg font-display italic">CGPA: <span className="text-raceRed">{EDUCATION.cgpa}</span></span>
                            </div>
                        </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-slate-800">
                        <p className="text-sm text-slate-400 font-mono leading-relaxed">
                        <strong className="text-white uppercase mr-2">Core Modules:</strong> 
                        {EDUCATION.courses}
                        </p>
                    </div>
                </div>
              </RevealOnScroll>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;