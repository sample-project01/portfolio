import { Github, Linkedin, Twitter, Mail, Heart } from 'lucide-react';

const socialLinks = [
  { icon: Github, href: 'https://github.com/sarthakcode01', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/sarthak-up/', label: 'LinkedIn' },
  // { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Mail, href: 'mailto:sarthakupadhyay303@gmail.com', label: 'Email' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & copyright */}
          <div className="text-center md:text-left">
            <a href="#hero" className="font-display font-bold text-xl">
              <span className="gradient-text">Sarthak Upadhyay</span>
            </a>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1 justify-center md:justify-start">
              Made with <Heart size={12} className="text-red-500 fill-red-500" /> © {year}
            </p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-1">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 text-slate-400 dark:text-slate-500 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all duration-200"
                aria-label={social.label}
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom nav */}
        <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          {['Home', 'About', 'Education', 'Skills', 'Projects', 'Achievements', 'Contact'].map(
            (link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
              >
                {link}
              </a>
            )
          )}
        </div>
      </div>
    </footer>
  );
}
