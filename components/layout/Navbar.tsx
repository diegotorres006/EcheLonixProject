"use client";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { auth } from "@/lib/firebase"; 
import { signOut } from "firebase/auth";
import { Settings, LogOut, Menu, UserCircle, Lock } from "lucide-react";
import NotificationDropdown from "./NotificationDropdown";
import { useAuth } from "../auth/AccessGuard";
import { useState } from "react";
import ProfileSettingsModal from "../user/ProfileSettingsModal";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, role } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const isGuest = role === "guest";
  const isPaid = role === "pro" || role === "admin" || role !== "user"; 

  const handleLogout = async () => {
    if (isGuest) {
      router.push("/");
    } else {
      try {
        await signOut(auth);
        router.push("/login");
      } catch (error) {
        console.error(error);
      }
    }
  };

  const navLinks = [
    { 
      name: "Dashboard", 
      href: isGuest ? "/dashboard?guest=true" : "/dashboard",
      locked: false 
    },
    { 
      name: "Comunidad", 
      href: "/comunidad", 
      locked: isGuest || (!isPaid && (role as string) !== "admin") 
    },
    { 
      name: "Recursos", 
      href: "/recursos", 
      locked: isGuest || (!isPaid && (role as string) !== "admin") 
    },
  ];

  const getLinkClasses = (href: string, isMobile = false, locked = false) => {
    const isActive = pathname === href;
    if (locked) return "text-slate-600 cursor-not-allowed flex items-center justify-between opacity-50 px-4 py-2 font-bold";
    
    if (isMobile) {
      return isActive 
        ? "text-blue-400 bg-blue-600/10 border-l-2 border-blue-500 rounded-none font-black px-4 py-2" 
        : "text-slate-300 hover:text-blue-400 hover:bg-slate-800 transition-colors font-bold px-4 py-2";
    }
    return isActive 
      ? "text-blue-400 bg-blue-600/10 border border-blue-500/30 rounded-xl px-4 py-2 font-black shadow-[0_0_15px_rgba(59,130,246,0.1)]" 
      : "text-slate-400 hover:text-white hover:bg-slate-800/50 transition-all font-bold px-4 py-2 rounded-xl border border-transparent";
  };

  return (
    <>
      <div className="navbar bg-[#0f172a] border-b border-slate-800 sticky top-0 z-50 px-4 lg:px-8 shadow-md">
        <div className="navbar-start">
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-ghost lg:hidden text-slate-300 hover:bg-slate-800">
              <Menu className="h-5 w-5" />
            </label>
            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-xl bg-[#0b1120] rounded-box w-52 border border-slate-800 text-slate-300 overflow-hidden">
              {navLinks.map((link) => (
                <li key={link.name}>
                  {link.locked ? (
                    <div className={getLinkClasses(link.href, true, true)}>
                      {link.name} <Lock size={12} />
                    </div>
                  ) : (
                    <Link href={link.href} className={getLinkClasses(link.href, true)}>
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
          
          <Link href={isGuest ? "/dashboard?guest=true" : "/dashboard"} className="flex items-center gap-3 hover:opacity-80 transition-opacity ml-2 lg:ml-0">
            <img 
              src="/log.jpg" 
              alt="Echelonix Logo" 
              className="w-9 h-9 rounded-full border border-blue-500/30 shadow-lg shadow-blue-500/10"
            />
            <span className="font-black text-xl tracking-tighter text-white hidden sm:block">
              ECHELONIX
            </span>
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                {link.locked ? (
                  <div className={getLinkClasses(link.href, false, true)} title="Acceso exclusivo para miembros">
                    {link.name} <Lock size={14} className="ml-2" />
                  </div>
                ) : (
                  <Link href={link.href} className={getLinkClasses(link.href)}>
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="navbar-end gap-3">
          <NotificationDropdown user={user} />

          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar border border-slate-700 hover:border-blue-500 transition-colors">
              <div className="w-9 h-9 rounded-full flex items-center justify-center bg-[#1e293b] overflow-hidden">
                {user?.photoURL ? (
                  <img src={user.photoURL} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <UserCircle className="w-6 h-6 text-blue-500" />
                )}
              </div>
            </label>
            <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow-2xl menu menu-sm dropdown-content bg-[#0f172a] rounded-box w-60 border border-slate-700">
              <li className="menu-title px-4 py-2 text-xs font-black opacity-60 uppercase tracking-widest text-blue-500 border-b border-slate-800 mb-2">
                Cuenta {role.toUpperCase()}
              </li>
              <div className="px-4 pb-2">
                 <p className="font-black text-white text-base truncate">{user?.displayName || "Trader Echelonix"}</p>
                 <p className="text-xs text-slate-500 truncate font-medium">
                   {isPaid ? "Suscripción Activa" : "Acceso Limitado"}
                 </p>
              </div>
              <li>
                <button onClick={() => setIsModalOpen(true)} className="hover:bg-slate-800 text-slate-300 font-bold transition-colors w-full text-left flex items-center">
                  <Settings className="w-4 h-4 mr-2 text-slate-500" /> Configuración
                </button>
              </li>
              <div className="divider my-1 before:bg-slate-800 after:bg-slate-800"></div>
              <li>
                <button onClick={handleLogout} className="text-rose-400 hover:bg-rose-500/10 hover:text-rose-400 font-bold transition-colors">
                  <LogOut className="w-4 h-4 mr-2" /> Cerrar Sesión
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <ProfileSettingsModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}