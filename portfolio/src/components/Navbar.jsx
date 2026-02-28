import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '../data/portfolioData';

function Navbar({ activeSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 80 && y > lastY.current);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClasses = (id) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      activeSection === id
        ? 'bg-accent-500/20 text-accent-300'
        : 'text-textBase/85 hover:bg-white/10 hover:text-primary'
    }`;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: hidden ? -100 : 0, opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 px-4"
    >
      <nav className="mx-auto max-w-6xl rounded-2xl border border-white/10 bg-surface/70 px-4 py-3 shadow-glow backdrop-blur-xl md:px-6">
        <div className="flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 font-display text-sm font-semibold tracking-wide text-primary md:text-base">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-accent-400/60 bg-accent-500 text-ink">
              AK
            </span>
            Ayoub Kaddioui
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="relative h-6 w-6 rounded-lg text-textBase md:hidden"
            aria-label="Toggle menu"
          >
            <span className={`absolute left-0 block h-0.5 w-full bg-current transition-all duration-300 ${isOpen ? 'top-[11px] rotate-45' : 'top-1'}`} />
            <span className={`absolute left-0 top-[11px] block h-0.5 w-full bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`} />
            <span className={`absolute left-0 block h-0.5 w-full bg-current transition-all duration-300 ${isOpen ? 'bottom-[11px] -rotate-45' : 'bottom-1'}`} />
          </button>

          <div className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} className={linkClasses(link.id)}>
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden md:hidden"
            >
              <div className="mt-3 border-t border-white/20 pt-3">
                <div className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      className={linkClasses(link.id)}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}

export default Navbar;
