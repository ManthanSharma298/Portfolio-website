import React from 'react';
import { PROFILE } from '../constants';
import { Mail, Linkedin, MapPin, Gauge, Zap, Trophy, ArrowRight, ChevronDown } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

const Hero: React.FC = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center pt-24 pb-10 px-4 relative overflow-hidden bg-carbon perspective-1000">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        {/* Moving Grid Floor (Road Effect) */}
        <div className="absolute bottom-0 w-full h-2/3 bg-[linear-gradient(to_bottom,transparent_0%,rgba(20,20,20,1)_100%)]">
           <div className="w-full h-full absolute inset-0 opacity-20 animate-grid-move" 
                style={{ 
                  backgroundImage: 'linear-gradient(0deg, transparent 24%, #333 25%, #333 26%, transparent 27%, transparent 74%, #333 75%, #333 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, #333 25%, #333 26%, transparent 27%, transparent 74%, #333 75%, #333 76%, transparent 77%, transparent)',
                  backgroundSize: '60px 60px',
                  transform: 'perspective(500px) rotateX(60deg) scale(2)'
                }}>
           </div>
        </div>

        {/* Spotlights */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-raceRed/10 blur-[120px] rounded-full pointer-events-none mix-blend-screen"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none mix-blend-screen"></div>
      </div>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Text Engine */}
        <div className="order-2 lg:order-1 space-y-8">
          <RevealOnScroll animation="slide-in-left">
            <div className="flex items-center gap-3 mb-2">
              <div className="flex gap-1">
                  <div className="w-1.5 h-6 bg-raceRed skew-x-[-20deg]"></div>
                  <div className="w-1.5 h-6 bg-raceRed skew-x-[-20deg] opacity-60"></div>
                  <div className="w-1.5 h-6 bg-raceRed skew-x-[-20deg] opacity-30"></div>
              </div>
              <span className="text-raceRed font-display tracking-[0.2em] uppercase text-sm animate-pulse">System Ready</span>
            </div>
          </RevealOnScroll>
          
          <RevealOnScroll delay={200}>
            <h1 className="text-6xl md:text-8xl font-display text-white uppercase italic leading-[0.85] tracking-tighter drop-shadow-2xl">
              Full <br/>
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-raceRed via-orange-500 to-raceRed bg-[length:200%_auto] animate-[gradient_3s_linear_infinite]">
                Throttle
                <span className="absolute inset-0 text-stroke-white opacity-20" aria-hidden="true">Throttle</span>
              </span> <br/>
              Backend.
            </h1>
          </RevealOnScroll>
          
          <RevealOnScroll delay={400} animation="fade-up">
            <div className="p-8 bg-white/5 backdrop-blur-md border-l-4 border-raceRed -skew-x-6 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] group hover:bg-white/10 transition-colors duration-500">
              <p className="text-lg md:text-xl text-slate-300 font-light skew-x-6 leading-relaxed">
                <strong className="text-white font-bold text-2xl block mb-3 font-display italic tracking-wide">
                  DRIVER: <span className="text-raceRed">{PROFILE.name}</span>
                </strong> 
                {PROFILE.about}
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={600} className="flex flex-wrap gap-4 pt-4">
            <a 
              href={`mailto:${PROFILE.email}`} 
              className="group relative px-8 py-4 bg-raceRed text-white font-display uppercase tracking-wider -skew-x-12 overflow-hidden shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:shadow-[0_0_40px_rgba(239,68,68,0.6)] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 skew-x-12"></div>
              <div className="skew-x-12 flex items-center gap-3 relative z-10">
                <Mail size={20} /> Ignite Contact <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16}/>
              </div>
            </a>
            <a 
              href={`https://${PROFILE.linkedin}`} 
              target="_blank" 
              rel="noreferrer"
              className="group relative px-8 py-4 bg-transparent border border-white/30 text-white font-display uppercase tracking-wider -skew-x-12 hover:bg-white hover:text-carbon transition-all duration-300 hover:-translate-y-1"
            >
              <div className="skew-x-12 flex items-center gap-2">
                <Linkedin size={20} /> LinkedIn
              </div>
            </a>
          </RevealOnScroll>

          <RevealOnScroll delay={800} className="flex items-center gap-8 text-slate-500 font-mono text-xs uppercase tracking-widest pt-8 border-t border-white/10">
            <div className="flex items-center gap-2 group cursor-default">
               <div className="p-1.5 bg-raceRed/10 rounded-full group-hover:bg-raceRed/20 transition-colors">
                 <MapPin size={14} className="text-raceRed" />
               </div>
               {PROFILE.location}
            </div>
            <div className="flex items-center gap-2 group cursor-default">
               <div className="p-1.5 bg-raceRed/10 rounded-full group-hover:bg-raceRed/20 transition-colors">
                 <Gauge size={14} className="text-raceRed" />
               </div>
               High Performance Systems
            </div>
          </RevealOnScroll>
        </div>

        {/* Visual Engine (Profile) */}
        <RevealOnScroll delay={400} animation="scale" className="order-1 lg:order-2 flex justify-center lg:justify-end relative perspective-[1000px]">
          <div className="relative w-72 h-72 md:w-[450px] md:h-[450px] transform transition-transform duration-700 hover:rotate-y-6 hover:rotate-x-6 preserve-3d">
            
            {/* Background Spinning Rims */}
            <div className="absolute inset-0 rounded-full border-[2px] border-slate-800 z-0 bg-black/40 backdrop-blur-sm"></div>
            <div className="absolute -inset-4 rounded-full border border-slate-700/50 border-dashed animate-[spin_20s_linear_infinite] z-0"></div>
            <div className="absolute -inset-12 rounded-full border border-slate-800/30 opacity-50 animate-[spin_15s_linear_infinite_reverse] z-0"></div>

            {/* Profile Image - z-index 10 */}
            <div className="absolute inset-4 rounded-full overflow-hidden border-4 border-slate-800 bg-slate-900 relative z-10 shadow-[0_0_50px_rgba(0,0,0,0.8)] group">
              <div className="absolute inset-0 bg-raceRed/10 mix-blend-overlay z-20 group-hover:opacity-0 transition-opacity duration-500"></div>
              <img 
                src={PROFILE.avatarUrl}
                alt={PROFILE.name} 
                className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
              />
            </div>

            {/* Floating Spec Cards - Positioning Fixed */}
            {/* Card 1: Top Right */}
            <div className="hidden md:block absolute top-0 -right-4 md:right-0 z-[60] hover:scale-110 transition-transform cursor-default">
                <div className="bg-slate-900/90 backdrop-blur-xl border border-white/10 p-4 -skew-x-12 shadow-[8px_8px_0px_#ef4444] animate-[bounce_3s_infinite]">
                    <div className="skew-x-12 flex items-center gap-3">
                        <div className="p-2 bg-yellow-500/20 rounded shadow-[0_0_10px_rgba(234,179,8,0.3)]">
                             <Zap className="text-yellow-400" size={20} />
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Focus</div>
                          <div className="text-base font-bold text-white font-display italic">System Arch.</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Card 2: Bottom Left */}
            <div className="hidden md:block absolute bottom-8 -left-4 md:left-0 z-[60] hover:scale-110 transition-transform cursor-default">
                <div className="bg-slate-900/90 backdrop-blur-xl border border-white/10 p-4 -skew-x-12 shadow-[8px_8px_0px_#00ADD8] animate-[bounce_4s_infinite]">
                    <div className="skew-x-12 flex items-center gap-3">
                        <div className="p-2 bg-primary/20 rounded shadow-[0_0_10px_rgba(6,182,212,0.3)]">
                            <Trophy className="text-primary" size={20} />
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Role</div>
                          <div className="text-base font-bold text-white font-display italic">Backend Pro</div>
                        </div>
                    </div>
                </div>
            </div>
            
          </div>
        </RevealOnScroll>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-500">
         <ChevronDown size={24} />
      </div>
    </section>
  );
};

export default Hero;