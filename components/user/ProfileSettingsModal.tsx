"use client";
import React, { useState, useEffect } from "react";
import { X, Upload, Loader2, Save } from "lucide-react";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { updateProfile } from "firebase/auth";

interface ProfileSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProfileSettingsModal({ isOpen, onClose }: ProfileSettingsModalProps) {
  const [academyName, setAcademyName] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!isOpen || !auth.currentUser) return;
      setLoadingData(true);
      try {
        const userDoc = await getDoc(doc(db, "users", auth.currentUser.uid));
        if (userDoc.exists()) {
          const data = userDoc.data();
          setAcademyName(data.academyName || auth.currentUser.displayName || "");
          setPhotoUrl(data.photoUrl || auth.currentUser.photoURL || "");
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingData(false);
      }
    };

    fetchUserData();
  }, [isOpen]);

  if (!isOpen) return null;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    
    try {
      const formData = new FormData();
      formData.append("image", file);
      
      const apiKey = "7c48cbda72b0dbadc9aaed6a3d8a5d16";
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
        method: "POST", body: formData,
      });
      const data = await res.json();
      
      if (data.success) {
        setPhotoUrl(data.data.url);
      }
    } catch (error) {
      alert("Error subiendo la imagen de perfil.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSave = async () => {
    if (!auth.currentUser) return;
    setIsSaving(true);
    try {
      await setDoc(doc(db, "users", auth.currentUser.uid), {
        academyName,
        photoUrl,
        displayName: academyName
      }, { merge: true });

      await updateProfile(auth.currentUser, {
        displayName: academyName,
        photoURL: photoUrl
      });
      
      onClose();
      window.location.reload();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[300] bg-[#020617]/95 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#0f172a] border border-slate-800 rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-xl font-black text-white uppercase tracking-tight">Configurar Perfil</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {loadingData ? (
          <div className="p-12 flex justify-center">
            <Loader2 className="animate-spin text-blue-500 w-8 h-8" />
          </div>
        ) : (
          <div className="p-8 space-y-6">
            <div className="flex flex-col items-center gap-4">
              <div className="relative w-24 h-24 rounded-full bg-slate-800 border-2 border-slate-700 overflow-hidden group">
                {isUploading ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <Loader2 className="animate-spin text-blue-500" />
                  </div>
                ) : (
                  <img src={photoUrl || "/log.jpg"} alt="Avatar" className="w-full h-full object-cover" />
                )}
                <label className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
                  <Upload size={20} className="text-white" />
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                </label>
              </div>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Click en la foto para cambiar</p>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nombre en Academia & Chat</label>
              <input 
                type="text" 
                value={academyName}
                onChange={(e) => setAcademyName(e.target.value)}
                placeholder="Ej: John Doe"
                className="w-full bg-[#020617] border border-slate-700 rounded-xl py-3 px-4 text-white font-medium outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>
        )}

        <div className="p-6 bg-slate-900/50 border-t border-slate-800">
          <button 
            onClick={handleSave} 
            disabled={isSaving || isUploading || loadingData} 
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-3 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSaving ? <Loader2 className="animate-spin" size={18} /> : <><Save size={18}/> GUARDAR CAMBIOS</>}
          </button>
        </div>
      </div>
    </div>
  );
}