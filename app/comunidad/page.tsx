"use client";
import { Suspense } from "react";
import { Users, MessageSquare, ExternalLink, Shield, ChevronRight, Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/components/auth/AccessGuard";
import TopTraders from "./_components/TopTraders";
import EntradasTable from "./_components/EntradasTable";

function ComunidadContent() {
  const { role, user } = useAuth();
  const isAdmin = role === "admin";
  const isPaid = role === "pro" || isAdmin;

  const searchParams = useSearchParams();
  const isGuest = searchParams.get("guest") === "true";

  return (
    <div className="p-4 md:p-8 space-y-8 bg-[#020617] min-h-screen font-sans selection:bg-blue-500/30">
      
      <div className="bg-[#0f172a] p-8 md:p-10 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Users size={200} />
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3 text-blue-500 font-black uppercase tracking-[0.3em] text-[10px]">
            <Users size={16} /> Hub de Echelonix
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter">
            COMUNIDAD <span className="text-blue-500">DE ÉLITE</span>
          </h1>
          <p className="text-slate-400 font-medium max-w-2xl leading-relaxed">
            Conéctate con otros traders, comparte tus entradas y escala posiciones en el ranking oficial de la academia.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link 
              href={isGuest ? "/comunidad/chat?guest=true" : "/comunidad/chat"} 
              className="bg-[#0f172a] border border-slate-800 p-8 rounded-3xl flex items-center justify-between group hover:border-blue-500/50 transition-all shadow-xl active:scale-[0.99]"
            >
              <div className="flex items-center gap-6">
                <div className="bg-blue-600 p-5 rounded-2xl text-white shadow-lg shadow-blue-900/20 group-hover:scale-110 transition-transform">
                  <MessageSquare size={32} />
                </div>
                <div>
                  <h3 className="text-white text-xl font-black uppercase tracking-tight">Chat de Eche</h3>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Mensajería en tiempo real</p>
                </div>
              </div>
              <div className="hidden md:flex items-center gap-2 text-blue-500 text-xs font-black tracking-widest bg-blue-500/5 px-4 py-2 rounded-xl border border-blue-500/10">
                ABRIR CHAT <ChevronRight size={14} />
              </div>
            </Link>

            <a 
              href="https://wa.me/593999734486?text=Hola,%20soy%20miembro%20de%20la%20academia%20y%20vengo%20desde%20la%20sección%20Comunidad." 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0f172a] border border-slate-800 p-8 rounded-3xl flex items-center justify-between group hover:border-emerald-500/50 transition-all shadow-xl active:scale-[0.99]"
            >
              <div className="flex items-center gap-6">
                <div className="bg-emerald-600 p-5 rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform">
                  <MessageSquare size={32} />
                </div>
                <div>
                  <h3 className="text-white text-xl font-black uppercase tracking-tight">Soporte VIP</h3>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Contacto directo mentor</p>
                </div>
              </div>
              <div className="hidden md:flex items-center gap-2 text-emerald-500 text-xs font-black tracking-widest bg-emerald-500/5 px-4 py-2 rounded-xl border border-emerald-500/10">
                WHATSAPP <ExternalLink size={14} />
              </div>
            </a>
          </div>

          <EntradasTable user={user} isAdmin={isAdmin} isPaid={isPaid} isGuest={isGuest} />
          
        </div>

        <div className="space-y-8">
          <TopTraders isGuest={isGuest} />

          <div className="bg-[#0f172a] rounded-3xl border border-slate-800 shadow-xl overflow-hidden p-8 space-y-6">
            <div className="flex items-center gap-3 text-rose-500">
              <Shield size={20} />
              <h2 className="font-black text-white text-sm uppercase tracking-wider">Normas de Eche</h2>
            </div>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
                <p className="text-xs text-slate-400 font-medium leading-relaxed">Respeto absoluto hacia todos los miembros de la academia.</p>
              </li>
              <li className="flex gap-3 items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
                <p className="text-xs text-slate-400 font-medium leading-relaxed">No se permite spam de servicios externos ni enlaces de afiliados.</p>
              </li>
              <li className="flex gap-3 items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
                <p className="text-xs text-slate-400 font-medium leading-relaxed">Comparte análisis constructivos y basados en la estrategia de Echelonix.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Comunidad() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-500 w-12 h-12" />
      </div>
    }>
      <ComunidadContent />
    </Suspense>
  );
}