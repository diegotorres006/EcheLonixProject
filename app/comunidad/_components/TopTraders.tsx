"use client";
import { useEffect, useState } from "react";
import { Trophy, Loader2 } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";

interface TopTradersProps {
  isGuest: boolean;
}

export default function TopTraders({ isGuest }: TopTradersProps) {
  const [topTraders, setTopTraders] = useState<any[]>([]);
  const [loadingTraders, setLoadingTraders] = useState(!isGuest);

  useEffect(() => {
    if (!isGuest) {
      const fetchTopTraders = async () => {
        try {
          const q = query(collection(db, "users"), orderBy("totalPnl", "desc"), limit(5));
          const querySnapshot = await getDocs(q);
          const traders: any[] = [];
          querySnapshot.forEach((doc) => {
            traders.push({ id: doc.id, ...doc.data() });
          });
          setTopTraders(traders);
        } catch (error) {
          console.error(error);
        } finally {
          setLoadingTraders(false);
        }
      };
      fetchTopTraders();
    } else {
      setLoadingTraders(false);
    }
  }, [isGuest]);

  return (
    <div className="bg-[#0f172a] rounded-3xl border border-slate-800 shadow-xl overflow-hidden">
      <div className="p-6 border-b border-slate-800 bg-slate-800/20">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-500/10 rounded-lg text-amber-500 border border-amber-500/20">
            <Trophy size={20} />
          </div>
          <h2 className="font-black text-white text-sm uppercase tracking-wider">Top Traders del Mes</h2>
        </div>
      </div>
      <div className="p-4 min-h-[200px] flex flex-col justify-center">
        {loadingTraders ? (
          <div className="flex flex-col items-center gap-3 text-slate-600">
            <Loader2 className="animate-spin" size={24} />
            <span className="text-[10px] font-black uppercase tracking-widest">Sincronizando...</span>
          </div>
        ) : topTraders.length > 0 ? (
          <div className="space-y-2">
            {topTraders.map((user, i) => (
              <div key={user.id} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-800/40 transition-colors group">
                <div className="flex items-center gap-4">
                  <span className="text-lg font-black text-slate-600">#{i + 1}</span>
                  <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-blue-500 font-bold uppercase">
                    {user.academyName?.charAt(0) || "T"}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                      {user.academyName || "Trader"}
                    </h4>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                      {user.winRate || 0}% WINRATE
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-black text-emerald-400">+${user.totalPnl?.toLocaleString() || 0}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center p-8 space-y-3">
            <Trophy size={40} className="mx-auto text-slate-800" />
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest leading-relaxed">
              Aún no hay datos este mes.
            </p>
          </div>
        )}
      </div>
      <div className="p-6 bg-blue-600/5 text-center border-t border-slate-800/50">
        <p className="text-[10px] text-blue-400 font-bold uppercase tracking-[0.2em]">Opera con precisión para aparecer aquí</p>
      </div>
    </div>
  );
}