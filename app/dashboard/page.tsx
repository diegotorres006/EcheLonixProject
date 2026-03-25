"use client";
import { useEffect, useState, Suspense } from "react";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc, collection, getDocs, setDoc } from "firebase/firestore";
import { TrendingUp, CheckCircle2, BookOpen, Wallet, Loader2, Target, ArrowRight, Calendar, Lock } from "lucide-react";
import LearningModules from "@/components/course/LearningModules";
import { useSearchParams, useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AccessGuard";

const TOTAL_LESSONS = 12;

function DashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, role, plan } = useAuth();
  const isGuest = searchParams.get("guest") === "true";
  const isPaid = plan !== "none" && role !== "guest";
  
  const [userData, setUserData] = useState<any>(null);
  const [winRate, setWinRate] = useState<number | null>(null);
  const [totalPnl, setTotalPnl] = useState<number>(0);
  const [balance, setBalance] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [completedCount, setCompletedCount] = useState(0);
  const [showInitialModal, setShowInitialModal] = useState(false);
  const [initialInput, setInitialInput] = useState("");
  const [isSavingInitial, setIsSavingInitial] = useState(false);

  const fetchDashboardData = async () => {
    if (isGuest) {
      setUserData({ academyName: "Invitado Élite", initialBalance: 10000 });
      setWinRate(78);
      setTotalPnl(2450);
      setBalance(12450);
      setCompletedCount(0);
      setLoading(false);
      return;
    }

    if (!user) return;
    
    try {
      const userSnap = await getDoc(doc(db, "users", user.uid));
      let initialB = 0;
      
      if (userSnap.exists()) {
        const data = userSnap.data();
        setUserData(data);
        setCompletedCount(data.completedLessons?.length || 0);
        
        if (data.initialBalance && data.initialBalance > 0) {
          initialB = data.initialBalance;
          setShowInitialModal(false);
        } else {
          setShowInitialModal(true);
        }
      }

      const journalSnap = await getDocs(collection(db, "users", user.uid, "journal"));
      let wins = 0, total = 0, pnl = 0;
      journalSnap.forEach((doc) => {
        total++;
        const d = doc.data();
        pnl += Number(d.pnl);
        if (d.status === "WIN") wins++;
      });
      
      setWinRate(total > 0 ? Math.round((wins / total) * 100) : null);
      setTotalPnl(pnl);
      setBalance(initialB + pnl);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchDashboardData(); }, [user, isGuest]);

  const handleSetInitialBalance = async () => {
    if (isGuest || !user) return;
    const amount = Number(initialInput);
    if (isNaN(amount) || amount <= 0) return;
    setIsSavingInitial(true);
    try {
      await setDoc(doc(db, "users", user.uid), { initialBalance: amount }, { merge: true });
      setShowInitialModal(false);
      await fetchDashboardData();
    } catch (error) {
      console.error("Error setting initial balance:", error);
    } finally { setIsSavingInitial(false); }
  };

  if (loading) return (
    <div className="min-h-[calc(100vh-73px)] bg-[#020617] flex items-center justify-center">
      <Loader2 className="animate-spin text-blue-500 w-12 h-12" />
    </div>
  );

  return (
    <div className="p-4 md:p-8 space-y-8 bg-[#020617] min-h-screen font-sans overflow-x-hidden selection:bg-blue-500/30">
      
      {!isPaid && (
        <div className="bg-amber-600/10 border border-amber-500/20 p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 animate-in fade-in slide-in-from-top-4">
          <p className="text-amber-500 text-xs font-black uppercase tracking-widest flex items-center gap-2">
            <Lock size={16} /> Estás en versión gratuita. Actualiza para desbloquear Bitácora, Mentorías y todos los Módulos.
          </p>
          <button onClick={() => router.push("/checkout")} className="bg-amber-600 hover:bg-amber-500 text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap">
            UPGRADE PRO
          </button>
        </div>
      )}

      {showInitialModal && !isGuest && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#020617]/95 backdrop-blur-md p-4">
          <div className="w-full max-w-md bg-[#0f172a] border border-slate-800 p-8 rounded-3xl shadow-[0_0_50px_rgba(59,130,246,0.15)] text-center animate-in fade-in zoom-in duration-300">
            <Target className="w-12 h-12 text-blue-500 mx-auto mb-6" />
            <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Balance Inicial</h2>
            <p className="text-slate-400 text-sm mb-8 leading-relaxed font-medium">Configura tu capital base para empezar tu historial.</p>
            <input 
              type="number" 
              className="w-full bg-[#020617] border border-slate-700 rounded-2xl py-4 px-6 text-white text-xl font-black mb-6 outline-none focus:border-blue-500 transition-colors" 
              value={initialInput} 
              onChange={(e) => setInitialInput(e.target.value)} 
            />
            <button onClick={handleSetInitialBalance} disabled={isSavingInitial || !initialInput} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-900/20 disabled:opacity-50">
              {isSavingInitial ? <Loader2 className="animate-spin" /> : <>GUARDAR Y COMENZAR <ArrowRight size={20}/></>}
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-[#0f172a] p-8 md:p-10 rounded-3xl border border-slate-800 shadow-2xl relative">
        <div className="relative z-10 flex items-center gap-6">
          <img src={userData?.photoUrl || "/log.jpg"} className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-slate-700 shadow-xl object-cover" alt="Logo" />
          <div className="space-y-1">
            <h1 className="text-3xl md:text-4xl font-black text-slate-100 tracking-tighter">
              Panel de Élite, <span className="text-blue-500">{userData?.academyName || "Trader"}</span>
            </h1>
            <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.3em]">{plan === "none" ? "Plan Básico" : plan === "1_month" ? "Plan 1 Mes" : "Plan Trimestral"}</p>
          </div>
        </div>

        <div className="bg-[#1e293b]/60 px-8 py-6 rounded-2xl border border-slate-700/50 shadow-inner min-w-full lg:min-w-[320px]">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2 mb-2">
            <Wallet size={14} className="text-blue-500"/> Capital Actual
          </span>
          <div className="flex flex-col">
            <span className="text-4xl font-black text-white tracking-tight">
              ${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
            <div className="flex items-center gap-3 mt-1">
              <span className={`text-xs font-bold ${totalPnl >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {totalPnl >= 0 ? '▲' : '▼'} ${Math.abs(totalPnl).toLocaleString('en-US', { minimumFractionDigits: 2 })} P&L
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-white">
        <div className="bg-[#0f172a] rounded-2xl p-8 border border-slate-800 shadow-xl">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-4 bg-blue-500/10 rounded-xl text-blue-500 border border-blue-500/20"><TrendingUp size={30} /></div>
            <div>
              <h3 className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Efectividad</h3>
              <p className="text-4xl font-black text-white">{winRate !== null ? `${winRate}%` : "0%"}</p>
            </div>
          </div>
          <button 
            onClick={() => isPaid ? router.push("/dashboard/bitacora") : router.push("/checkout")} 
            className={`w-full ${isPaid ? 'bg-blue-600 hover:bg-blue-500' : 'bg-slate-800 hover:bg-slate-700'} text-white rounded-xl py-4 font-bold transition-all flex items-center justify-center gap-3 shadow-lg active:scale-[0.98]`}
          >
            {!isPaid ? <><Lock size={18} /> DESBLOQUEAR BITÁCORA</> : <><BookOpen size={18} /> VER BITÁCORA</>}
          </button>
        </div>

        <div className="bg-[#0f172a] rounded-2xl p-8 border border-slate-800 shadow-xl">
          <div className="flex items-center gap-4 mb-4 text-white">
            <div className="p-4 bg-emerald-500/10 rounded-xl text-emerald-500 border border-emerald-500/20"><CheckCircle2 size={30} /></div>
            <div>
              <h3 className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Formación</h3>
              <p className="text-4xl font-black text-white">{Math.round((completedCount/TOTAL_LESSONS)*100)}%</p>
            </div>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden shadow-inner">
            <div className="bg-blue-500 h-full transition-all duration-700 ease-out" style={{ width: `${(completedCount/TOTAL_LESSONS)*100}%` }}></div>
          </div>
        </div>

        {isPaid && (
          <div className="bg-[#0f172a] rounded-2xl p-8 border border-slate-800 shadow-xl flex flex-col justify-center">
            <div className="flex items-center gap-4 text-white">
              <div className="p-4 bg-purple-500/10 rounded-xl text-purple-500 border border-purple-500/20"><Calendar size={30} /></div>
              <div>
                <h3 className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Próxima Mentoría</h3>
                <p className="text-xl font-bold text-white uppercase tracking-tighter mt-1">Viernes, 20:00 (EST)</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <LearningModules completedCount={completedCount} plan={plan} />
    </div>
  );
}

export default function Dashboard() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#020617] flex items-center justify-center"><Loader2 className="animate-spin text-blue-500 w-12 h-12" /></div>}>
      <DashboardContent />
    </Suspense>
  );
}