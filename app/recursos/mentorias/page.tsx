"use client";
import React from "react";import { ArrowLeft, Video, Info } from "lucide-react";
import Link from "next/link";
import MentoriasList from "@/components/mentorship/MentoriasList";

export default function MentoriasPage() {
  return (
    <div className="p-4 md:p-8 space-y-10 bg-[#020617] min-h-screen font-sans selection:bg-emerald-500/30">
      
      <div className="bg-[#0f172a] p-8 md:p-12 rounded-[2.5rem] border border-slate-800 shadow-2xl relative overflow-hidden group">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-600/10 blur-[100px] rounded-full group-hover:bg-emerald-600/20 transition-all duration-700"></div>
        
        <div className="relative z-10 space-y-6">
          <Link 
            href="/recursos" 
            className="inline-flex items-center gap-2 text-slate-500 hover:text-emerald-500 font-bold text-[10px] uppercase tracking-widest transition-colors group/link"
          >
            <ArrowLeft size={14} className="group-hover/link:-translate-x-1 transition-transform" /> Volver a Recursos
          </Link>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-emerald-500 font-black uppercase tracking-[0.3em] text-[10px]">
              <Video size={16} /> Mentorías Grabadas
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter">
              SALA DE <span className="text-emerald-500">REPLAY</span>
            </h1>
            <p className="text-slate-400 font-medium max-w-2xl leading-relaxed">
              Repasa todas las sesiones en vivo, análisis de mercado y clases magistrales. La repetición es la madre de la retención en el trading.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-emerald-500/5 border border-emerald-500/10 p-6 rounded-3xl flex flex-col md:flex-row items-center gap-6">
        <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-500">
          <Info size={24} />
        </div>
        <p className="text-emerald-500/80 text-sm font-medium leading-relaxed text-center md:text-left">
          Las mentorías se suben 24 horas después de la sesión en vivo. Si no encuentras una clase reciente, por favor espera el proceso de renderizado.
        </p>
      </div>

      <MentoriasList />

      <div className="py-12 text-center opacity-20">
        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500">Echelonix Elite Academy • Sistema de Replay v2.0</p>
      </div>
    </div>
  );
}