"use client";
import { useState } from "react";
import { auth, db, googleProvider } from "@/lib/firebase"; 
import { createUserWithEmailAndPassword, signInWithPopup, updateProfile } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { Mail, Lock, Loader2, ArrowRight, User } from "lucide-react";
import Link from "next/link";
import AuthLayout from "@/components/auth/AuthLayout";
import AuthCard from "@/components/auth/AuthCard";
import AuthInput from "@/components/auth/AuthInput";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleUserRoutingAndRoles = async (user: any, providedName: string = "") => {
    try {
      const userRef = doc(db, "users", user.uid);
      const userDoc = await getDoc(userRef);
      
      let data = userDoc.exists() ? userDoc.data() : {};
      let role = "user";
      let plan = "none";

      if (user.email === "juandiegotorresmaldonado49@gmail.com") {
        role = "admin";
        plan = "admin";
      } else if (user.email === "diegotm0123@gmail.com") {
        role = "user";
        plan = "3_months";
      }

      await setDoc(userRef, {
        email: user.email,
        role,
        plan,
        academyName: providedName || user.displayName || "Trader Élite",
        photoUrl: user.photoURL || "",
        displayName: providedName || user.displayName || "",
        initialBalance: 0,
        createdAt: data.createdAt || new Date().toISOString(),
        completedLessons: data.completedLessons || []
      }, { merge: true });

      if (role === "admin") {
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }

    } catch (err) {
      console.error("Error en el registro:", err);
      router.push("/dashboard");
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      await handleUserRoutingAndRoles(userCredential.user, name);
    } catch (err: any) {
      setError("Error al crear la cuenta. Intenta de nuevo.");
      setLoading(false);
    }
  };

  const handleGoogleRegister = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await handleUserRoutingAndRoles(result.user);
    } catch (err: any) {
      setError("Error al registrarse con Google.");
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <AuthCard 
        title="Crear Cuenta" 
        subtitle="Inicia tu formación profesional hoy."
        error={error}
      >
        <form onSubmit={handleRegister} className="space-y-5">
          <AuthInput 
            label="Nombre de Trader"
            icon={User}
            type="text"
            placeholder="Ej. John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <AuthInput 
            label="Email"
            icon={Mail}
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <AuthInput 
            label="Password"
            icon={Lock}
            type="password"
            placeholder="Mínimo 6 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button 
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <>REGISTRARSE <ArrowRight size={20}/></>}
          </button>
        </form>

        <div className="relative my-8 text-center">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-800"></div></div>
          <span className="relative bg-[#0f172a] px-4 text-[10px] font-black text-slate-600 uppercase tracking-widest">O únete con</span>
        </div>

        <button 
          onClick={handleGoogleRegister}
          disabled={loading}
          type="button"
          className="w-full bg-[#020617] border border-slate-800 hover:bg-slate-800/50 text-slate-200 font-bold py-3 rounded-2xl transition-all flex items-center justify-center gap-3 group text-sm mb-6 disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="animate-spin w-5 h-5 text-slate-400" />
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
          )}
          <span>Continuar con Google</span>
        </button>

        <p className="text-center text-slate-500 text-xs font-medium">
          ¿Ya tienes cuenta? <Link href="/login" className="text-blue-500 font-black hover:text-blue-400 underline underline-offset-8 decoration-2">INICIAR SESIÓN</Link>
        </p>
      </AuthCard>
    </AuthLayout>
  );
}