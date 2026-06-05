export default function StatsCard({ value, label, icon }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-sky-100 bg-white/80 p-5 shadow-card backdrop-blur-sm transition-all duration-300 hover:shadow-card-hover">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-cyan-400 text-2xl text-white shadow-soft">
        {icon}
      </div>
      <div>
        <p className="text-2xl font-extrabold tracking-tight text-slate-800">{value}</p>
        <p className="text-sm text-slate-500">{label}</p>
      </div>
    </div>
  );
}
