"use client";
import { Zap, ShieldCheck } from "lucide-react";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen bg-[#020617] font-sans selection:bg-blue-500/30">
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-16 overflow-hidden border-r border-slate-800/50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.1),transparent)]"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-16">
            <img src="/log.jpg" alt="Logo" className="w-14 h-14 rounded-2xl shadow-2xl border border-blue-500/20" />
            <div>
              <h1 className="text-3xl font-black text-white tracking-tighter uppercase leading-none">ECHELONIX</h1>
              <span className="text-[10px] font-bold text-blue-500 tracking-[0.4em] uppercase">Elite Academy</span>
            </div>
          </div>
          <div className="space-y-6 max-w-lg">
            <h2 className="text-6xl font-black text-white leading-[0.95] tracking-tighter">
              Opera con <span className="text-blue-500">lógica</span>,<br /> 
              no con <span className="text-slate-500">emociones.</span>
            </h2>
            <p className="text-slate-400 text-lg font-medium leading-relaxed">
              La terminal de trading más avanzada para traders que buscan consistencia estadística y gestión de riesgo institucional.
            </p>
          </div>
        </div>
        <div className="relative z-10 grid grid-cols-2 gap-6">
          <div className="bg-[#0f172a]/40 border border-slate-800/60 p-6 rounded-2xl backdrop-blur-md group hover:border-blue-500/40 transition-all">
            <Zap className="text-blue-500 mb-3" size={28} />
            <h4 className="text-slate-200 font-bold text-sm uppercase tracking-widest">Ejecución Pro</h4>
            <p className="text-slate-500 text-xs mt-1">Bitácora en tiempo real vinculada a tu capital inicial.</p>
          </div>
          <div className="bg-[#0f172a]/40 border border-slate-800/60 p-6 rounded-2xl backdrop-blur-md group hover:border-emerald-500/40 transition-all">
            <ShieldCheck className="text-emerald-500 mb-3" size={28} />
            <h4 className="text-slate-200 font-bold text-sm uppercase tracking-widest">Seguridad</h4>
            <p className="text-slate-500 text-xs mt-1">Protección de datos bajo cifrado AES-256 de nivel militar.</p>
          </div>
        </div>
      </div>
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 bg-[#020617] relative">
        <div className="w-full max-w-[420px] relative z-10">
          {children}
        </div>
      </div>
    </div>
  );
}