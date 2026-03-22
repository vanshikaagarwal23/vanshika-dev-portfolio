import { useState } from 'react';

export default function ProjectCard({
  title,
  date,
  desc,
  tech,
  metrics,
  color,
  github,
  live,
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        borderColor: isHovered ? color : 'rgba(255,255,255,0.08)',
        boxShadow: isHovered
          ? `0 0 32px ${color}33, inset 0 0 0 1px ${color}33`
          : 'none',
        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
      }}
      className="p-6 lg:p-8 rounded-xl bg-slate-900/40 border transition-all duration-300 backdrop-blur-sm flex flex-col gap-4"
    >
      {/* Accent Bar */}
      <div className="h-1 w-12 rounded-full" style={{ backgroundColor: color }} />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-100" style={{ color }}>
            {title}
          </h3>
          <p className="text-sm text-slate-400 mt-1">{date}</p>
        </div>

        {/* Links */}
        {(github || live) && (
          <div className="flex gap-3">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                style={{ borderColor: color, color }}
                className="px-4 py-2 rounded-lg border text-sm font-semibold hover:bg-slate-800/50 transition-all"
              >
                GitHub
              </a>
            )}
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noreferrer"
                style={{ backgroundColor: color }}
                className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-950 hover:opacity-90 transition-all"
              >
                Live
              </a>
            )}
          </div>
        )}
      </div>

      {/* Description */}
      <p className="text-slate-300 leading-relaxed flex-1">{desc}</p>

      {/* Metrics */}
      <div className="flex flex-wrap gap-2">
        {metrics.map((metric) => (
          <span
            key={metric}
            style={{
              backgroundColor: color + '22',
              borderColor: color + '55',
              color,
            }}
            className="px-3 py-1 rounded-lg text-xs font-semibold border"
          >
            {metric}
          </span>
        ))}
      </div>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/50">
        {tech.map((t) => (
          <span key={t} className="text-xs font-medium text-slate-400 px-2 py-1">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
