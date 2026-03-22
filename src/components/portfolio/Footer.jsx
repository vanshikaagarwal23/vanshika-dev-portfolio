export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/50 bg-slate-950/50 backdrop-blur-sm mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-20 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm text-slate-400">
              &copy; {currentYear} Vanshika Agarwal. All rights reserved.
            </p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-xs text-slate-500 font-medium tracking-wide">
              Built with <span className="text-pink-500">❤</span> using React + Vite & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
