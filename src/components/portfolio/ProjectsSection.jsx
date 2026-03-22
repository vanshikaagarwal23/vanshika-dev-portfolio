import SectionHeader from './SectionHeader';
import ProjectCard from './ProjectCard';

const PROJECTS = [
  {
    title: 'Code Path',
    date: 'March 2026 – Present',
    desc: 'Full-stack AI-powered coding assistant supporting structured learning of data structures, algorithms, and core programming concepts. Modular backend with secure auth.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs'],
    metrics: ['AI-Powered', 'Full Stack', 'Secure Auth'],
    color: '#06b6d4',
  },
  {
    title: 'Smart Issue Tracking & Escalation System',
    date: 'Jan 2026 – Feb 2026',
    desc: 'Scalable full-stack app handling 100+ issues with real-time updates <1s latency. 10+ RESTful APIs, role-based auth, deployed with 99% uptime.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'REST APIs'],
    metrics: ['100+ Issues', '<1s Latency', '40% Efficiency↑', '99% Uptime'],
    github: 'https://github.com/vanshikaagarwal23/tracking-system',
    live: 'https://tracking-system-3187offqv-vanshikaagarwal2304-4175s-projects.vercel.app/login',
    color: '#A3E635',
  },
];

export default function ProjectsSection() {
  return (
    <section id="Projects" className="py-20 lg:py-32 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="Projects" subtitle="What I've Built" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
