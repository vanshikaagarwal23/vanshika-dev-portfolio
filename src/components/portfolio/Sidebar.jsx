import { useState } from 'react';

export default function Sidebar({ navLinks, activeSection, onNavigate }) {
  const [hoveredNav, setHoveredNav] = useState(null);

  return (
    <nav className="fixed left-0 top-0 bottom-0 w-56 hidden lg:flex flex-col items-center py-8 px-6 bg-slate-950/85 backdrop-blur-lg border-r border-slate-800 z-100 gap-0">
      {/* Logo */}
      <div className="mb-12 text-center">
        <div className="text-2xl font-black tracking-wider bg-gradient-to-r from-cyan-500 via-lime-400 to-lime-300 bg-clip-text text-transparent font-mono">
          VA
        </div>  
      </div>

      {/* Nav Links */}
      <div className="flex flex-col gap-1 w-full flex-1">
        {navLinks.map((link) => (
          <button
            key={link}
            onClick={() => onNavigate(link)}
            onMouseEnter={() => setHoveredNav(link)}
            onMouseLeave={() => setHoveredNav(null)}
            className={`flex items-center gap-3 px-6 py-2.5 text-xs font-semibold tracking-wide uppercase transition-all duration-200 w-full text-left ${
              activeSection === link
                ? 'text-cyan-500 bg-pink-500/10 border-l-2 border-cyan-500'
                : hoveredNav === link
                ? 'text-slate-200 bg-purple-500/10'
                : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current flex-shrink-0" />
            <span className="flex-1">{link}</span>
          </button>
        ))}
      </div>

      {/* Social Links */}
      <div className="flex gap-3 mt-6">
        <a
          href="https://linkedin.com/in/vanshikaagarwal23"
          target="_blank"
          rel="noreferrer"
          className="w-9 h-9 rounded-lg bg-lime-500/20 border border-lime-500/30 text-lime-300 text-xs font-bold flex items-center justify-center hover:bg-lime-500/30 transition-all"
          title="LinkedIn"
        >
          in
        </a>
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="w-9 h-9 rounded-lg bg-lime-500/20 border border-lime-500/30 text-lime-400 text-xs font-bold flex items-center justify-center hover:bg-lime-500/30 transition-all"
          title="GitHub"
        >
          gh
        </a>
      </div>
    </nav>
  );
}
