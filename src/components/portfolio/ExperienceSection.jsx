import SectionHeader from './SectionHeader';

const EXPERIENCE = [
  {
    role: 'Full Stack Developer Intern',
    company: 'Trinova Innovation LLP',
    date: 'Nov 2026 – Jan 2026',
    points: [
      'Developed a full-stack e-commerce web application, implementing end-to-end frontend and backend functionalities.',
      'Designed and integrated RESTful APIs for user authentication, product management, and order processing.',
      'Built responsive UI using React.js and optimized backend services using Node.js and Express.js.',
      'Collaborated in a startup environment, contributing to development, testing, and feature enhancements.',
    ],
  },
  {role: 'Java Intern',
    company: 'Vault of Codes',
    date: 'July 2025 – Aug 2025',
    points: [
      'Developed & maintained Java apps using OOP principles — backend logic, GUI & debugging',
      'Built mini-projects with file handling, Swing GUI & database connectivity',
      'Version control with Git; applied testing, refactoring & documentation',
    ],},
];

export default function ExperienceSection() {
  return (
    <section id="Experience" className="py-20 lg:py-32 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="Experience" subtitle="Where I've Worked" />

        <div className="space-y-6">
          {EXPERIENCE.map((exp, idx) => (
            <div
              key={idx}
              className="p-6 lg:p-8 rounded-xl bg-slate-900/40 border border-slate-800/60 hover:border-slate-700 transition-all duration-300 backdrop-blur-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                {/* Left - Role & Company */}
                <div className="lg:border-r border-slate-800/50 pb-6 lg:pb-0 pr-0 lg:pr-8">
                  <h3 className="text-xl font-bold text-slate-100 mb-2">{exp.role}</h3>
                  <p className="text-sm font-semibold text-lime-300 mb-3">{exp.company}</p>
                  <p className="text-xs text-slate-500 font-medium tracking-wide">{exp.date}</p>
                </div>

                {/* Right - Points */}
                <div className="lg:col-span-2">
                  <ul className="space-y-3">
                    {exp.points.map((point, idx) => (
                      <li key={idx} className="flex gap-4">
                        <span className="text-emrald-500 font-bold text-lg leading-relaxed flex-shrink-0 mt-0.5">
                          ◆
                        </span>
                        <span className="text-slate-300 leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
