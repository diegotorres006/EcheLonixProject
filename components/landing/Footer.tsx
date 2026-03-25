"use client";
import { Globe, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-20 px-6 border-t border-slate-800/50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex items-center gap-3">
            <img src="/log.jpg" alt="Logo" className="w-8 h-8 rounded-lg" />
            <span className="font-black text-lg tracking-tighter text-white">ECHELONIX</span>
          </div>
          <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">© 2026 Echelonix Elite Academy. Todos los derechos reservados.</p>
        </div>
        
        <div className="flex flex-col items-center md:items-end gap-6">
          <div className="flex items-center gap-4">
            <a href="https://instagram.com/eche.lonix" target="_blank" className="p-3 bg-slate-900 rounded-xl hover:text-pink-500 transition-colors"><Globe size={20} /></a>
            <a href="https://wa.me/593999734486" target="_blank" className="p-3 bg-slate-900 rounded-xl hover:text-emerald-400 transition-colors"><MessageCircle size={20} /></a>
          </div>
          <div className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
            <a href="#" className="hover:text-blue-500 transition-colors">Términos y Condiciones</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Privacidad</a>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-12 text-center border-t border-slate-800/50 pt-12">
        <p className="text-[9px] text-slate-700 font-bold uppercase tracking-[0.3em] leading-loose max-w-4xl mx-auto">
          Advertencia de Riesgo: El trading conlleva un alto nivel de riesgo. Antes de invertir, considere sus objetivos.
        </p>
      </div>
    </footer>
  );
}