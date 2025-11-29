import React from 'react';
import { PROJECTS } from '../constants';
import { ArrowUpRight, Cog, Layers, Github } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-4 bg-gunmetal relative transition-colors duration-300 overflow-hidden">
      {/* Mesh Gradient Background */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-carbon to-transparent opacity-80 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <RevealOnScroll className="mb-20 flex flex-col md:flex-row md:items-end gap-6">
          <h2 className="text-5xl md:text-7xl font-display text-white uppercase italic tracking-tighter drop-shadow-2xl">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">Garage</span>
          </h2>
          <div className="h-1 flex-1 bg-gradient-to-r from-raceRed to-transparent mb-6 opacity-50"></div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PROJECTS.map((project, index) => (
            <RevealOnScroll key={index} delay={index * 150} animation="fade-up" className="h-full">
                <a 
                href={project.link} 
                target="_blank" 
                rel="noreferrer"
                className="group block relative h-full perspective-1000"
                >
                {/* Card Container with 3D Transform */}
                <div className="h-full bg-slate-900 relative overflow-hidden transition-all duration-500 transform group-hover:-translate-y-2 group-hover:rotate-x-2 border-t-4 border-slate-700 group-hover:border-raceRed shadow-xl group-hover:shadow-[0_20px_50px_rgba(239,68,68,0.15)]">
                    
                    {/* Metallic Shine Effect */}
                    <div className="absolute top-0 left-[-150%] w-[100%] h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-25deg] group-hover:left-[200%] transition-all duration-1000 ease-in-out z-20"></div>

                    {/* Holographic Grid Overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>

                    <div className="p-8 flex flex-col h-full relative z-10">
                        {/* Header */}
                        <div className="flex justify-between items-start mb-8">
                            <div className="w-12 h-12 bg-slate-800 flex items-center justify-center border border-slate-600 rounded-lg group-hover:bg-raceRed group-hover:border-raceRed transition-colors duration-300 shadow-lg">
                                <Layers className="text-slate-400 group-hover:text-white" size={24} />
                            </div>
                            <div className="flex items-center gap-2 text-xs font-mono text-raceRed bg-raceRed/10 px-3 py-1 rounded-full border border-raceRed/20 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                                TEST DRIVE <ArrowUpRight size={14} />
                            </div>
                        </div>

                        <h3 className="text-2xl font-display text-white uppercase italic mb-4 group-hover:text-raceRed transition-colors tracking-wide leading-none">
                            {project.title}
                        </h3>

                        <div className="flex flex-wrap gap-2 mb-8">
                            {project.tech.map(t => (
                                <span key={t} className="px-2 py-1 bg-black/40 text-slate-300 text-[10px] font-mono uppercase tracking-wider border border-slate-700/50 rounded-sm">
                                {t}
                                </span>
                            ))}
                        </div>

                        <div className="space-y-3 mt-auto">
                            {project.description.slice(0, 2).map((desc, i) => (
                                <div key={i} className="flex gap-3 group/text">
                                    <Cog size={14} className="text-slate-600 mt-1 flex-shrink-0 group-hover/text:animate-spin" />
                                    <p className="text-sm text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">{desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bottom Stats Bar */}
                    <div className="bg-black/80 backdrop-blur p-3 flex justify-between items-center px-8 border-t border-slate-800 relative z-20">
                        <div className="text-[10px] text-slate-500 font-mono flex items-center gap-2">
                            <Github size={12} />
                            <span>MODEL-{2024 - index}</span>
                        </div>
                        <div className="flex gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500/50"></div>
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500/20"></div>
                        </div>
                    </div>
                </div>
                </a>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;