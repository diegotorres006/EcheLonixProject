"use client";
import React, { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import { Users, Loader2, Search, Target, Calendar as CalendarIcon, Award } from "lucide-react";

interface UserData {
  id: string;
  academyName: string;
  email: string;
  plan: string;
  createdAt: string;
  completedLessons: string[];
  winRate: number;
}

export default function UserStats() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const usersSnap = await getDocs(collection(db, "users"));
        const usersDataArray: UserData[] = [];

        for (const userDoc of usersSnap.docs) {
          const data = userDoc.data();
          const journalSnap = await getDocs(collection(db, "users", userDoc.id, "journal"));
          let wins = 0;
          let total = 0;

          journalSnap.forEach((jDoc) => {
            total++;
            if (jDoc.data().status === "WIN") wins++;
          });

          const winRate = total > 0 ? Math.round((wins / total) * 100) : 0;

          usersDataArray.push({
            id: userDoc.id,
            academyName: data.academyName || "Sin Nombre",
            email: data.email || "",
            plan: data.plan || "none",
            createdAt: data.createdAt || new Date().toISOString(),
            completedLessons: data.completedLessons || [],
            winRate: winRate
          });
        }

        setUsers(usersDataArray.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  const filteredUsers = users.filter(u => 
    u.academyName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatPlan = (plan: string) => {
    switch (plan) {
      case "admin": return <span className="text-purple-400 bg-purple-500/10 px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest">Admin</span>;
      case "3_months": return <span className="text-blue-400 bg-blue-500/10 px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest">Trimestral</span>;
      case "1_month": return <span className="text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest">1 Mes</span>;
      default: return <span className="text-slate-400 bg-slate-800 px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest">Gratis</span>;
    }
  };

  if (loading) {
    return (
      <div className="bg-[#0f172a] p-8 rounded-3xl border border-slate-800 flex justify-center items-center h-64 shadow-xl">
        <Loader2 className="animate-spin text-blue-500 w-10 h-10" />
      </div>
    );
  }

  return (
    <div className="bg-[#0f172a] rounded-3xl border border-slate-800 shadow-xl overflow-hidden flex flex-col h-full">
      <div className="p-8 border-b border-slate-800 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl border border-blue-500/20">
            <Users size={24} />
          </div>
          <div>
            <h2 className="text-xl font-black text-white uppercase tracking-tight">Estudiantes</h2>
            <p className="text-xs font-medium text-slate-400">Total registrados: {users.length}</p>
          </div>
        </div>
        
        <div className="relative w-full md:w-72">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input 
            type="text" 
            placeholder="Buscar por nombre o email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#020617] border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-sm text-white font-medium outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#020617]/50 border-b border-slate-800 text-[10px] font-black uppercase tracking-widest text-slate-500">
              <th className="p-4 pl-8">Trader</th>
              <th className="p-4">Plan</th>
              <th className="p-4">Semana</th>
              <th className="p-4">WinRate</th>
              <th className="p-4 pr-8">Registro</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {filteredUsers.map((user) => (
              <tr key={user.id} className="hover:bg-[#1e293b]/30 transition-colors">
                <td className="p-4 pl-8">
                  <p className="text-sm font-bold text-white">{user.academyName}</p>
                  <p className="text-xs text-slate-500">{user.email}</p>
                </td>
                <td className="p-4">
                  {formatPlan(user.plan)}
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <Award size={14} className="text-amber-500" />
                    <span className="text-xs font-bold text-slate-300">{user.completedLessons.length + 1}</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <Target size={14} className={user.winRate >= 50 ? "text-emerald-500" : "text-rose-500"} />
                    <span className="text-xs font-bold text-slate-300">{user.winRate}%</span>
                  </div>
                </td>
                <td className="p-4 pr-8">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                    <CalendarIcon size={12} />
                    {new Date(user.createdAt).toLocaleDateString()}
                  </div>
                </td>
              </tr>
            ))}
            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-slate-500 text-sm font-medium">
                  No se encontraron estudiantes
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}