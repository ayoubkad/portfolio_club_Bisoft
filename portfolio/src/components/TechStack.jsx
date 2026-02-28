import { motion } from 'framer-motion';
import SectionReveal from './SectionReveal';
import SectionTitle from './SectionTitle';
import { techStack } from '../data/portfolioData';

const palette = [
  'from-electric/35 to-accent-500/15',
  'from-accent-500/32 to-electric/15',
  'from-electric/30 to-surfaceSoft/55',
  'from-surfaceSoft/55 to-accent-500/20',
  'from-accent-400/32 to-electric/18',
  'from-electric/30 to-accent-400/20'
];

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }
  })
};

function TechStack() {
  return (
    <SectionReveal>
      <div className="section-shell">
        <SectionTitle
          label="Tech Stack"
          title="Modern technologies for high-performance products"
          subtitle="A focused toolkit for clean interfaces, resilient backend systems, and efficient team workflows."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.name}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={cardVariants}
              className={`group relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br ${palette[index % palette.length]} p-4 shadow-md transition hover:-translate-y-1 hover:border-accent-400/50 hover:shadow-lg`}
            >
              <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full border border-white/15 bg-white/10 blur-sm" />
              <div className="relative z-10">
                <p className="text-xs uppercase tracking-[0.12em] text-textBase/70">{`0${index + 1}`.slice(-2)}</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-primary">{tech.name}</h3>
                <p className="mt-1 text-sm text-textBase/90">{tech.detail}</p>
                <div className="mt-4 h-1.5 rounded-full bg-white/15">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-accent-400 to-electric"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${78 + (index % 3) * 8}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}

export default TechStack;
