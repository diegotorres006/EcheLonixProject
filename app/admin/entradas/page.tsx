"use client";
import { Suspense } from "react";
import { Users, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import AccessGuard, { useAuth } from "@/components/auth/AccessGuard";
import EntradasTable from "@/app/comunidad/_components/EntradasTable";

function AdminEntradasContent() {
  const { role, user } = useAuth();
  const isAdmin = role === "admin";
  const isPaid = role === "pro" || isAdmin;
  const isGuest = role === "guest";

  if (!isAdmin) return null;

  return (
    <div className="p-4 md:p-8 space-y-8 bg-[#020617] min-h-screen font-sans selection:bg-blue-500/30">
      <div className="bg-[#0f172a] p-8 md:p-10 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Users size={200} />
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-blue-500 font-black uppercase tracking-[0.3em] text-[10px]">
              <Users size={16} /> Hub de Echelonix Admin
            </div>
            <Link href="/admin" className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-colors">
              <ArrowLeft size={16} /> Volver a Admin
            </Link>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter">
            GESTIÓN DE <span className="text-blue-500">ENTRADAS</span>
          </h1>
          <p className="text-slate-400 font-medium max-w-2xl leading-relaxed">
            Modera, elimina o comparte nuevas entradas para la comunidad.
          </p>
        </div>
      </div>

      <div className="w-full space-y-8">
        <EntradasTable user={user} isAdmin={isAdmin} isPaid={isPaid} isGuest={isGuest} />
      </div>
    </div>
  );
}

export default function AdminEntradas() {
  return (
    <AccessGuard>
      <Suspense fallback={
        <div className="min-h-screen bg-[#020617] flex items-center justify-center">
          <Loader2 className="animate-spin text-blue-500 w-12 h-12" />
        </div>
      }>
        <AdminEntradasContent />
      </Suspense>
    </AccessGuard>
  );
}