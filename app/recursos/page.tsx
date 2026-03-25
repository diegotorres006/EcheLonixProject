"use client";
import React from "react";
import Link from "next/link";
import { 
  FileText, 
  Download, 
  PlayCircle, 
  Calculator, 
  Layout, 
  ExternalLink, 
  ChevronRight, 
  Info, 
  Library, 
  Lock, 
  ArrowRight 
} from "lucide-react";
import { useAuth } from "@/components/auth/AccessGuard";

export default function Recursos() {
  const { role } = useAuth();
  const isGuest = role === "guest";

  const recursos: any[] = [];

  return (
    <div className="p-4 md:p-8 space-y-10 bg-[#020617] min-h-screen font-sans selection:bg-blue-500/30">
      
      {isGuest && (
        <div className="bg-blue-600 p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 animate-in slide-in-from-top duration-500">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg text-white">
              <Lock size={18} />
            </div>
            <p className="text-white text-xs font-bold uppercase tracking-widest">
              Estás en modo explorador. Regístrate para descargar el material.
            </p>
          </div>
          <Link href="/register" className="bg-white text-blue-600 px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-50 transition-all flex items-center gap-2">
            CREAR CUENTA <ArrowRight size={14} />
          </Link>
        </div>
      )}

      <div className="bg-[#0f172a] p-8 md:p-12 rounded-[2.5rem] border border-slate-800 shadow-2xl relative overflow-hidden group">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full group-hover:bg-blue-600/20 transition-all duration-700"></div>
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3 text-blue-500 font-black uppercase tracking-[0.3em] text-[10px]">
            <Layout size={16} /> Biblioteca Echelonix
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter">
            RECURSOS <span className="text-blue-500">Y HERRAMIENTAS</span>
          </h1>
          <p className="text-slate-400 font-medium max-w-2xl leading-relaxed">
            Todo el material complementario para tu formación. Descarga guías, utiliza nuestras calculadoras y configura tu entorno de trabajo profesional.
          </p>
        </div>
      </div>

      {recursos.length === 0 ? (
        <div className="py-24 flex flex-col items-center justify-center text-center space-y-6 bg-[#0f172a]/20 border border-dashed border-slate-800 rounded-[3rem]">
          <div className="p-6 bg-slate-900 rounded-full text-slate-700">
            <Library size={48} />
          </div>
          <div className="space-y-2 max-w-sm">
            <h3 className="text-white font-bold text-xl uppercase tracking-tighter">Biblioteca en carga</h3>
            <p className="text-slate-500 text-sm font-medium leading-relaxed">
              Estamos organizando el material descargable. Muy pronto tendrás acceso a PDFs, plantillas y herramientas exclusivas.
            </p>
          </div>
          <div className="flex items-center gap-2 text-blue-500/50 text-[10px] font-black uppercase tracking-[0.2em]">
            <Info size={14} /> Contenido en preparación
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-12">
          {/* Mapeo de recursos aquí */}
        </div>
      )}

      <div className={`bg-[#0f172a] border border-slate-800 rounded-[2.5rem] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-2xl ${isGuest ? 'border-amber-500/20' : ''}`}>
        <div className="flex items-center gap-6 z-10">
          <div className={`p-5 rounded-3xl border shadow-lg ${isGuest ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 shadow-emerald-900/10'}`}>
            {isGuest ? <Lock size={32} /> : <PlayCircle size={32} />}
          </div>
          <div>
            <h3 className="text-white font-bold text-xl uppercase tracking-tighter">Mentorías Grabadas</h3>
            <p className="text-slate-500 text-sm font-medium">
              {isGuest ? 'Sección exclusiva para miembros oficiales de la academia.' : 'Repasa todas las sesiones en vivo y análisis institucionales.'}
            </p>
          </div>
        </div>
        
        <Link 
          href={isGuest ? "/register" : "/recursos/mentorias"}
          className={`font-black px-10 py-5 rounded-2xl transition-all flex items-center gap-3 shadow-xl active:scale-95 z-10 whitespace-nowrap text-sm uppercase tracking-widest ${isGuest ? 'bg-amber-600 hover:bg-amber-500 shadow-amber-900/20' : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/10'} text-white`}
        >
          {isGuest ? 'DESBLOQUEAR ACCESO' : 'SALA DE REPLAY'} <ChevronRight size={18} />
        </Link>
        
        <div className={`absolute -left-12 -bottom-12 w-48 h-48 blur-3xl rounded-full ${isGuest ? 'bg-amber-500/5' : 'bg-emerald-500/5'}`}></div>
      </div>
    </div>
  );
}