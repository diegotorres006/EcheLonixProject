"use client";
import { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Trash2, TrendingUp, TrendingDown, Minus } from "lucide-react";

interface TradeActionCellProps {
  post: any;
  user: any;
  isAdmin: boolean;
  onDelete: (id: string) => void;
}

export default function TradeActionCell({ post, user, isAdmin, onDelete }: TradeActionCellProps) {
  const [isUpdating, setIsUpdating] = useState(false);
  const isAuthor = post.authorId === user?.uid;
  const canEdit = isAdmin || isAuthor;

  const updateStatus = async (status: string) => {
    if (!canEdit) return;
    setIsUpdating(true);
    try {
      await updateDoc(doc(db, "entradas", post.id), { status });
    } catch (error) {
      console.error(error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="flex items-center justify-end gap-3">
      <div className="min-w-[70px] flex justify-end">
        {post.status === 'TP' && <span className="text-[9px] font-black text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20 uppercase tracking-widest shadow-[0_0_10px_rgba(52,211,153,0.1)]">+ PROFIT</span>}
        {post.status === 'SL' && <span className="text-[9px] font-black text-rose-400 bg-rose-500/10 px-2 py-1 rounded-md border border-rose-500/20 uppercase tracking-widest shadow-[0_0_10px_rgba(244,63,94,0.1)]">- LOSS</span>}
        {post.status === 'BE' && <span className="text-[9px] font-black text-slate-400 bg-slate-800/80 px-2 py-1 rounded-md border border-slate-700 uppercase tracking-widest">= B.E</span>}
        {!post.status && <span className="text-[9px] font-black text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded-md border border-cyan-500/20 uppercase tracking-widest">ACTIVA</span>}
      </div>

      {canEdit ? (
        <div className="flex items-center gap-0.5 bg-[#020617] p-1 rounded-lg border border-slate-800/80 shadow-inner">
          <button 
            onClick={() => updateStatus('TP')} 
            disabled={isUpdating} 
            title="Take Profit"
            className="p-1.5 hover:bg-emerald-500/20 text-slate-600 hover:text-emerald-400 rounded-md transition-all disabled:opacity-50"
          >
            <TrendingUp size={14} strokeWidth={3} />
          </button>
          <button 
            onClick={() => updateStatus('BE')} 
            disabled={isUpdating} 
            title="Break Even"
            className="p-1.5 hover:bg-slate-800 text-slate-600 hover:text-slate-300 rounded-md transition-all disabled:opacity-50"
          >
            <Minus size={14} strokeWidth={3} />
          </button>
          <button 
            onClick={() => updateStatus('SL')} 
            disabled={isUpdating} 
            title="Stop Loss"
            className="p-1.5 hover:bg-rose-500/20 text-slate-600 hover:text-rose-400 rounded-md transition-all disabled:opacity-50"
          >
            <TrendingDown size={14} strokeWidth={3} />
          </button>
        </div>
      ) : (
        <div className="w-[90px]"></div>
      )}

      {canEdit && (
        <button 
          onClick={() => onDelete(post.id)} 
          className="text-slate-600 hover:text-rose-500 transition-colors p-2 hover:bg-rose-500/10 rounded-lg opacity-0 group-hover:opacity-100 shrink-0"
        >
          <Trash2 size={16} />
        </button>
      )}
    </div>
  );
}