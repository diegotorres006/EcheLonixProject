"use client";
import React, { useEffect, useRef, useState } from "react";
import { MessageSquare, Loader2, X, ChevronLeft, ChevronRight } from "lucide-react";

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

interface ChatMessagesProps {
  messages: Message[];
  loading: boolean;
  user: any;
  activeChannelName: string;
}

export default function ChatMessages({ messages, loading, user, activeChannelName }: ChatMessagesProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const imageMessages = messages.filter(m => m.imageUrl);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const openLightbox = (messageId: string) => {
    const index = imageMessages.findIndex(m => m.id === messageId);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  const closeLightbox = () => setLightboxIndex(null);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null && lightboxIndex < imageMessages.length - 1) {
      setLightboxIndex(lightboxIndex + 1);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null && lightboxIndex > 0) {
      setLightboxIndex(lightboxIndex - 1);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-blue-500" size={40} />
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">Sincronizando Mensajes...</p>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center opacity-20 gap-4">
        <MessageSquare size={60} />
        <p className="font-black uppercase tracking-[0.4em] text-xs">No hay actividad en {activeChannelName}</p>
      </div>
    );
  }

  return (
    <>
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth scrollbar-hide h-full"
      >
        {messages.map((m) => {
          const isMe = m.senderId === user?.uid;
          return (
            <div key={m.id} className={`flex ${isMe ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-2`}>
              <div className={`max-w-[85%] md:max-w-[70%] space-y-1 ${isMe ? "items-end text-right" : "items-start text-left"}`}>
                {!isMe && <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest ml-1">{m.senderName}</p>}
                
                <div className={`relative p-4 rounded-3xl text-sm font-medium shadow-xl transition-all ${
                  isMe 
                    ? "bg-blue-600 text-white rounded-tr-none" 
                    : "bg-[#0f172a] text-slate-300 border border-slate-800 rounded-tl-none"
                } ${m.isOptimistic ? "opacity-70" : ""}`}>
                  
                  {m.imageUrl && (
                    <div 
                      className="mb-3 rounded-2xl overflow-hidden border border-white/10 cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => openLightbox(m.id)}
                    >
                      <img src={m.imageUrl} alt="Análisis" className="w-full h-auto object-cover max-h-80" />
                    </div>
                  )}
                  
                  {m.text && <p className="whitespace-pre-wrap">{m.text}</p>}
                  
                  {m.isOptimistic && (
                    <div className="absolute -left-6 top-1/2 -translate-y-1/2">
                      <Loader2 size={12} className="animate-spin text-slate-600" />
                    </div>
                  )}
                </div>
                
                <p className="text-[8px] text-slate-600 font-bold uppercase tracking-tighter px-1">
                  {m.createdAt?.toDate 
                    ? m.createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    : "Enviando..."}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {lightboxIndex !== null && (
        <div 
          className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-md flex items-center justify-center animate-in fade-in duration-200"
          onClick={closeLightbox}
        >
          <button 
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-50"
          >
            <X size={24} />
          </button>

          {lightboxIndex > 0 && (
            <button 
              onClick={prevImage}
              className="absolute left-4 md:left-12 p-4 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-50"
            >
              <ChevronLeft size={32} />
            </button>
          )}

          <img 
            src={imageMessages[lightboxIndex].imageUrl} 
            alt="Visor de imagen" 
            className="max-w-[90vw] max-h-[85vh] object-contain select-none cursor-default"
            onClick={(e) => e.stopPropagation()}
          />

          {lightboxIndex < imageMessages.length - 1 && (
            <button 
              onClick={nextImage}
              className="absolute right-4 md:right-12 p-4 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-50"
            >
              <ChevronRight size={32} />
            </button>
          )}

          <div className="absolute bottom-8 left-0 right-0 text-center text-white/70 text-sm font-medium pointer-events-none">
            {imageMessages[lightboxIndex].senderName} • {
              imageMessages[lightboxIndex].createdAt?.toDate 
                ? imageMessages[lightboxIndex].createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                : ""
            }
          </div>
        </div>
      )}
    </>
  );
}