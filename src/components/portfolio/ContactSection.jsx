import SectionHeader from './SectionHeader';

const CONTACT_LINKS = [
  { label: 'vanshikaagarwal2304@gmail.com', url: 'mailto:vanshikaagarwal2304@gmail.com' },
  { label: '+91-91400-03554', url: 'tel:+919140003554' },
  { label: 'linkedin.com/in/vanshikaagarwal23', url: 'https://linkedin.com/in/vanshikaagarwal23' },
  { label: 'GitHub', url: 'https://github.com' },
  { label: 'LeetCode', url: 'https://leetcode.com' },
  { label: 'GeeksforGeeks', url: 'https://geeksforgeeks.org' },
];

export default function ContactSection() {
  return (
    <section id="Contact" className="py-20 lg:py-32 px-6 lg:px-20">
      <div className="max-w-4xl mx-auto">
        <SectionHeader title="Contact" subtitle="Let's Connect" />

        <div className="p-8 lg:p-12 rounded-xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm">
          <p className="text-lg text-slate-300 mb-8 leading-relaxed">
            I'm currently open to internships, collaborations, and full-time opportunities. Let's build something
            amazing together!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CONTACT_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target={link.url.startsWith('http') ? '_blank' : undefined}
                rel={link.url.startsWith('http') ? 'noreferrer' : undefined}
                className="px-6 py-4 rounded-lg bg-slate-800/30 border border-slate-800/50 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all duration-200 text-sm md:text-base"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="mt-8 pt-8 border-t border-slate-800/50">
            <p className="text-sm text-slate-400 mb-4 uppercase tracking-wide font-semibold">Connect on</p>
            <div className="flex flex-wrap gap-3">
              {[
                { icon: '𝕏', label: 'Twitter', url: 'https://twitter.com' },
                { icon: 'in', label: 'LinkedIn', url: 'https://linkedin.com' },
                { icon: 'gh', label: 'GitHub', url: 'https://github.com' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-lime-500/20 border border-slate-700 text-slate-300 font-bold text-xs flex items-center justify-center hover:from-cyan-500/40 hover:to-lime-500/40 hover:border-slate-600 transition-all duration-200"
                  title={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
