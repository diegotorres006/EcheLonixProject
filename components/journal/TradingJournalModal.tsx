"use client";
import { useState, useEffect } from "react";
import { X, Image as ImageIcon, Loader2, Send, AlertCircle } from "lucide-react";
import { auth, db } from "@/lib/firebase"; 
import { collection, addDoc, doc, updateDoc, Timestamp } from "firebase/firestore";

interface TradingJournalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void;
  editingEntry?: any | null;
}

export default function TradingJournalModal({ isOpen, onClose, onUpdate, editingEntry }: TradingJournalModalProps) {
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    pair: "", direction: "BUY", pnl: "", comments: ""
  });

  const IMGBB_API_KEY = "7c48cbda72b0dbadc9aaed6a3d8a5d16";

  useEffect(() => {
    if (editingEntry) {
      setFormData({
        pair: editingEntry.pair,
        direction: editingEntry.direction,
        pnl: editingEntry.pnl.toString(),
        comments: editingEntry.comments || ""
      });
    } else {
      setFormData({ pair: "", direction: "BUY", pnl: "", comments: "" });
    }
    setError("");
    setImageFile(null);
  }, [editingEntry, isOpen]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.pair || !formData.pnl) {
      setError("Faltan campos obligatorios.");
      return;
    }

    setLoading(true);
    try {
      const user = auth.currentUser;
      if (!user) return;

      let finalImageUrl = editingEntry?.imageUrl || "";

      if (imageFile) {
        const imgData = new FormData();
        imgData.append("image", imageFile);
        
        const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, { 
          method: "POST", 
          body: imgData 
        });
        const resJson = await res.json();
        
        if (resJson.success) {
          finalImageUrl = resJson.data.url;
        }
      }

      const pnlValue = Number(formData.pnl);
      const statusCalc = pnlValue > 0 ? "WIN" : pnlValue < 0 ? "LOSS" : "BE";
      
      const payload = {
        pair: formData.pair.toUpperCase(),
        direction: formData.direction,
        status: statusCalc,
        pnl: pnlValue,
        comments: formData.comments,
        imageUrl: finalImageUrl,
        dateTime: editingEntry?.dateTime ? Timestamp.fromDate(new Date(editingEntry.dateTime)) : Timestamp.now()
      };

      if (editingEntry?.id) {
        await updateDoc(doc(db, "users", user.uid, "journal", editingEntry.id), payload);
      } else {
        await addDoc(collection(db, "users", user.uid, "journal"), payload);
      }

      onUpdate();
      onClose();
    } catch (err) {
      setError("Error al sincronizar con la nube.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-[#020617]/95 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="bg-[#0f172a] w-full max-w-xl border border-slate-800 rounded-[2rem] shadow-2xl overflow-hidden selection:bg-blue-500/30">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-[#0b1120]/50">
          <div>
            <h2 className="text-xl font-black text-white uppercase tracking-tighter">
              {editingEntry ? "Editar" : "Sincronizar"} <span className="text-blue-500">Operación</span>
            </h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full text-slate-500 transition-colors"><X size={20} /></button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {error && <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-xl text-xs font-bold flex items-center gap-3 animate-pulse"><AlertCircle size={16} /> {error}</div>}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Instrumento</label>
              <input type="text" placeholder="NAS100" className="w-full bg-[#020617] border border-slate-800 rounded-xl py-3.5 px-5 text-white font-bold text-sm outline-none focus:border-blue-500 transition-all" value={formData.pair} onChange={e => setFormData({...formData, pair: e.target.value})} />
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Dirección</label>
              <div className="flex bg-[#020617] p-1.5 rounded-xl border border-slate-800 h-[48px]">
                <button type="button" onClick={() => setFormData({...formData, direction: "BUY"})} className={`flex-1 py-2 rounded-lg text-[9px] font-black transition-all ${formData.direction === "BUY" ? "bg-blue-600 text-white shadow-lg" : "text-slate-600"}`}>BUY</button>
                <button type="button" onClick={() => setFormData({...formData, direction: "SELL"})} className={`flex-1 py-2 rounded-lg text-[9px] font-black transition-all ${formData.direction === "SELL" ? "bg-orange-600 text-white shadow-lg" : "text-slate-600"}`}>SELL</button>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Resultado NETO (USD)</label>
            <input type="number" step="any" placeholder="0.00" className="w-full bg-[#0b1120] border-2 border-slate-800 rounded-2xl py-4 px-6 text-white text-xl font-black outline-none focus:border-blue-600 transition-all" value={formData.pnl} onChange={e => setFormData({...formData, pnl: e.target.value})} />
          </div>

          <div className="space-y-1.5">
            <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Comentarios de Sesión</label>
            <textarea placeholder="Psicología, setup, errores..." className="w-full bg-[#020617] border border-slate-800 rounded-xl py-4 px-5 text-slate-300 text-xs h-20 resize-none outline-none focus:border-blue-500" value={formData.comments} onChange={e => setFormData({...formData, comments: e.target.value})} />
          </div>

          <div className="space-y-1.5">
            <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Evidencia Gráfica</label>
            <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-800 rounded-xl py-6 cursor-pointer hover:border-blue-500 hover:bg-blue-500/5 transition-all group">
              {imageFile ? (
                <span className="text-blue-400 font-black text-[9px] uppercase px-4 text-center">{imageFile.name}</span>
              ) : (
                <>
                  <ImageIcon className="text-slate-600 group-hover:text-blue-500" size={20} />
                  <span className="text-[9px] font-black text-slate-500 uppercase">Adjuntar Captura</span>
                </>
              )}
              <input type="file" hidden accept="image/*" onChange={e => e.target.files && setImageFile(e.target.files[0])} />
            </label>
          </div>

          <button disabled={loading} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-xl shadow-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50 text-[10px] uppercase tracking-widest">
            {loading ? <Loader2 className="animate-spin" size={16} /> : <><Send size={16} /> {editingEntry ? "ACTUALIZAR DATOS" : "Sincronizar Trade"}</>}
          </button>
        </form>
      </div>
    </div>
  );
}