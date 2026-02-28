import { socialLinks } from '../data/portfolioData';

function Footer() {
  return (
    <footer className="border-t border-white/20 bg-ink/70">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-textBase/75 md:flex-row md:px-10">
        <p>&copy; {new Date().getFullYear()} Ayoub Kaddioui. Crafted with React, Tailwind CSS, and Framer Motion.</p>

        <div className="flex items-center gap-4 text-textBase/90">
          {socialLinks.map((link) => (
            <a
              key={`footer-${link.label}`}
              href={link.url}
              target={link.label === 'Email' ? undefined : '_blank'}
              rel={link.label === 'Email' ? undefined : 'noreferrer'}
              className="transition hover:text-accent-300"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
