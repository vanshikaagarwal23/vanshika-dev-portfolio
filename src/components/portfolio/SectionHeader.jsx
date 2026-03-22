export default function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-12 lg:mb-16">
      <p className="text-sm font-semibold tracking-widest text-lime-300 uppercase mb-2">
        {subtitle}
      </p>
      <h2 className="text-4xl lg:text-5xl font-black text-slate-100 mb-4">{title}</h2>
      <div className="h-1 w-16 bg-gradient-to-r from-cyan-500 to-lime-400 rounded-full" />
    </div>
  );
}
