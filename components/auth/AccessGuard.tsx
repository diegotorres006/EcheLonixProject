"use client";
import { useEffect, useState, createContext, useContext } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Loader2, RefreshCw } from "lucide-react";

type PlanType = "none" | "1_month" | "3_months" | "admin";

const AuthContext = createContext<{ user: any; role: string; plan: PlanType; loading: boolean }>({
  user: null,
  role: "guest",
  plan: "none",
  loading: true,
});

export const useAuth = () => useContext(AuthContext);

export default function AccessGuard({ children }: { children: React.ReactNode }) {
  const [authState, setAuthState] = useState<{ user: any; role: string; plan: PlanType; loading: boolean }>({
    user: null,
    role: "guest",
    plan: "none",
    loading: true,
  });
  const [error, setError] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isGuestMode = searchParams.get("guest") === "true";

  useEffect(() => {
    const safetyTimeout = setTimeout(() => {
      if (authState.loading) {
        setError(true);
      }
    }, 8000);

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      try {
        if (user) {
          let userDoc = await getDoc(doc(db, "users", user.uid));
          let data = userDoc.exists() ? userDoc.data() : {};
          
          let role = data.role || "user";
          let plan = data.plan || "none";
          let needsUpdate = false;

          if ((user.email === "juandiegotorresmaldonado49@gmail.com" || user.email === "juandiegorresmaldonado49@gmail.com") && (role !== "admin" || plan !== "admin")) {
            role = "admin";
            plan = "admin";
            needsUpdate = true;
          } else if (user.email === "diegotm0123@gmail.com" && plan !== "3_months") {
            role = "user";
            plan = "3_months";
            needsUpdate = true;
          }

          if (needsUpdate) {
            await setDoc(doc(db, "users", user.uid), { role, plan }, { merge: true });
          }

          setAuthState({ user, role, plan, loading: false });
          setError(false);

          if (role === "admin") {
            if (pathname === "/" || pathname === "/login" || pathname.startsWith("/dashboard") || pathname.startsWith("/recursos")) {
              router.replace("/admin");
              return;
            }
            if (pathname.startsWith("/comunidad/chat")) {
              router.replace("/admin/chat");
              return;
            }
            if (pathname === "/comunidad") {
              router.replace("/admin/entradas");
              return;
            }
          }

          if (role !== "admin") {
            if (pathname === "/" || pathname === "/login") {
              router.replace("/dashboard");
              return;
            }
            if (pathname.startsWith("/admin")) {
              router.replace("/dashboard");
              return;
            }
          }

          const isUnpaid = plan === "none" || role === "guest";
          if (isUnpaid && (pathname.startsWith("/comunidad") || pathname.startsWith("/dashboard/bitacora"))) {
            router.replace("/checkout");
            return;
          }

        } else if (isGuestMode) {
          setAuthState({ user: null, role: "guest", plan: "none", loading: false });
          setError(false);
          if (pathname.startsWith("/admin") || pathname.startsWith("/comunidad") || pathname.startsWith("/dashboard/bitacora")) {
            router.replace("/checkout");
            return;
          }
        } else {
          setAuthState({ user: null, role: "guest", plan: "none", loading: false });
          if (pathname !== "/login" && pathname !== "/register") {
            router.replace("/login");
            return;
          }
        }
      } catch (err) {
        setError(true);
      } finally {
        clearTimeout(safetyTimeout);
      }
    });

    return () => {
      unsubscribe();
      clearTimeout(safetyTimeout);
    };
  }, [router, pathname, isGuestMode]);

  if (error) {
    return (
      <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center font-sans p-6 text-center">
        <div className="bg-slate-900/50 border border-slate-800 p-10 rounded-[2.5rem] max-w-sm space-y-6">
          <div className="bg-amber-500/10 w-20 h-20 rounded-3xl flex items-center justify-center text-amber-500 mx-auto border border-amber-500/20">
            <RefreshCw size={32} />
          </div>
          <h2 className="text-white font-black uppercase tracking-tighter text-xl">Error de Conexión</h2>
          <button onClick={() => window.location.reload()} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-2xl transition-all uppercase text-[10px] tracking-widest">
            REINTENTAR ACCESO
          </button>
        </div>
      </div>
    );
  }

  if (authState.loading && pathname !== "/" && pathname !== "/login" && pathname !== "/register") {
    return (
      <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center font-sans">
        <Loader2 className="animate-spin text-blue-500 w-10 h-10 mb-6" />
        <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] animate-pulse">Sincronizando Credenciales...</p>
      </div>
    );
  }

  return <AuthContext.Provider value={authState}>{children}</AuthContext.Provider>;
}