"use client";
import React from "react";
import AccessGuard, { useAuth } from "@/components/auth/AccessGuard";
import { Users, TrendingUp, Loader2 } from "lucide-react";
import Link from "next/link";
import MeetAnnouncer from "./_components/MeetAnnouncer";
import UserStats from "./_components/UserStats";

function AdminDashboardContent() {
  const { role, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-500 w-12 h-12" />
      </div>
    );
  }

  if (role !== "admin") {
    return null;
  }

  const adminModules = [
    { title: "Gestión de Entradas", icon: <TrendingUp size={24} />, desc: "Añadir, modificar o eliminar operativas de la comunidad.", href: "/admin/entradas" },
    { title: "Chat General", icon: <Users size={24} />, desc: "Responder a estudiantes y moderar el chat general.", href: "/admin/chat" },
  ];

  return (
    <div className="min-h-screen bg-[#020617] font-sans text-slate-300 p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-10">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#0f172a] p-8 rounded-3xl border border-slate-800 shadow-2xl">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-white tracking-tighter uppercase">
              Terminal <span className="text-blue-500">Admin</span>
            </h1>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mt-2">Control Total Echelonix Elite</p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {adminModules.map((mod, idx) => (
                <Link key={idx} href={mod.href} className="bg-[#0f172a] p-8 rounded-3xl border border-slate-800 hover:border-blue-500/50 hover:bg-[#1e293b]/50 transition-all group flex flex-col justify-between h-full">
                  <div>
                    <div className="w-14 h-14 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-blue-500/20">
                      {mod.icon}
                    </div>
                    <h3 className="text-xl font-black text-white mb-2 tracking-tight">{mod.title}</h3>
                    <p className="text-sm font-medium text-slate-400 leading-relaxed">{mod.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
            <UserStats />
          </div>

          <div className="space-y-8">
            <MeetAnnouncer />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <AccessGuard>
      <AdminDashboardContent />
    </AccessGuard>
  );
}