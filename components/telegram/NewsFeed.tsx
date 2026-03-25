"use client";
import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, limit, onSnapshot } from "firebase/firestore";
import { Calendar, Clock, Globe, Filter, Activity, Send, Loader2 } from "lucide-react";

// El Calendario sigue siendo estático o vía API, el News Feed será Dinámico
const ECONOMIC_EVENTS = [
  { id: 1, time: "08:30", currency: "USD", impact: "HIGH", event: "Core CPI m/m", actual: "0.4%", forecast: "0.3%" },
  { id: 2, time: "08:30", currency: "USD", impact: "HIGH", event: "CPI y/y", actual: "3.2%", forecast: "3.1%" },
  { id: 3, time: "10:15", currency: "EUR", impact: "MEDIUM", event: "ECB Interest Rate", actual: "4.50%", forecast: "4.50%" }
];

export default function RecursosPage() {
  const [filter, setFilter] = useState("ALL");
  const [messages, setMessages] = useState<any[]>([]);
  const [loadingNews, setLoadingNews] = useState(true);

  useEffect(() => {
    // Escuchamos la colección "news_feed" que alimentarás con el Bot de Telegram
    const q = query(collection(db, "news_feed"), orderBy("timestamp", "desc"), limit(20));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const newsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setMessages(newsData);
      setLoadingNews(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredEvents = ECONOMIC_EVENTS.filter(event => 
    filter === "ALL" ? true : event.impact === filter
  );

  return (
    <div className="p-4 md:p-8 space-y-8 bg-[#020617] min-h-[calc(100vh-73px)] font-sans selection:bg-blue-500/30 overflow-x-hidden">
      
      {/* HEADER TERMINAL */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-[#0f172a] p-8 md:p-10 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
              <Globe className="text-blue-500 w-6 h-6" />
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-slate-100 tracking-tighter uppercase">
              Terminal de Inteligencia
            </h1>
          </div>
          <p className="text-slate-400 font-medium text-sm max-w-xl">
            Sincronización en tiempo real con canales institucionales de Telegram y Calendario Económico.
          </p>
        </div>

        <div className="bg-[#1e293b]/60 px-6 py-4 rounded-2xl border border-slate-700/50 shadow-inner flex items-center gap-6 relative z-10 font-bold">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-emerald-500 text-sm tracking-widest uppercase">Feed Activo</span>
          </div>
          <div className="w-px h-10 bg-slate-700"></div>
          <span className="text-white text-sm tracking-widest uppercase">UTC -5 (EST)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* CALENDARIO ECONÓMICO */}
        <div className="xl:col-span-2 bg-[#0f172a] rounded-3xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-[#0b1120]">
            <div className="flex items-center gap-3">
              <Calendar className="text-blue-500 w-5 h-5" />
              <h2 className="text-lg font-black text-white uppercase tracking-tight">Agenda Macro</h2>
            </div>
            <div className="flex items-center gap-2 bg-[#020617] p-1.5 rounded-xl border border-slate-800">
              <button onClick={() => setFilter("ALL")} className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all ${filter === "ALL" ? "bg-slate-800 text-white" : "text-slate-500"}`}>TODOS</button>
              <button onClick={() => setFilter("HIGH")} className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all ${filter === "HIGH" ? "bg-rose-500/20 text-rose-400" : "text-slate-500"}`}>IMPACTO</button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0b1120]/50 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-800">
                  <th className="p-5">Hora</th>
                  <th className="p-5 text-center">Divisa</th>
                  <th className="p-5 text-center">Impacto</th>
                  <th className="p-5">Evento</th>
                  <th className="p-5 text-right">Actual</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {filteredEvents.map((ev) => (
                  <tr key={ev.id} className="border-b border-slate-800/50 hover:bg-[#1e293b]/30 transition-colors">
                    <td className="p-5 font-mono text-slate-400 font-bold">{ev.time}</td>
                    <td className="p-5 text-center font-black text-slate-200">{ev.currency}</td>
                    <td className="p-5 text-center">
                       <div className={`w-3 h-3 mx-auto rounded-full ${ev.impact === 'HIGH' ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.4)]' : 'bg-orange-500'}`}></div>
                    </td>
                    <td className="p-5 font-bold text-slate-300">{ev.event}</td>
                    <td className="p-5 text-right font-black text-white">{ev.actual}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* NEWS FEED (TELEGRAM SYNC) */}
        <div className="xl:col-span-1 bg-[#0f172a] rounded-3xl border border-slate-800 shadow-2xl flex flex-col h-[700px]">
          <div className="p-6 border-b border-slate-800 bg-[#0b1120] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#2AABEE]/10 rounded-lg">
                <Send className="text-[#2AABEE] w-5 h-5" />
              </div>
              <h2 className="text-lg font-black text-white uppercase tracking-tight">Canales Sincronizados</h2>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#020617]/30">
            {loadingNews ? (
              <div className="flex flex-col items-center justify-center h-full gap-4">
                <Loader2 className="animate-spin text-blue-500 w-8 h-8" />
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Conectando con Telegram...</span>
              </div>
            ) : messages.length === 0 ? (
              <div className="text-center p-10 text-slate-600 font-bold uppercase text-xs tracking-widest">Esperando nuevas actualizaciones...</div>
            ) : (
              messages.map((msg) => (
                <div key={msg.id} className="flex flex-col gap-2 animate-in fade-in slide-in-from-right-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest bg-blue-500/10 px-2 py-0.5 rounded">
                      {msg.source || "Telegram Alert"}
                    </span>
                    <span className="text-[9px] font-bold text-slate-500 uppercase">
                      {msg.timestamp?.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="bg-[#1e293b]/60 border border-slate-700/50 p-4 rounded-2xl rounded-tl-sm shadow-sm">
                    <p className="text-slate-200 text-sm font-medium leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}