"use client";
import React, { useEffect, useState, useRef } from "react";
import { Send, Loader2, Image as ImageIcon, X } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, limit, addDoc, serverTimestamp, onSnapshot, where, getDocs, writeBatch, doc } from "firebase/firestore";
import ChatMessages from "./ChatMessages";

interface Message {
  id: string;
  text: string;
  senderId: string;
  senderName: string;
  chatId: string;
  createdAt: any;
  imageUrl?: string;
  isOptimistic?: boolean;
}

interface ChatWindowProps {
  activeChannel: {
    id: string;
    name: string;
  };
  user: any;
}

export default function ChatWindow({ activeChannel, user }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [inputText, setInputText] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [showImageInput, setShowImageInput] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const canUploadImages = 
    activeChannel.id === "entradas_chat" || 
    activeChannel.id === "entradas" || 
    activeChannel.id === "mentor";

  useEffect(() => {
    setLoading(true);
    const q = query(
      collection(db, "messages"),
      where("chatId", "==", activeChannel.id),
      orderBy("createdAt", "desc"),
      limit(50)
    );

    const unsubscribe = onSnapshot(q, { includeMetadataChanges: true }, (snapshot) => {
      const msgs = snapshot.docs.map(doc => {
        const data = doc.data();
        return { 
          id: doc.id, 
          ...data,
          createdAt: data.createdAt || { toDate: () => new Date() },
          isOptimistic: doc.metadata.hasPendingWrites 
        };
      }) as Message[];
      setMessages(msgs.reverse());
      setLoading(false);
    });

    return () => unsubscribe();
  }, [activeChannel.id]);

  const handleUpload = async (file: File) => {
    if (!file || !user || !canUploadImages) return;
    setIsUploading(true);
    
    try {
      const formData = new FormData();
      formData.append("image", file);
      
      const apiKey = "7c48cbda72b0dbadc9aaed6a3d8a5d16";
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
        method: "POST",
        body: formData,
      });
      
      const data = await res.json();
      
      if (data.success) {
        setImageUrl(data.data.url);
        setShowImageInput(true);
      } else {
        alert("Error al subir la imagen a ImgBB");
      }
    } catch (error) {
      alert("Error de conexión al subir la imagen");
    } finally {
      setIsUploading(false);
    }
  };

  const handlePaste = async (e: React.ClipboardEvent) => {
    if (!canUploadImages) return;
    const items = e.clipboardData.items;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf("image") !== -1) {
        const file = items[i].getAsFile();
        if (file) {
          handleUpload(file);
        }
      }
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() && !imageUrl) return;
    if (!user || isUploading) return;

    const content = inputText.trim();
    const img = canUploadImages ? imageUrl.trim() : "";
    
    setInputText("");
    setImageUrl("");
    setShowImageInput(false);

    try {
      await addDoc(collection(db, "messages"), {
        text: content,
        senderId: user.uid,
        senderName: user.displayName || "Miembro",
        chatId: activeChannel.id,
        imageUrl: img || null,
        createdAt: serverTimestamp()
      });

      const batch = writeBatch(db);
      const notifData = {
        title: `Nuevo mensaje en ${activeChannel.name}`,
        message: content || "📷 Imagen enviada",
        type: "chat",
        link: `/comunidad/chat?channel=${activeChannel.id}`,
        isRead: false,
        createdAt: serverTimestamp()
      };

      if (activeChannel.id.includes("_")) {
        const targetId = activeChannel.id.split('_').find(id => id !== user.uid && id !== "dm");
        if (targetId) {
          const notifRef = doc(collection(db, `users/${targetId}/notifications`));
          batch.set(notifRef, notifData);
        }
      } else {
        const usersSnap = await getDocs(query(collection(db, "users"), limit(50)));
        usersSnap.forEach((uDoc) => {
          if (uDoc.id !== user.uid) {
            const notifRef = doc(collection(db, `users/${uDoc.id}/notifications`));
            batch.set(notifRef, notifData);
          }
        });
      }

      await batch.commit();

    } catch (error) {
      setInputText(content);
      if (canUploadImages) setImageUrl(img);
    }
  };

  return (
    <>
      <ChatMessages 
        messages={messages} 
        loading={loading} 
        user={user} 
        activeChannelName={activeChannel.name} 
      />

      <div className="p-6 border-t border-slate-800 bg-[#020617]/50 shrink-0">
        <form onSubmit={sendMessage} className="max-w-5xl mx-auto space-y-4">
          {canUploadImages && (imageUrl || isUploading) && (
            <div className="relative inline-block group">
              <div className="w-32 h-32 rounded-2xl overflow-hidden border-2 border-blue-500/50 bg-slate-900 shadow-2xl relative">
                {isUploading ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm">
                    <Loader2 className="text-blue-500 animate-spin" size={24} />
                  </div>
                ) : (
                  <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                )}
              </div>
              {!isUploading && (
                <button 
                  type="button" 
                  onClick={() => setImageUrl("")}
                  className="absolute -top-2 -right-2 p-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-full shadow-lg transition-transform hover:scale-110 z-20"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          )}

          <div className="flex gap-4 items-center">
            {canUploadImages && (
              <>
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  ref={fileInputRef} 
                  onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])}
                />
                <button 
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className={`p-4 rounded-2xl border transition-all ${imageUrl ? 'bg-blue-600 border-blue-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-blue-500 hover:border-blue-500/50'}`}
                >
                  <ImageIcon size={24} />
                </button>
              </>
            )}

            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onPaste={handlePaste}
              placeholder={`Mensaje en ${activeChannel.name}...`}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl py-4 px-6 text-white outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 transition-all font-medium"
            />
            <button 
              type="submit"
              disabled={(!inputText.trim() && !imageUrl) || isUploading}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white p-4 rounded-2xl shadow-xl shadow-blue-900/20 transition-all active:scale-95 flex items-center justify-center"
            >
              {isUploading ? <Loader2 className="animate-spin" size={24} /> : <Send size={24} />}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}