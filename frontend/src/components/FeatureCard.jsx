export default function FeatureCard({ icon, title, description, onClick }) {
  // If onClick is provided, render as a button for accessibility, otherwise render as div
  const Component = onClick ? 'button' : 'div';
  
  return (
    <Component 
      onClick={onClick}
      className={`group relative rounded-2xl border border-sky-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-8 w-full text-left ${onClick ? 'cursor-pointer active:scale-95' : ''}`}
    >
      {/* Gradient accent line */}
      <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-sky-400 to-cyan-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-2xl transition-colors duration-300 group-hover:bg-sky-100">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-bold text-slate-800">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-500">{description}</p>
    </Component>
  );
}
