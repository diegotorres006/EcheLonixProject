"use client";
import { useEffect, useState } from "react";
import { TrendingUp, Loader2, Info } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, limit, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import ConfirmModal from "@/components/ui/ConfirmModal";
import AddEntrada from "./AddEntrada";
import TradeActionCell from "../TradeActionCell";

interface EntradasTableProps {
  user: any;
  isAdmin: boolean;
  isPaid: boolean;
  isGuest: boolean;
}

export default function EntradasTable({ user, isAdmin, isPaid, isGuest }: EntradasTableProps) {
  const [entradas, setEntradas] = useState<any[]>([]);
  const [loadingEntradas, setLoadingEntradas] = useState(true);

  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [postToDeleteId, setPostToDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "entradas"), orderBy("createdAt", "desc"), limit(20));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setEntradas(docs);
      setLoadingEntradas(false);
    });
    return () => unsubscribe();
  }, []);

  const handleDeleteClick = (postId: string) => {
    setPostToDeleteId(postId);
    setIsConfirmModalOpen(true);
  };

  const confirmDeletePost = async () => {
    if (!postToDeleteId) return;
    setIsDeleting(true);
    try {
      await deleteDoc(doc(db, "entradas", postToDeleteId));
      setIsConfirmModalOpen(false);
      setPostToDeleteId(null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <ConfirmModal 
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={confirmDeletePost}
        title="Eliminar Entrada"
        message="¿Estás seguro de que deseas eliminar este análisis? Esta acción es irreversible."
        loading={isDeleting}
      />

      <div className="bg-[#0f172a] rounded-3xl border border-slate-800 shadow-xl overflow-hidden w-full overflow-x-auto">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-800/20 min-w-[700px]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500"><TrendingUp size={20} /></div>
            <h2 className="font-black text-white text-sm uppercase tracking-wider">Entradas de la Comunidad</h2>
          </div>
        </div>
        
        <div className="p-8 min-w-[700px]">
          <AddEntrada user={user} isPaid={isPaid} isGuest={isGuest} />

          <div className="w-full">
            {loadingEntradas ? (
              <div className="text-center py-12"><Loader2 className="animate-spin mx-auto text-cyan-500" /></div>
            ) : entradas.length > 0 ? (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    <th className="pb-4 pl-2">Trader</th>
                    <th className="pb-4">Activo</th>
                    <th className="pb-4">Entrada</th>
                    <th className="pb-4 text-rose-500">Stop Loss</th>
                    <th className="pb-4 text-emerald-500">Take Profit</th>
                    <th className="pb-4 text-right pr-2">Resultado / Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {entradas.map((post) => (
                    <tr key={post.id} className="border-b border-slate-800/30 hover:bg-slate-800/10 transition-colors group">
                      <td className="py-4 pl-2">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-blue-500 font-black text-xs">
                            {post.authorName?.charAt(0)}
                          </div>
                          <div>
                            <p className="text-white font-bold text-xs">{post.authorName}</p>
                            <p className="text-[8px] text-slate-500 font-black uppercase tracking-widest">
                               {post.createdAt?.toDate().toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-sm font-black text-white">{post.pair}</td>
                      <td className="py-4 text-sm font-bold text-slate-300">{post.price}</td>
                      <td className="py-4 text-sm font-bold text-rose-400">{post.sl}</td>
                      <td className="py-4 text-sm font-bold text-emerald-400">{post.tp}</td>
                      <td className="py-4 text-right pr-2">
                         <TradeActionCell 
                           post={post} 
                           user={user} 
                           isAdmin={isAdmin} 
                           onDelete={handleDeleteClick} 
                         />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto text-slate-600"><Info size={30} /></div>
                <div><h4 className="text-white font-bold">No hay entradas recientes</h4><p className="text-slate-500 text-xs mt-1">Sé el primero en compartir tu análisis institucional.</p></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}