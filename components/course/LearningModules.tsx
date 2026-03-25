"use client";
import { PlayCircle, CheckCircle } from "lucide-react";

interface Lesson {
  id: number;
  week: number;
  title: string;
  description: string;
  isCompleted: boolean;
}

interface LearningModulesProps {
  completedCount: number;
  plan?: string;
}

const LESSONS_DATA: Lesson[] = [
  { id: 1, week: 1, title: "Estructura de Mercado Profesional", description: "Domina la acción del precio institucional.", isCompleted: false },
  { id: 2, week: 2, title: "Liquidez e Inducimiento", description: "Identifica las trampas del mercado antes de operar.", isCompleted: false },
  { id: 3, week: 3, title: "Order Blocks y Breakers", description: "Zonas de alta probabilidad para entradas de precisión.", isCompleted: false },
  { id: 4, week: 4, title: "Gestión de Riesgo de Élite", description: "Cómo sobrevivir y prosperar en cuentas financiadas.", isCompleted: false },
];

export default function LearningModules({ completedCount }: LearningModulesProps) {
  return (
    <div className="bg-[#0f172a] rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
      <div className="p-8 md:p-10">
        <h2 className="text-2xl font-bold text-slate-200 mb-8 flex items-center gap-3">
          <PlayCircle className="w-6 h-6 text-blue-500" /> Aprendizaje
        </h2>
        
        <div className="space-y-4">
          {LESSONS_DATA.map((lesson) => {
            const isLocked = lesson.week > completedCount + 1;
            const isCompleted = lesson.week <= completedCount;

            return (
              <div 
                key={lesson.id}
                className={`group relative bg-[#1e293b]/40 rounded-2xl p-6 flex flex-col lg:flex-row items-center justify-between border-l-4 transition-all ${
                  isCompleted ? "border-emerald-500 bg-emerald-500/5" : 
                  isLocked ? "border-slate-700 opacity-50 cursor-not-allowed" : "border-blue-500 hover:bg-[#1e293b]/60"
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
                    disabled={isLocked}
                    className={`px-8 py-3 rounded-xl font-bold flex items-center gap-3 transition-all ${
                      isCompleted ? "bg-emerald-600 hover:bg-emerald-500 text-white" :
                      isLocked ? "bg-slate-800 text-slate-500" : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20"
                    }`}
                  >
                    <PlayCircle className="w-5 h-5" /> 
                    {isCompleted ? "REPETIR CLASE" : isLocked ? "BLOQUEADO" : "INICIAR CLASE"}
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