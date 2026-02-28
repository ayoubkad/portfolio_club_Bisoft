import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const highlights = [
  { label: 'Experience Focus', value: 'Full-Stack' },
  { label: 'Core Stack', value: 'React + Spring Boot' },
  { label: 'Delivery Style', value: 'Scalable & Clean' }
];

const roles = [
  'Software Engineering',
  'Full-Stack Development',
  'API-First Design',
  'Clean Architecture'
];

function useTypingEffect(words, typingSpeed = 80, deletingSpeed = 50, pauseTime = 1800) {
  const [display, setDisplay] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplay(current.slice(0, charIndex + 1));
        setCharIndex((i) => i + 1);
        if (charIndex + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        setDisplay(current.slice(0, charIndex - 1));
        setCharIndex((i) => i - 1);
        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setWordIndex((i) => (i + 1) % words.length);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

  return display;
}

function Hero() {
  const typed = useTypingEffect(roles);

  return (
    <div className="section-shell relative overflow-hidden">
      <div className="absolute -top-24 right-[-6rem] h-72 w-72 rounded-full bg-electric/30 blur-[120px]" />
      <div className="absolute -bottom-24 left-[-6rem] h-72 w-72 rounded-full bg-accent-500/28 blur-[120px]" />
      <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="pill">State Engineer in Software Engineering</p>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-primary drop-shadow-sm sm:text-5xl lg:text-6xl">
            Hi, I&apos;m Ayoub Kaddioui,
          </h1>
          <p className="mt-4 max-w-2xl text-xl leading-relaxed text-primary/95">
            <span className="text-gradient font-semibold">
              {typed}
              <span className="ml-0.5 inline-block w-[2px] h-[1.1em] align-middle bg-accent-400 animate-pulse" />
            </span>
          </p>
          <p className="mt-5 max-w-2xl text-base text-textBase/90">
            I design robust digital products with clean architecture, performant interfaces, and maintainable backend
            services for real business impact.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/resume-ayoub-kaddioui.pdf" download className="button-primary">
              Download Resume
            </a>
            <a href="#projects" className="button-secondary">
              View Projects
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-white/10 bg-surfaceSoft/65 px-4 py-3 backdrop-blur"
              >
                <p className="text-xs uppercase tracking-[0.12em] text-textBase/60">{item.label}</p>
                <p className="mt-1 text-sm font-semibold text-primary">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-white/25 bg-surface/85 p-6 shadow-glow backdrop-blur-xl"
        >
          <p className="text-xs uppercase tracking-[0.15em] text-accent-400 font-semibold">Profile Snapshot</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-primary">Ingénieur d&apos;État</h2>
          <p className="mt-3 text-sm leading-relaxed text-textBase/90">
            Specialized in React.js, Spring Boot, JavaScript (ES6+), and API-first system design for scalable
            enterprise-grade web applications.
          </p>
          <div className="mt-5 space-y-3">
            {[
              { label: 'Primary Focus', value: 'Frontend architecture + backend reliability' },
              { label: 'Methodology', value: 'Performance, scalability, and maintainability' },
              { label: 'Current Goal', value: 'Build products that are fast, elegant, and durable' }
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.25 + i * 0.1 }}
                className="rounded-xl border border-white/20 bg-ink/50 px-4 py-3 shadow-sm"
              >
                <p className="text-xs uppercase tracking-[0.11em] text-textBase/70">{item.label}</p>
                <p className="mt-1 text-sm font-medium text-primary">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-500/45 to-transparent" />
    </div>
  );
}

export default Hero;
