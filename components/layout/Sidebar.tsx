"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy, doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { PlayCircle, CheckCircle, Lock, Loader2 } from "lucide-react";
import { useAuth } from "@/components/auth/AccessGuard";

interface Lesson { id: string; week: number; title: string; }

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { plan } = useAuth();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const user = auth.currentUser;
      if (!user) return;
      const userSnap = await getDoc(doc(db, "users", user.uid));
      if (userSnap.exists()) setCompletedLessons(userSnap.data().completedLessons || []);

      const q = query(collection(db, "lessons"), orderBy("week", "asc"));
      const querySnapshot = await getDocs(q);
      const lessonsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Lesson[];
      setLessons(lessonsData);
      setLoading(false);
    };

    const unsub = auth.onAuthStateChanged(user => { if (user) fetchData(); });
    return () => unsub();
  }, []);

  if (loading) return (
    <aside className="w-80 bg-[#0f172a] border-r border-slate-800 flex items-center justify-center h-full hidden lg:flex">
      <Loader2 className="animate-spin text-blue-500 w-8 h-8" />
    </aside>
  );

  return (
    <aside className="w-80 bg-[#0f172a] border-r border-slate-800 flex flex-col h-full overflow-y-auto hidden lg:flex">
      <div className="p-6 border-b border-slate-800 sticky top-0 bg-[#0f172a] z-10">
        <h2 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Módulos</h2>
        <h3 className="text-xl font-black text-white tracking-tight">Entrenamiento Pro</h3>
      </div>
      <div className="flex-1 p-4 space-y-2">
        {lessons.map((lesson, index) => {
          let hasPlanAccess = plan === "admin" || plan === "3_months";
          if (plan === "1_month") hasPlanAccess = lesson.week <= 4;
          if (plan === "none") hasPlanAccess = lesson.week === 1;

          const isActive = pathname === `/dashboard/class/${lesson.id}`;
          const isCompleted = completedLessons.includes(lesson.id);
          const isSequentialLocked = index > 0 && !completedLessons.includes(lessons[index - 1].id);
          const isLocked = !hasPlanAccess || isSequentialLocked;
          
          return (
            <button 
              key={lesson.id} 
              onClick={() => {
                if (!hasPlanAccess) router.push(plan === "1_month" ? "/checkout?upgrade=true" : "/checkout");
                else if (!isLocked) router.push(`/dashboard/class/${lesson.id}`);
              }}
              className={`w-full text-left flex items-start gap-4 p-4 rounded-xl transition-all ${
                isActive ? "bg-blue-600/10 border border-blue-500/30" : 
                isLocked ? "opacity-50 cursor-not-allowed hover:bg-slate-800/50" : "hover:bg-[#1e293b]/50 border border-transparent"
              }`}
            >
              <div className="mt-0.5">
                {isCompleted ? <CheckCircle className="w-5 h-5 text-emerald-500" /> : 
                 isLocked ? <Lock className="w-5 h-5 text-slate-600" /> : 
                 <PlayCircle className={`w-5 h-5 ${isActive ? "text-blue-500" : "text-slate-400"}`} />}
              </div>
              <div>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Semana {lesson.week}</span>
                <h4 className={`text-sm font-bold leading-snug ${isActive ? "text-blue-400" : "text-slate-200"}`}>{lesson.title}</h4>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}