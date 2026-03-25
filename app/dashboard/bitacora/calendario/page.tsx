"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, query, getDocs, where } from "firebase/firestore";
import { ArrowLeft, ChevronLeft, ChevronRight, Loader2, TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AccessGuard";

export default function CalendarioPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  
  const [currentDate, setCurrentDate] = useState(new Date());
  const [dailyStats, setDailyStats] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  const fetchMonthData = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
      const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);

      const q = query(
        collection(db, "users", user.uid, "journal"),
        where("dateTime", ">=", startOfMonth),
        where("dateTime", "<=", endOfMonth)
      );

      const querySnapshot = await getDocs(q);
      const stats: Record<string, number> = {};

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        const dateKey = data.dateTime.toDate().toISOString().split('T')[0];
        stats[dateKey] = (stats[dateKey] || 0) + Number(data.pnl);
      });

      setDailyStats(stats);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading) fetchMonthData();
  }, [user, authLoading, currentDate]);

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const padding = Array.from({ length: firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1 }, (_, i) => i);

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));

  const totalMonthPnl = Object.values(dailyStats).reduce((acc, curr) => acc + curr, 0);

  if (loading || authLoading) return (
    <div className="h-[calc(100vh-80px)] flex flex-col items-center justify-center bg-[#050814]">
      <Loader2 className="animate-spin text-cyan-500 w-10 h-10 mb-3" />
      <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">Sincronizando Data...</p>
    </div>
  );

  return (
    <div className="p-2 md:px-8 md:py-4 h-[calc(100vh-80px)] flex flex-col gap-3 bg-[#050814] font-sans overflow-hidden selection:bg-cyan-500/30">
      
      <div className="flex flex-row items-center justify-between bg-gradient-to-r from-[#0d1326] to-[#0a0f1d] p-3 md:p-4 rounded-2xl border border-slate-800/80 shadow-[0_0_30px_rgba(0,0,0,0.5)] shrink-0 w-full mx-auto">
        <div className="space-y-1">
          <button onClick={() => router.push("/dashboard/bitacora")} className="flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors text-[8px] font-black uppercase tracking-widest">
            <ArrowLeft size={10} /> Volver a Bitácora
          </button>
          <h1 className="text-lg md:text-xl font-black text-white tracking-tighter uppercase">
            Calendario <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 hidden md:inline">de Rendimiento</span>
          </h1>
        </div>

        <div className="flex items-center gap-3 bg-[#050814]/80 p-2 rounded-xl border border-slate-800/60 shadow-inner">
            <div className="text-center px-2 hidden md:block">
                <p className="text-[7px] font-black text-slate-500 uppercase tracking-widest mb-0.5">Resultado</p>
                <p className={`text-sm font-black drop-shadow-md ${totalMonthPnl >= 0 ? 'text-emerald-400' : 'text-rose-500'}`}>
                    {totalMonthPnl >= 0 ? '+' : '-'}${Math.abs(totalMonthPnl).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
            </div>
            <div className="h-6 w-px bg-slate-800/80 hidden md:block"></div>
            <div className="flex items-center gap-1 md:gap-2">
                <button onClick={prevMonth} className="p-1.5 hover:bg-slate-800/80 hover:text-cyan-400 rounded-md text-slate-400 transition-all"><ChevronLeft size={16}/></button>
                <div className="text-center min-w-[90px]">
                    <p className="text-[9px] font-black text-slate-200 uppercase tracking-tighter drop-shadow-sm">
                        {currentDate.toLocaleString('es-ES', { month: 'long', year: 'numeric' })}
                    </p>
                </div>
                <button onClick={nextMonth} className="p-1.5 hover:bg-slate-800/80 hover:text-cyan-400 rounded-md text-slate-400 transition-all"><ChevronRight size={16}/></button>
            </div>
        </div>
      </div>

      <div className="bg-[#0d1326] p-3 md:p-4 rounded-2xl border border-slate-800/80 shadow-[0_0_40px_rgba(0,0,0,0.4)] flex-1 flex flex-col w-full mx-auto min-h-0 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent rounded-2xl pointer-events-none"></div>
        
        <div className="grid grid-cols-7 gap-2 mb-2 shrink-0 relative z-10">
          {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(day => (
            <div key={day} className="text-center text-[8px] font-black text-slate-500 uppercase tracking-[0.2em]">{day}</div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 grid-rows-6 gap-2 flex-1 min-h-0 relative z-10">
          {padding.map(p => <div key={`p-${p}`} className="opacity-0"></div>)}
          
          {days.map(day => {
            const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
            const dateKey = date.toISOString().split('T')[0];
            const pnl = dailyStats[dateKey];
            
            return (
              <div 
                key={day} 
                className={`w-full h-full rounded-lg border flex flex-col items-center justify-center relative transition-all duration-300 hover:-translate-y-1 hover:scale-[1.04] hover:z-20 group overflow-hidden ${
                  pnl > 0 
                  ? 'bg-emerald-500/10 border-emerald-400/30 hover:bg-emerald-500/15 hover:border-emerald-400/60 hover:shadow-[0_0_25px_rgba(52,211,153,0.25)]' 
                  : pnl < 0 
                  ? 'bg-rose-500/10 border-rose-500/30 hover:bg-rose-500/15 hover:border-rose-500/60 hover:shadow-[0_0_25px_rgba(244,63,94,0.25)]'
                  : 'bg-slate-900/40 border-slate-800/60 hover:bg-slate-800/60 hover:border-cyan-500/30 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]'
                }`}
              >
                <span className={`absolute top-1.5 left-2 text-[9px] font-black ${pnl !== undefined ? 'text-slate-300' : 'text-slate-600'}`}>{day}</span>
                
                {pnl !== undefined && (
                  <div className="flex flex-col items-center animate-in fade-in zoom-in duration-500 mt-1">
                    <p className={`text-[10px] md:text-xs font-black tracking-tighter drop-shadow-md ${pnl >= 0 ? 'text-emerald-400' : 'text-rose-500'}`}>
                        {pnl >= 0 ? '+' : '-'}${Math.abs(pnl).toFixed(0)}
                    </p>
                    <div className={`mt-0.5 p-0.5 md:p-1 rounded-full backdrop-blur-sm ${pnl >= 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                        {pnl >= 0 ? <TrendingUp size={10} strokeWidth={3} /> : <TrendingDown size={10} strokeWidth={3} />}
                    </div>
                  </div>
                )}
                
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center bg-[#0d1326]/80 backdrop-blur-[2px]`}>
                   <DollarSign size={18} strokeWidth={2.5} className={`drop-shadow-lg ${pnl >= 0 ? 'text-emerald-400' : pnl < 0 ? 'text-rose-500' : 'text-cyan-500'}`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-center gap-4 md:gap-8 text-[8px] font-black uppercase tracking-[0.2em] text-slate-500 shrink-0 pb-1">
          <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 bg-emerald-500/20 border border-emerald-400/50 rounded-[3px] shadow-[0_0_8px_rgba(52,211,153,0.3)]"></div> Día en Profit</div>
          <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 bg-rose-500/20 border border-rose-500/50 rounded-[3px] shadow-[0_0_8px_rgba(244,63,94,0.3)]"></div> Día en Pérdida</div>
          <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 bg-slate-900/60 border border-slate-700/80 rounded-[3px]"></div> Sin Operaciones</div>
      </div>
    </div>
  );
}