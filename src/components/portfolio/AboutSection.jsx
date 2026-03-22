import SectionHeader from './SectionHeader';

const COURSES = [
  'Data Structures & Algorithms',
  'Object Oriented Programming',
  'Database Management System',
  'Internet of Things',
  'Full Stack Development',
  'Operating System',
  'Artificial Intelligence',
  'SQL',
];

const EDUCATION = [
  {
    school: 'Pranveer Singh Institute of Technology',
    degree: 'B.Tech – CS (IoT)',
    grade: 'CGPA: 8.6',
    year: '2023–2027',
  },
  {
    school: 'Sheiling House School',
    degree: 'Senior Secondary – ISC (PCM)',
    grade: '93.4%',
    year: '2023',
  },
  {
    school: 'Sheiling House School',
    degree: 'Secondary – ICSE (Science)',
    grade: '94.3%',
    year: '2021',
  },
];

export default function AboutSection() {
  return (
    <section id="About" className="py-20 lg:py-32 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="About Me" subtitle="Who I Am" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Bio Cards */}
          {[
            `I'm a Computer Science undergraduate at Pranveer Singh Institute of Technology, specializing in IoT (CGPA: 8.6). I'm passionate about building scalable software — from RESTful APIs to full-stack applications with real-time capabilities.`,
            `With a strong foundation in data structures, algorithms, and object-oriented programming, I bring both theoretical depth and practical experience in building production-ready systems.`,
          ].map((text, idx) => (
            <div
              key={idx}
              className="p-6 lg:p-8 rounded-xl bg-slate-900/40 border border-slate-800/60 hover:border-slate-700 transition-all duration-300 backdrop-blur-sm"
            >
              <p className="text-slate-300 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        {/* Education Card */}
        <div className="p-6 lg:p-8 rounded-xl bg-slate-900/40 border border-slate-800/60 hover:border-slate-700 transition-all duration-300 backdrop-blur-sm mb-6">
          <h3 className="text-xl font-bold text-slate-100 mb-6">Education</h3>
          <div className="space-y-6">
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="text-sm font-semibold text-lime-300 min-w-fit">{edu.year}</div>
                <div className="flex-1">
                  <div className="font-semibold text-slate-100">{edu.school}</div>
                  <div className="text-sm text-slate-400">{edu.degree}</div>
                  <div className="text-xs text-slate-500 mt-1">{edu.grade}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Courses Card */}
        <div className="p-6 lg:p-8 rounded-xl bg-slate-900/40 border border-slate-800/60 hover:border-slate-700 transition-all duration-300 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-slate-100 mb-6">Key Courses</h3>
          <div className="flex flex-wrap gap-3">
            {COURSES.map((course) => (
              <span
                key={course}
                className="px-4 py-2 rounded-lg bg-lime-400/10 border border-lime-400/30 text-sm font-medium text-lime-200 hover:bg-lime-500/20 transition-all"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
