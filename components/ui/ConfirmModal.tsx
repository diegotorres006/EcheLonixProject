"use client";
import { AlertTriangle, Loader2 } from "lucide-react";

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  loading?: boolean;
}

export default function ConfirmModal({ isOpen, onClose, onConfirm, title, message, loading }: ConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-[#020617]/95 backdrop-blur-md p-4 font-sans animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-[#0f172a] border border-slate-800 rounded-2xl shadow-[0_0_50px_rgba(244,63,94,0.1)] overflow-hidden">
        
        {/* Cabecera con icono de advertencia Prop Firm */}
        <div className="p-8 pb-0 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-rose-500/10 rounded-full flex items-center justify-center mb-5 border border-rose-500/20 shadow-xl shadow-rose-950/30">
            <AlertTriangle className="w-8 h-8 text-rose-500" />
          </div>
          <h3 className="text-xl font-black text-slate-100 uppercase tracking-tight">{title}</h3>
          <p className="text-slate-400 text-sm mt-2 leading-relaxed font-medium">{message}</p>
        </div>

        {/* Botones de acción elegantes */}
        <div className="p-8 flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3.5 rounded-xl transition-all"
          >
            CANCELAR
          </button>
          <button 
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 bg-rose-600 hover:bg-rose-500 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-rose-900/40 flex justify-center items-center"
          >
            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : "ELIMINAR"}
          </button>
        </div>
      </div>
    </div>
  );
}