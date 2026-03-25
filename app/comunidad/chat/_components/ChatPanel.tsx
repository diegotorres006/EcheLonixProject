"use client";
import React from "react";
import { Lock } from "lucide-react";
import ChatWindow from "./ChatWindow";

interface ChatPanelProps {
  activeChannel: {
    id: string;
    name: string;
    icon: any;
    color: string;
  };
  user: any;
  isGuest: boolean;
  router: any;
}

export default function ChatPanel({ activeChannel, user, isGuest, router }: ChatPanelProps) {
  return (
    <div className="flex-1 flex flex-col h-full relative bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.03),transparent)] overflow-hidden">
      <header className="p-6 border-b border-slate-800 bg-[#020617]/50 backdrop-blur-md flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className={`p-3 rounded-2xl ${activeChannel.color} text-white shadow-xl`}>
            {activeChannel.icon}
          </div>
          <div>
            <h3 className="text-xl font-black text-white tracking-tight uppercase">{activeChannel.name}</h3>
            <div className="flex items-center gap-2 text-[10px] text-emerald-500 font-bold uppercase tracking-widest">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span> Canal Activo
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col overflow-hidden">
        {isGuest ? (
           <div className="p-6 mt-auto bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-center justify-between mx-6 mb-6">
              <p className="text-amber-500 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                <Lock size={14} /> Registrate para participar en {activeChannel.name}
              </p>
              <button onClick={() => router.push("/register")} className="bg-amber-600 hover:bg-amber-500 text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">Unirse</button>
           </div>
        ) : (
          <ChatWindow activeChannel={activeChannel} user={user} />
        )}
      </div>
    </div>
  );
}