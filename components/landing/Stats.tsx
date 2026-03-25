"use client";

const STATS = [
  { label: "Estudiantes", val: "2,500+" },
  { label: "Winrate Promedio", val: "68%" },
  { label: "Trades Registrados", val: "150k+" },
  { label: "Soporte", val: "24/7" },
];

export default function Stats() {
  return (
    <section className="py-20 border-y border-slate-800/50 bg-[#0f172a]/30">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((stat, i) => (
          <div key={i} className="text-center">
            <p className="text-3xl md:text-4xl font-black text-white mb-1">{stat.val}</p>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}