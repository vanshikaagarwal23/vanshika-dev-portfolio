import SectionHeader from './SectionHeader';
import SkillPill from './SkillPill';

const SKILLS = [
  {
    cat: 'Languages',
    items: ['Java', 'JavaScript', 'Python', 'C/C++', 'SQL'],
    color: '#67e8f9',
  },
  {
    cat: 'Frontend',
    items: ['React.js', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'],
    color: '#a3e635',
  },
  {
    cat: 'Backend & DB',
    items: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'RESTful APIs'],
    color: '#4ade80',
  },
  {
    cat: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Jupyter', 'Vercel', 'Render'],
    color: '#2563eb',
  },
];

export default function SkillsSection() {
  return (
    <section id="Skills" className="py-20 lg:py-32 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="Skills" subtitle="Technical Arsenal" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILLS.map((skill) => (
            <div
              key={skill.cat}
              className="p-6 lg:p-8 rounded-xl bg-slate-900/40 border transition-all duration-300 backdrop-blur-sm hover:border-slate-700"
              style={{ borderColor: skill.color + '40', borderTop: `2px solid ${skill.color}` }}
            >
              <h3 className="text-lg font-bold mb-6 text-slate-100" style={{ color: skill.color }}>
                {skill.cat}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skill.items.map((item) => (
                  <SkillPill key={item} label={item} color={skill.color} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
