"use client";
import React, { useEffect, useState } from "react";
import { PlayCircle, Video, Search, Info, Calendar, Clock, ChevronRight, Loader2 } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";

interface Mentoria {
  id: string;
  title: string;
  description: string;
  date: string;
  duration: string;
  thumbnail?: string;
  category: string;
  videoUrl?: string;
}

export default function MentoriasList() {
  const [mentorias, setMentorias] = useState<Mentoria[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // Escuchar la colección "mentorias" en Firebase
    const q = query(collection(db, "mentorias"), orderBy("date", "desc"));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ 
        id: doc.id, 
        ...doc.data() 
      })) as Mentoria[];
      setMentorias(docs);
      setLoading(false);
    }, (error) => {
      console.error("Error al cargar mentorías:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredMentorias = mentorias.filter(m => 
    m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
        <Loader2 className="animate-spin text-emerald-500" size={40} />
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">Sincronizando con Echelonix...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* BARRA DE FILTROS */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-[#0f172a] p-4 rounded-2xl border border-slate-800">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar mentoría por título o categoría..." 
            className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:border-emerald-500 outline-none transition-all placeholder:text-slate-700 font-medium"
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          {["Todas", "Análisis", "Psicología", "Operativa"].map((filter) => (
            <button 
              key={filter}
              onClick={() => setSearchTerm(filter === "Todas" ? "" : filter)}
              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all whitespace-nowrap ${
                (filter === "Todas" && searchTerm === "") || searchTerm.toLowerCase() === filter.toLowerCase()
                ? "bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-900/20" 
                : "bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-700"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* RESULTADOS */}
      {filteredMentorias.length === 0 ? (
        <div className="py-20 flex flex-col items-center justify-center text-center space-y-6 bg-[#0f172a]/30 border border-dashed border-slate-800 rounded-[3rem]">
          <div className="p-6 bg-slate-900 rounded-full text-slate-700">
            <Video size={48} />
          </div>
          <div className="space-y-2 max-w-sm">
            <h3 className="text-white font-bold text-xl uppercase tracking-tighter">
              {searchTerm ? "Sin resultados" : "Próximamente"}
            </h3>
            <p className="text-slate-500 text-sm font-medium leading-relaxed">
              {searchTerm 
                ? `No encontramos mentorías que coincidan con "${searchTerm}".`
                : "Aún no hay grabaciones disponibles. Las sesiones en vivo se publicarán aquí automáticamente."
              }
            </p>
          </div>
          {!searchTerm && (
            <div className="flex items-center gap-2 text-emerald-500/50 text-[10px] font-black uppercase tracking-[0.2em]">
              <Info size={14} /> Base de datos conectada
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMentorias.map((m) => (
            <div key={m.id} className="group bg-[#0f172a] border border-slate-800 rounded-[2rem] overflow-hidden hover:border-emerald-500/40 transition-all hover:shadow-[0_0_40px_rgba(16,185,129,0.05)] flex flex-col">
              <div className="relative aspect-video bg-slate-900 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] to-transparent opacity-60"></div>
                <PlayCircle size={48} className="text-emerald-500 relative z-10 group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-10">
                  <span className="bg-emerald-500/10 backdrop-blur-md border border-emerald-500/20 text-emerald-500 text-[8px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest">
                    {m.category}
                  </span>
                  <span className="bg-black/40 backdrop-blur-md text-white text-[8px] font-black px-3 py-1.5 rounded-lg flex items-center gap-1.5 uppercase tracking-widest">
                    <Clock size={10} /> {m.duration}
                  </span>
                </div>
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Video size={80} />
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-slate-500 text-[9px] font-bold uppercase tracking-widest">
                  <Calendar size={12} /> {m.date}
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg leading-tight group-hover:text-emerald-400 transition-colors">{m.title}</h3>
                  <p className="text-slate-500 text-sm mt-3 leading-relaxed font-medium line-clamp-2">
                    {m.description}
                  </p>
                </div>
                
                <div className="pt-4 mt-auto">
                  <button className="w-full bg-slate-900 hover:bg-emerald-600 text-slate-400 hover:text-white font-black py-4 rounded-2xl transition-all flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.2em] group/btn shadow-xl">
                    REPRODUCIR CLASE
                    <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
