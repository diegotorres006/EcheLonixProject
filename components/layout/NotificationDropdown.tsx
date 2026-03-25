"use client";
import React, { useState, useEffect, useRef } from "react";
import { Bell, CheckCircle2, MessageSquare, BookOpen, Settings, Info } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, onSnapshot, doc, updateDoc, writeBatch } from "firebase/firestore";
import { useRouter } from "next/navigation";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "chat" | "material" | "admin" | "info";
  link: string;
  isRead: boolean;
  createdAt: any;
}

interface NotificationDropdownProps {
  user: any;
}

export default function NotificationDropdown({ user }: NotificationDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, `users/${user.uid}/notifications`),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const notifs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Notification[];
      
      setNotifications(notifs);
    });

    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const getIcon = (type: string) => {
    switch (type) {
      case "chat": return <MessageSquare size={16} className="text-blue-500" />;
      case "material": return <BookOpen size={16} className="text-emerald-500" />;
      case "admin": return <Settings size={16} className="text-amber-500" />;
      default: return <Info size={16} className="text-slate-400" />;
    }
  };

  const handleNotificationClick = async (notif: Notification) => {
    if (!notif.isRead && user) {
      const notifRef = doc(db, `users/${user.uid}/notifications`, notif.id);
      await updateDoc(notifRef, { isRead: true });
    }
    setIsOpen(false);
    if (notif.link) {
      router.push(notif.link);
    }
  };

  const markAllAsRead = async () => {
    if (!user || unreadCount === 0) return;
    const batch = writeBatch(db);
    notifications.filter(n => !n.isRead).forEach(n => {
      const ref = doc(db, `users/${user.uid}/notifications`, n.id);
      batch.update(ref, { isRead: true });
    });
    await batch.commit();
  };

  if (!user) {
    return (
      <button className="btn btn-ghost btn-circle btn-sm text-slate-400 opacity-50 cursor-not-allowed">
        <Bell className="h-5 w-5" />
      </button>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="btn btn-ghost btn-circle btn-sm text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
      >
        <div className="indicator">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="badge badge-xs bg-blue-500 border-none indicator-item shadow-[0_0_10px_rgba(59,130,246,0.5)]">
              {unreadCount}
            </span>
          )}
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-4 w-80 bg-[#0f172a] rounded-2xl shadow-2xl border border-slate-700 z-50 overflow-hidden flex flex-col max-h-[80vh]">
          <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
            <h3 className="font-black text-white tracking-tight">Notificaciones</h3>
            {unreadCount > 0 && (
              <button 
                onClick={markAllAsRead}
                className="text-[10px] flex items-center gap-1 text-blue-500 hover:text-blue-400 font-bold uppercase tracking-widest transition-colors"
              >
                <CheckCircle2 size={12} /> Marcar leídas
              </button>
            )}
          </div>

          <div className="overflow-y-auto flex-1 scrollbar-hide">
            {notifications.length === 0 ? (
              <div className="p-8 text-center flex flex-col items-center justify-center text-slate-500 gap-2">
                <Bell size={32} className="opacity-20" />
                <p className="text-xs font-bold uppercase tracking-widest">No hay notificaciones</p>
              </div>
            ) : (
              <div className="flex flex-col">
                {notifications.map((notif) => (
                  <button
                    key={notif.id}
                    onClick={() => handleNotificationClick(notif)}
                    className={`p-4 text-left border-b border-slate-800/50 transition-colors hover:bg-slate-800/50 flex gap-4 items-start ${!notif.isRead ? 'bg-blue-900/10' : ''}`}
                  >
                    <div className={`p-2 rounded-xl shrink-0 ${!notif.isRead ? 'bg-blue-600/20' : 'bg-slate-800'}`}>
                      {getIcon(notif.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm truncate ${!notif.isRead ? 'font-black text-white' : 'font-bold text-slate-300'}`}>
                        {notif.title}
                      </p>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                        {notif.message}
                      </p>
                      <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-2">
                        {notif.createdAt?.toDate ? notif.createdAt.toDate().toLocaleDateString() : 'Reciente'}
                      </p>
                    </div>
                    {!notif.isRead && (
                      <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-2 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></div>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}