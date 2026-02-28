import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import SectionReveal from './SectionReveal';
import SectionTitle from './SectionTitle';

const principles = [
  {
    title: 'Engineering Quality',
    detail: 'I focus on readable architecture, strong abstractions, and codebases that stay healthy over time.'
  },
  {
    title: 'Problem Solving',
    detail: 'I decompose complex business constraints into practical systems with measurable impact.'
  },
  {
    title: 'Execution Discipline',
    detail: 'I ship incrementally with clear priorities, structured workflows, and reliable delivery standards.'
  }
];

const stats = [
  { label: 'Projects Delivered', target: 12, suffix: '+' },
  { label: 'Technologies', target: 10, suffix: '+' },
  { label: 'Years Learning', target: 3, suffix: '+' }
];

function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1200;
          const steps = 30;
          const increment = target / steps;
          let current = 0;
          const interval = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(interval);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }
  })
};

function About() {
  return (
    <SectionReveal>
      <div className="section-shell">
        <SectionTitle
          label="About Me"
          title="Engineering-first mindset with product-level execution"
          subtitle="I am a State Engineer in Software Engineering, building full-stack solutions that balance performance, maintainability, and user experience."
        />

        <div className="mb-8 grid grid-cols-3 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-surfaceSoft/65 px-4 py-4 text-center backdrop-blur"
            >
              <p className="font-display text-3xl font-bold text-accent-400">
                <AnimatedCounter target={stat.target} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.12em] text-textBase/60">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-7 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-4 text-textBase/90">
            <p>
              My work combines frontend clarity and backend rigor. I design interface systems that feel fluid for users
              while keeping service layers structured, testable, and scalable under real production demands.
            </p>
            <p>
              I care deeply about engineering principles: modular architecture, clean API contracts, strong version
              control practices, and sustainable delivery patterns. The objective is always the same: long-term value,
              not short-term patching.
            </p>
          </div>

          <div className="grid gap-3">
            {principles.map((item, i) => (
              <motion.article
                key={item.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={cardVariants}
                className="rounded-2xl border border-white/10 bg-surfaceSoft/65 p-4 transition hover:-translate-y-0.5 hover:border-accent-500/45"
              >
                <h3 className="font-display text-lg font-semibold text-primary">{item.title}</h3>
                <p className="mt-2 text-sm text-textBase/80">{item.detail}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}

export default About;
