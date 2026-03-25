"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, getDocs, deleteDoc, doc } from "firebase/firestore";
import { 
  ArrowLeft, 
  Plus, 
  Trash2, 
  Edit3, 
  Loader2, 
  Calendar, 
  Image as ImageIcon, 
  ExternalLink, 
  TrendingUp, 
  TrendingDown,
  Calendar as CalendarIcon 
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AccessGuard";
import TradingJournalModal from "@/components/journal/TradingJournalModal";
import ConfirmModal from "@/components/ui/ConfirmModal";

export default function BitacoraPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  
  const [trades, setTrades] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTrade, setEditingTrade] = useState<any | null>(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [tradeToDeleteId, setTradeToDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchTrades = async () => {
    if (!user) return;
    try {
      const q = query(collection(db, "users", user.uid, "journal"), orderBy("dateTime", "desc"));
      const querySnapshot = await getDocs(q);
      const tradesData = querySnapshot.docs.map(doc => ({ 
        id: doc.id, 
        ...doc.data(),
        dateTime: doc.data().dateTime?.toDate() || new Date()
      }));
      setTrades(tradesData);
    } catch (error) {
      console.error("Error fetching trades:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading) fetchTrades();
  }, [user, authLoading]);

  const handleDeleteClick = (id: string) => {
    setTradeToDeleteId(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!tradeToDeleteId || !user) return;
    setIsDeleting(true);
    try {
      await deleteDoc(doc(db, "users", user.uid, "journal", tradeToDeleteId));
      await fetchTrades();
      setIsDeleteModalOpen(false);
    } catch (error) {
      console.error(error);
    } finally {
      setIsDeleting(false);
      setTradeToDeleteId(null);
    }
  };

  if (loading || authLoading) return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-[#020617]">
      <Loader2 className="animate-spin text-blue-500 w-12 h-12 mb-4" />
      <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">Sincronizando Terminal...</p>
    </div>
  );

  return (
    <div className="p-4 md:p-8 space-y-6 bg-[#020617] min-h-screen font-sans selection:bg-blue-500/30">
      
      {/* HEADER ESTRUCTURADO */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#0f172a] p-6 md:p-8 rounded-[2rem] border border-slate-800 shadow-2xl">
        <div className="space-y-1">
          <button onClick={() => router.push("/dashboard")} className="flex items-center gap-2 text-slate-500 hover:text-blue-500 transition-colors text-[9px] font-black uppercase tracking-widest">
            <ArrowLeft size={12} /> Volver al Panel
          </button>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tighter uppercase">Bitácora de <span className="text-blue-500">Operaciones</span></h1>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => router.push("/dashboard/bitacora/calendario")} 
            className="bg-[#1e293b] hover:bg-slate-700 text-slate-300 font-black px-6 py-3.5 rounded-xl transition-all flex items-center gap-2 border border-slate-700 text-[9px] uppercase tracking-widest"
          >
            <CalendarIcon size={16} className="text-blue-500" /> Calendario
          </button>
          
          <button 
            onClick={() => { setEditingTrade(null); setIsModalOpen(true); }} 
            className="bg-blue-600 hover:bg-blue-500 text-white font-black px-8 py-3.5 rounded-xl shadow-xl shadow-blue-900/20 transition-all active:scale-95 text-[9px] uppercase tracking-widest flex items-center gap-2"
          >
            <Plus size={16} /> Registrar Trade
          </button>
        </div>
      </div>

      {/* CONTENEDOR DE TABLA */}
      <div className="bg-[#0f172a] rounded-[2rem] border border-slate-800 shadow-2xl overflow-hidden">
        <div className="min-w-[1000px]">
          {/* HEADERS DE COLUMNA */}
          <div className="grid grid-cols-12 bg-slate-900/50 border-b border-slate-800 px-6 py-4 text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">
            <div className="col-span-2">Fecha</div>
            <div className="col-span-2 text-center">Instrumento</div>
            <div className="col-span-1 text-center">Tipo</div>
            <div className="col-span-2 text-center">P&L ($)</div>
            <div className="col-span-4 text-center">Evidencia Analítica</div>
            <div className="col-span-1 text-right">Acciones</div>
          </div>

          {/* FILAS DE TRADES */}
          <div className="divide-y divide-slate-800/50">
            {trades.length === 0 ? (
              <div className="p-24 text-center flex flex-col items-center gap-3">
                <div className="p-5 bg-slate-900 rounded-full text-slate-700"><ImageIcon size={32}/></div>
                <p className="text-slate-600 font-black uppercase tracking-widest text-[10px]">Sin registros en el historial</p>
              </div>
            ) : (
              trades.map((trade) => (
                <div key={trade.id} className="grid grid-cols-12 items-center px-6 py-5 hover:bg-slate-800/20 transition-all group">
                  
                  {/* FECHA */}
                  <div className="col-span-2 flex items-center gap-2 text-slate-400 font-bold text-[11px]">
                    <Calendar size={14} className="text-slate-600" />
                    {trade.dateTime.toLocaleDateString()}
                  </div>

                  {/* INSTRUMENTO */}
                  <div className="col-span-2 text-center">
                    <span className="text-sm font-black text-white tracking-tight uppercase">{trade.pair}</span>
                  </div>

                  {/* TIPO */}
                  <div className="col-span-1 flex justify-center">
                    <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase border ${
                      trade.direction === 'BUY' 
                      ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' 
                      : 'bg-orange-500/10 text-orange-400 border-orange-500/20'
                    }`}>
                      {trade.direction}
                    </span>
                  </div>

                  {/* PNL */}
                  <div className="col-span-2 text-center">
                    <div className={`text-base font-black flex items-center justify-center gap-1.5 ${trade.pnl >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {trade.pnl >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                      ${Math.abs(trade.pnl).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </div>
                  </div>

                  {/* EVIDENCIA (TAMAÑO FIJO Y OBJECT-CONTAIN) */}
                  <div className="col-span-4 flex justify-center px-4">
                    <div className="w-48 h-28 bg-[#020617] rounded-xl border border-slate-800 overflow-hidden relative group/img shadow-lg">
                      {trade.imageUrl ? (
                        <a href={trade.imageUrl} target="_blank" rel="noopener noreferrer" className="block w-full h-full bg-[#020617]">
                          <img 
                            src={trade.imageUrl} 
                            className="w-full h-full object-contain transition-transform duration-500 group-hover/img:scale-105" 
                            alt="Análisis" 
                          />
                          <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover/img:opacity-100 flex items-center justify-center transition-opacity backdrop-blur-[1px]">
                            <ExternalLink size={14} className="text-white" />
                          </div>
                        </a>
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-slate-800 gap-1 opacity-30">
                          <ImageIcon size={20} />
                          <span className="text-[7px] font-black uppercase tracking-widest">Sin Captura</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* ACCIONES */}
                  <div className="col-span-1 flex justify-end gap-2">
                    <button 
                      onClick={() => { setEditingTrade(trade); setIsModalOpen(true); }} 
                      className="p-2.5 bg-slate-800/50 text-slate-500 hover:text-blue-400 hover:bg-blue-400/10 rounded-xl transition-all"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button 
                      onClick={() => handleDeleteClick(trade.id)} 
                      className="p-2.5 bg-slate-800/50 text-slate-500 hover:text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* MODALES */}
      <TradingJournalModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onUpdate={fetchTrades} 
        editingEntry={editingTrade} 
      />
      
      <ConfirmModal 
        isOpen={isDeleteModalOpen} 
        onClose={() => setIsDeleteModalOpen(false)} 
        onConfirm={confirmDelete} 
        title="Eliminar Registro" 
        message="¿Estás seguro de que deseas borrar esta operación de forma permanente? Esta acción no se puede deshacer." 
        loading={isDeleting} 
      />
    </div>
  );
}