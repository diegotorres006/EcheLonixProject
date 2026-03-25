"use client";
import React, { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Calendar, Link as LinkIcon, Save, Loader2, Video } from "lucide-react";

export default function MeetAnnouncer() {
  const [meetLink, setMeetLink] = useState("");
  const [meetDate, setMeetDate] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMeetData = async () => {
      try {
        const docRef = doc(db, "config", "nextMeet");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setMeetLink(docSnap.data().link || "");
          setMeetDate(docSnap.data().date || "");
        }
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMeetData();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await setDoc(doc(db, "config", "nextMeet"), {
        link: meetLink,
        date: meetDate,
        updatedAt: new Date().toISOString()
      });
      alert("Mentoría actualizada exitosamente");
    } catch (error) {
      alert("Error al actualizar la mentoría");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-[#0f172a] p-8 rounded-3xl border border-slate-800 flex justify-center">
        <Loader2 className="animate-spin text-purple-500 w-8 h-8" />
      </div>
    );
  }

  return (
    <div className="bg-[#0f172a] p-8 rounded-3xl border border-slate-800 shadow-xl">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl border border-purple-500/20">
          <Video size={24} />
        </div>
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-tight">Próxima Mentoría</h2>
          <p className="text-xs font-medium text-slate-400">Configura la sala de Google Meet</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <Calendar size={14} /> Fecha y Hora
          </label>
          <input 
            type="text" 
            value={meetDate}
            onChange={(e) => setMeetDate(e.target.value)}
            placeholder="Ej: Viernes, 20:00 (EST)"
            className="w-full bg-[#020617] border border-slate-700 rounded-xl py-4 px-4 text-white font-medium outline-none focus:border-purple-500 transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <LinkIcon size={14} /> Enlace de Google Meet
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#00832d" d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12z"/>
                <path fill="#fff" d="M16 15.5l-3-2.5v2.5H6v-6h7v2.5l3-2.5v6z"/>
              </svg>
            </div>
            <input 
              type="url" 
              value={meetLink}
              onChange={(e) => setMeetLink(e.target.value)}
              placeholder="https://meet.google.com/..."
              className="w-full bg-[#020617] border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-white font-medium outline-none focus:border-purple-500 transition-colors"
            />
          </div>
        </div>

        <button 
          onClick={handleSave}
          disabled={isSaving || !meetDate || !meetLink}
          className="w-full bg-purple-600 hover:bg-purple-500 text-white font-black py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-900/20 disabled:opacity-50 text-xs uppercase tracking-widest"
        >
          {isSaving ? <Loader2 className="animate-spin" size={18} /> : <><Save size={18}/> Actualizar Pizarra</>}
        </button>
      </div>
    </div>
  );
}