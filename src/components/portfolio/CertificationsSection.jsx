import SectionHeader from './SectionHeader';

const CERTS = [
  { title: 'AI Agents Workshop', issuer: 'GeeksforGeeks & UiPath' },
  { title: 'YUVA AI For All', issuer: 'TCS iON' },
  { title: 'Web Development Workshop', issuer: 'Microsoft Learn Student Ambassadors' },
  { title: 'Introduction to IoT', issuer: 'Cisco' },
  { title: 'AI Premier & Generative AI', issuer: 'Infosys Springboard' },
  { title: 'LeetCode Problem Solving Badge', issuer: '300+ DSA Problems Solved' },
];

export default function CertificationsSection() {
  return (
    <section id="Certifications" className="py-20 lg:py-32 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="Certifications" subtitle="Achievements & Recognition" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTS.map((cert, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-slate-900/40 border border-slate-800/60 hover:border-slate-700 transition-all duration-300 backdrop-blur-sm hover:scale-105 transform"
            >
              <div className="text-3xl mb-4"></div>
              <h3 className="text-lg font-bold text-slate-100 mb-2 leading-snug">{cert.title}</h3>
              <p className="text-sm text-slate-400">{cert.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
