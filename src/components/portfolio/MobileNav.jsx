export default function MobileNav({
  menuOpen,
  setMenuOpen,
  navLinks,
  onNavigate,
}) {
  return (
    <>
      {/* Mobile Top Bar */}
      <div className="fixed top-0 left-0 right-0 h-14 lg:hidden bg-slate-950/90 backdrop-blur-lg border-b border-slate-800 flex items-center justify-between px-4 z-40">
        <span className="text-sm font-bold tracking-wide text-slate-100">VANSHIKA</span>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-xl text-slate-300 hover:text-slate-100 transition-colors"
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed top-14 left-0 right-0 lg:hidden bg-slate-950/95 backdrop-blur-lg border-b border-slate-800 z-30">
          <div className="flex flex-col gap-1 p-4">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => onNavigate(link)}
                className="px-4 py-3 text-sm font-semibold tracking-wide uppercase text-slate-300 hover:text-cyan-500 hover:bg-pink-500/5 rounded-lg transition-all text-left"
              >
                {link}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
