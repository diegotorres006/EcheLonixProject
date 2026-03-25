"use client";
import Link from "next/link";
import { Zap, ArrowRight, LineChart } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-32 px-6 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-indigo-600/5 blur-[100px] rounded-full"></div>
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-full mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Zap size={14} className="text-blue-500" />
          <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">Nueva terminal v2.0 disponible</span>
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
          EL TRADING NO ES AZAR,<br />
          ES <span className="text-blue-600">ESTADÍSTICA.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
          Domina los mercados financieros con la metodología institucional de Echelonix. Gestión de riesgo proactiva y psicología de élite.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/register" className="w-full sm:w-auto bg-white text-black px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all flex items-center justify-center gap-3 shadow-2xl group">
            Comenzar Ahora <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/dashboard?guest=true" className="w-full sm:w-auto bg-[#0f172a] border border-slate-800 text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center gap-3">
            Explorar Academia
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-24 relative px-4">
        <div className="bg-[#0f172a] border border-slate-800 rounded-[2.5rem] p-4 shadow-[0_0_100px_rgba(59,130,246,0.1)] relative group">
          <div className="bg-[#020617] rounded-[2rem] h-[300px] md:h-[500px] overflow-hidden border border-slate-800 flex items-center justify-center relative">
             <div className="flex flex-col items-center gap-4 opacity-20">
               <LineChart size={64} />
               <span className="font-black text-xs uppercase tracking-[0.5em]">Terminal Interface Preview</span>
             </div>
             <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 1000 400">
               <path d="M0,350 Q250,300 400,200 T800,150 T1000,50" fill="none" stroke="#3b82f6" strokeWidth="4" />
             </svg>
          </div>
        </div>
      </div>
    </section>
  );
}