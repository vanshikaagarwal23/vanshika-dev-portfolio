export default function HeroSection() {
  return (
    <section
      id="Home"
      className="relative min-h-screen pt-28 lg:pt-32 pb-20 px-6 lg:px-20 flex items-center overflow-hidden"
    >
      {/* 🔥 BACKGROUND IMAGE (FULL HERO) */}
      <div className="absolute inset-0">
        <img
          src="/profile.jpg"
          alt="background"
          className="w-full h-full object-cover object-top opacity-100 brightness-50 contrast-110 scale-105"
        />
      </div>

      {/* 🔥 DARK OVERLAY (READABILITY) */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* 🔥 TOP → BOTTOM GRADIENT (SOFT BLEND) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-transparent"></div>

      {/* 🔥 BOTTOM FADE (MAIN MAGIC) */}
      <div className="absolute bottom-0 w-full h-56 bg-gradient-to-b from-transparent to-[#0d0a14]" />

      {/* 🔥 LIGHT GLOW (cinematic touch) */}
      <div className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] bg-cyan-500/20 blur-[120px] rounded-full opacity-40" />
      <div className="absolute bottom-[-120px] right-[-120px] w-[400px] h-[400px] bg-lime-400/20 blur-[120px] rounded-full opacity-40" />

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* LEFT CONTENT */}
          <div className="space-y-8">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lime-500/10 border border-lime-500/30 text-xs font-semibold text-lime-200 w-fit backdrop-blur-md">
              ✦ CS Undergraduate · IoT Specialization
            </div>

            {/* Title */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-black tracking-tight leading-tight text-slate-100">
                Vanshika
                <br />
                <span className="text-transparent bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text">
                  Agarwal
                </span>
              </h1>

              <p className="text-xl lg:text-2xl font-semibold text-slate-300">
                Full-Stack Developer & Problem Solver
              </p>
            </div>

            {/* Tagline */}
            <p className="text-slate-400 text-lg leading-relaxed max-w-lg">
              Building scalable software solutions at the intersection of{' '}
              <span className="text-transparent bg-gradient-to-r from-cyan-500 to-lime-400 bg-clip-text font-semibold">
                <br />Full-Stack Engineering & Software Development
              </span>
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#Projects"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-lime-400 text-slate-950 font-semibold transition-all duration-300 hover:scale-105 "
              >
                View Projects
              </a>

              <a
                href="#Contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-slate-700 text-slate-300 font-semibold hover:bg-slate-800/50 transition-all duration-200 backdrop-blur-md"
              >
                Get in Touch
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-9 pt-8">
              {[
                { val: '8.6', label: 'CGPA' },
                { val: '300+', label: 'DSA Solved' },
                { val: '6+', label: 'Certificates' },
              ].map((stat) => (
                <div key={stat.label} className="space-y-2">
                  <div className="text-3xl lg:text-4xl font-black text-transparent bg-gradient-to-r from-cyan-500 via-lime-400 to-lime-400 bg-clip-text">
                    {stat.val}
                  </div>
                  <div className="text-xs font-semibold tracking-widest text-slate-400 uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE REMOVED (optional clean look) */}
          {/* If you want, we can keep it — but cinematic hero looks cleaner without it */}
        </div>
      </div>
    </section>
  );
}