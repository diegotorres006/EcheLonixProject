"use client";
import { useEffect, useState, Suspense } from "react";
import { Users, TrendingUp, ShieldCheck, Loader2, ArrowLeft } from "lucide-react";
import { db, auth } from "@/lib/firebase";
import { collection, query, limit, onSnapshot } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { useSearchParams, useRouter } from "next/navigation";
import ChatPanel from "./_components/ChatPanel";
import ChannelList from "./_components/ChannelList";

interface Channel {
  id: string;
  name: string;
  icon: any;
  type: "group" | "private" | "support";
  color: string;
}

function ChatContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const isGuest = searchParams.get("guest") === "true";
  const [user, setUser] = useState(auth.currentUser);

  const [activeChannel, setActiveChannel] = useState<Channel>({
    id: "general",
    name: "Grupo General",
    icon: <Users size={20} />,
    type: "group",
    color: "bg-blue-600"
  });

  const [members, setMembers] = useState<any[]>([]); 
  const [loadingMembers, setLoadingMembers] = useState(true);
  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsubscribe();
  }, []);

  const channels: Channel[] = [
    { id: "general", name: "Grupo General", icon: <Users size={18} />, type: "group", color: "bg-blue-600" },
    { id: "entradas_chat", name: "Entradas & Operativa", icon: <TrendingUp size={18} />, type: "group", color: "bg-emerald-600" },
    { id: "support_mentor", name: "Soporte al Mentor", icon: <ShieldCheck size={18} />, type: "support", color: "bg-amber-600" },
  ];

  useEffect(() => {
    const q = query(collection(db, "users"), limit(50));
    const unsubscribe = onSnapshot(q, (snap) => {
      const list = snap.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(m => m.id !== user?.uid);
      setMembers(list);
      setLoadingMembers(false);
    });
    return () => unsubscribe();
  }, [user]);

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] w-full bg-[#050814] text-slate-300 font-sans overflow-hidden selection:bg-cyan-500/30">
      
      <div className="flex items-center px-4 py-3 bg-gradient-to-r from-[#0d1326] to-[#0a0f1d] border-b border-slate-800/80 shadow-md shrink-0">
        <button 
          onClick={() => router.push("/comunidad")}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#050814]/80 backdrop-blur-md border border-slate-800/80 rounded-lg text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-[#050814] hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all duration-300 text-[9px] font-black uppercase tracking-widest"
        >
          <ArrowLeft size={12} className="stroke-[2.5]" /> Volver a Comunidad
        </button>
      </div>

      <div className="flex flex-1 min-h-0 w-full relative">
        <ChannelList 
          channels={channels}
          members={members} 
          loadingMembers={loadingMembers}
          activeChannel={activeChannel}
          onSelectChannel={setActiveChannel}
          user={user}
        />
        <ChatPanel 
          key={activeChannel.id} 
          activeChannel={activeChannel} 
          user={user} 
          isGuest={isGuest} 
          router={router} 
        />
      </div>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={
      <div className="h-[calc(100vh-80px)] bg-[#050814] flex flex-col items-center justify-center">
        <Loader2 className="animate-spin text-cyan-500 w-10 h-10 mb-3" />
        <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">Iniciando Módulo...</p>
      </div>
    }>
      <ChatContent />
    </Suspense>
  );
}