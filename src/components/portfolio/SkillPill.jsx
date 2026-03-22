import { useState } from 'react';

export default function SkillPill({ label, color }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <span
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        borderColor: color,
        backgroundColor: isHovered ? color + '22' : 'transparent',
        color: isHovered ? '#f1f5f9' : color,
        boxShadow: isHovered ? `0 0 12px ${color}55` : 'none',
      }}
      className="px-3 py-2 rounded-lg border text-sm font-medium transition-all duration-200 cursor-default inline-block"
    >
      {label}
    </span>
  );
}
