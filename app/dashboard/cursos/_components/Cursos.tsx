"use client";
import { PlayCircle, CheckCircle, Lock } from "lucide-react";
import { useRouter } from "next/navigation";

interface Lesson {
  id: number;
  week: number;
  title: string;
  description: string;
}

interface LearningModulesProps {
  completedCount: number;
  plan: string;
}

const LESSONS_DATA: Lesson[] = [
  { id: 1, week: 1, title: "Introducción y Configuración", description: "TradingView y conceptos esenciales." },
  { id: 2, week: 2, title: "Acción del Precio", description: "Estructura de mercado profesional." },
  { id: 3, week: 3, title: "Operatividad", description: "Herramientas y zonas de liquidez." },
  { id: 4, week: 4, title: "Gestión & Psicotrading", description: "Plan de trading inicial y control de emociones." },
  { id: 5, week: 5, title: "SMC y Order Flow I", description: "Conceptos de dinero institucional." },
  { id: 6, week: 6, title: "SMC y Order Flow II", description: "Continuación avanzada de flujo de órdenes." },
  { id: 7, week: 7, title: "Análisis Macroeconómico", description: "Correlaciones (DXY, Oro) y fundamentales." },
  { id: 8, week: 8, title: "Estrategias de Entrada", description: "Confluencias de alta probabilidad." },
  { id: 9, week: 9, title: "Cuentas de Fondeo", description: "Preparación para pasar las pruebas." },
  { id: 10, week: 10, title: "Auditoría de Cuenta", description: "Uso avanzado de Bitácora y Myfxbook." },
  { id: 11, week: 11, title: "Rutina Profesional", description: "Trabajo estructurado de Pre-market y Post-market." },
  { id: 12, week: 12, title: "Práctica Real", description: "Sesiones de backtesting y operativa en vivo." },
];

export default function LearningModules({ completedCount, plan }: LearningModulesProps) {
  const router = useRouter();

  const handleLessonClick = (isLocked: boolean, isUpgradeRequired: boolean) => {
    if (isUpgradeRequired) {
      router.push("/checkout?upgrade=true");
    } else if (isLocked) {
      router.push("/checkout");
    } else {
      // router.push(`/dashboard/class/${lessonId}`);
    }
  };

  return (
    <div className="bg-[#0f172a] rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
      <div className="p-8 md:p-10">
        <h2 className="text-2xl font-bold text-slate-200 mb-8 flex items-center gap-3">
          <PlayCircle className="w-6 h-6 text-blue-500" /> Aprendizaje
        </h2>
        
        <div className="space-y-4">
          {LESSONS_DATA.map((lesson) => {
            // Lógica de acceso según plan
            let hasPlanAccess = false;
            let isUpgradeRequired = false;

            if (plan === "admin" || plan === "3_months") {
              hasPlanAccess = true;
            } else if (plan === "1_month") {
              hasPlanAccess = lesson.week <= 4;
              isUpgradeRequired = lesson.week > 4; 
            } else {
              hasPlanAccess = lesson.week === 1; // Gratis solo ve semana 1
            }

            // Lógica secuencial: Debe completar las anteriores (excepto si están bloqueadas por plan)
            const isSequentialLocked = lesson.week > completedCount + 1 && hasPlanAccess;
            const isCompleted = lesson.week <= completedCount;
            const isLocked = !hasPlanAccess || isSequentialLocked;

            return (
              <div 
                key={lesson.id}
                className={`group relative bg-[#1e293b]/40 rounded-2xl p-6 flex flex-col lg:flex-row items-center justify-between border-l-4 transition-all ${
                  isCompleted ? "border-emerald-500 bg-emerald-500/5" : 
                  isLocked ? "border-slate-700 opacity-50" : "border-blue-500 hover:bg-[#1e293b]/60"
                }`}
              >
                <div className="flex-1 text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start gap-3 mb-2">
                    <span className={`px-3 py-1 text-[10px] font-mono font-bold rounded border uppercase tracking-wider ${
                      isCompleted ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                    }`}>
                      SEMANA {lesson.week}
                    </span>
                    {isCompleted && <CheckCircle className="w-4 h-4 text-emerald-500" />}
                  </div>
                  <h3 className="text-xl font-black text-slate-200 tracking-tight">{lesson.title}</h3>
                  <p className="text-slate-400 mt-1 text-sm font-medium">{lesson.description}</p>
                </div>

                <div className="mt-6 lg:mt-0">
                  <button 
                    onClick={() => handleLessonClick(isLocked, isUpgradeRequired)}
                    className={`px-8 py-3 rounded-xl font-bold flex items-center gap-3 transition-all ${
                      isCompleted ? "bg-emerald-600 hover:bg-emerald-500 text-white" :
                      isLocked ? "bg-slate-800 text-slate-500 hover:text-white" : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20"
                    }`}
                  >
                    {isLocked ? <Lock className="w-5 h-5" /> : <PlayCircle className="w-5 h-5" />} 
                    {isCompleted ? "REPETIR CLASE" : 
                     isUpgradeRequired ? "MEJORAR PLAN" : 
                     isSequentialLocked ? "COMPLETA ANTERIORES" : 
                     !hasPlanAccess ? "DESBLOQUEAR" : "INICIAR CLASE"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}