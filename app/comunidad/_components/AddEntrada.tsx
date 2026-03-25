"use client";
import { useState } from "react";
import { Plus, X, Loader2, Send } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

interface AddEntradaProps {
  user: any;
  isPaid: boolean;
  isGuest: boolean;
}

export default function AddEntrada({ user, isPaid, isGuest }: AddEntradaProps) {
  const [showForm, setShowForm] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [pair, setPair] = useState("");
  const [price, setPrice] = useState("");
  const [sl, setSl] = useState("");
  const [tp, setTp] = useState("");

  const publishAnalysis = async () => {
    if (!pair.trim() || !price.trim() || !sl.trim() || !tp.trim()) return;
    if (!user && !isGuest) return;

    setIsPublishing(true);
    try {
      await addDoc(collection(db, "entradas"), {
        pair: pair.toUpperCase(),
        price,
        sl,
        tp,
        authorName: user?.displayName || "Trader Echelonix",
        authorId: user?.uid || "guest",
        createdAt: serverTimestamp(),
      });

      setPair("");
      setPrice("");
      setSl("");
      setTp("");
      setShowForm(false);
    } catch (error) {
      console.error(error);
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="flex flex-col items-end w-full">
      <button 
        onClick={() => setShowForm(!showForm)}
        className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 mb-6 shadow-lg shadow-blue-900/20"
      >
        {showForm ? <X size={14} /> : <Plus size={14} />} {showForm ? "Cancelar" : "Publicar Entrada"}
      </button>

      {showForm && (
        <div className="w-full mb-10 p-6 bg-slate-900/50 border border-slate-800 rounded-2xl animate-in slide-in-from-top-4 duration-300">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <input 
              type="text"
              value={pair}
              onChange={(e) => setPair(e.target.value)}
              placeholder="Par (ej. EURUSD)" 
              className="w-full bg-[#020617] border border-slate-800 rounded-xl px-4 py-3 outline-none text-slate-300 text-sm placeholder:text-slate-700 font-bold uppercase"
            />
            <input 
              type="text"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Precio Entrada" 
              className="w-full bg-[#020617] border border-slate-800 rounded-xl px-4 py-3 outline-none text-slate-300 text-sm placeholder:text-slate-700 font-bold"
            />
            <input 
              type="text"
              value={sl}
              onChange={(e) => setSl(e.target.value)}
              placeholder="Stop Loss (SL)" 
              className="w-full bg-[#020617] border border-slate-800 rounded-xl px-4 py-3 outline-none text-rose-400 text-sm placeholder:text-slate-700 font-bold"
            />
            <input 
              type="text"
              value={tp}
              onChange={(e) => setTp(e.target.value)}
              placeholder="Take Profit (TP)" 
              className="w-full bg-[#020617] border border-slate-800 rounded-xl px-4 py-3 outline-none text-emerald-400 text-sm placeholder:text-slate-700 font-bold"
            />
          </div>
          
          <div className="flex items-center justify-end border-t border-slate-800 pt-4">
            <button 
              onClick={publishAnalysis} 
              disabled={isPublishing || !pair || !price || !sl || !tp} 
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 shadow-lg shadow-blue-900/20"
            >
              {isPublishing ? <Loader2 className="animate-spin w-4 h-4" /> : <><Send size={14} /> PUBLICAR AHORA</>}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}