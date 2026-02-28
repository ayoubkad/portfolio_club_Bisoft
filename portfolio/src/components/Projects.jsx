import { motion } from 'framer-motion';
import SectionReveal from './SectionReveal';
import SectionTitle from './SectionTitle';
import { projects } from '../data/portfolioData';

const projectGradients = [
  'from-electric/80 via-surfaceSoft/65 to-accent-500/90',
  'from-accent-500/90 via-electric/65 to-surfaceSoft/75',
  'from-surfaceSoft/75 via-electric/65 to-accent-500/85'
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }
  })
};

function Projects() {
  return (
    <SectionReveal>
      <div className="section-shell">
        <SectionTitle
          label="Projects"
          title="Selected project showcases"
          subtitle="Three modern placeholder cards ready for your real product case studies."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface/72 p-5 transition hover:border-accent-400/45"
            >
              <div className={`h-28 rounded-2xl bg-gradient-to-br ${projectGradients[index % projectGradients.length]} p-4`}>
                <p className="text-xs uppercase tracking-[0.14em] text-white/85">Project {`0${index + 1}`.slice(-2)}</p>
                <p className="mt-2 text-sm font-medium text-white/95">Preview Concept</p>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-primary">{project.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-textBase/90">{project.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={`${project.title}-${tag}`}
                    className="rounded-full border border-accent-400/40 bg-accent-500/22 px-2.5 py-1 text-xs font-semibold text-accent-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex gap-4 text-sm font-semibold">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent-300 transition hover:text-accent-400"
                >
                  GitHub ↗
                </a>
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-textBase/90 transition hover:text-primary"
                >
                  Live Demo ↗
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}

export default Projects;
