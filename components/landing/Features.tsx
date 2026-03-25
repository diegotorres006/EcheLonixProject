"use client";
import { TrendingUp, BookOpen, Users } from "lucide-react";

export default function Features() {
  return (
    <section id="features" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-6 uppercase">
            Tecnología para <span className="text-blue-600">Ganadores</span>
          </h2>
          <p className="text-slate-500 font-medium max-w-xl mx-auto uppercase tracking-widest text-xs">
            Diseñado por traders, para traders institucionales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<TrendingUp size={32} />} 
            title="Terminal Analítica" 
            desc="Bitácora automatizada que calcula tu P&L real, efectividad y Drawdown sin errores manuales."
            color="blue"
          />
          <FeatureCard 
            icon={<BookOpen size={32} />} 
            title="Academia VIP" 
            desc="Ruta de aprendizaje desde cero hasta avanzado con mentorías en vivo semanales y contenido grabado."
            color="emerald"
          />
          <FeatureCard 
            icon={<Users size={32} />} 
            title="Comunidad Élite" 
            desc="Comparte análisis con otros traders, accede a señales de alta probabilidad y escala en el ranking."
            color="indigo"
          />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, desc, color }: { icon: any, title: string, desc: string, color: string }) {
  const colors: any = {
    blue: "text-blue-500 bg-blue-500/10 hover:border-blue-500/40",
    emerald: "text-emerald-500 bg-emerald-500/10 hover:border-emerald-500/40",
    indigo: "text-indigo-500 bg-indigo-500/10 hover:border-indigo-500/40"
  };

  return (
    <div className={`bg-[#0f172a] p-10 rounded-[2.5rem] border border-slate-800 transition-all group ${colors[color]}`}>
      <div className={`p-4 rounded-2xl w-fit mb-8 group-hover:scale-110 transition-transform ${colors[color].split(' ')[1]} ${colors[color].split(' ')[0]}`}>
        {icon}
      </div>
      <h3 className="text-2xl font-black text-white mb-4 tracking-tight">{title}</h3>
      <p className="text-slate-400 font-medium leading-relaxed">{desc}</p>
    </div>
  );
}