import { useState } from 'react';
import SectionReveal from './SectionReveal';
import SectionTitle from './SectionTitle';
import { socialLinks } from '../data/portfolioData';

const initialForm = {
  name: '',
  email: '',
  message: ''
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormData(initialForm);
  };

  return (
    <SectionReveal>
      <div className="section-shell">
        <SectionTitle
          label="Contact"
          title="Let&apos;s build a high-quality product together"
          subtitle="Share your project context and objectives. I will respond with a structured engineering approach."
        />

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="rounded-2xl border border-white/20 bg-surface/80 p-5 shadow-md">
            <p className="text-xs uppercase tracking-[0.14em] text-accent-400 font-semibold">Direct Channels</p>
            <p className="mt-3 text-sm leading-relaxed text-textBase/90">
              Prefer direct communication? Reach out through LinkedIn, GitHub, or email.
            </p>
            <div className="mt-5 space-y-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target={link.label === 'Email' ? undefined : '_blank'}
                  rel={link.label === 'Email' ? undefined : 'noreferrer'}
                  className="block rounded-xl border border-white/20 bg-ink/50 px-4 py-3 shadow-sm transition hover:border-accent-400/50 hover:shadow-md"
                >
                  <p className="text-sm font-semibold text-primary">{link.label}</p>
                  <p className="text-sm text-textBase/85">{link.handle}</p>
                </a>
              ))}
            </div>
          </aside>

          <form onSubmit={handleSubmit} className="rounded-2xl border border-white/20 bg-surface/80 p-5 shadow-md">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm text-textBase/80">
                Name
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="field"
                  placeholder="Your name"
                />
              </label>

              <label className="block text-sm text-textBase/80">
                Email
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="field"
                  placeholder="you@example.com"
                />
              </label>
            </div>

            <label className="mt-4 block text-sm text-textBase/80">
              Message
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="field resize-none"
                placeholder="Tell me about your project"
              />
            </label>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button type="submit" className="button-primary">
                Send Message
              </button>
              <span className="text-xs uppercase tracking-[0.12em] text-textBase/70">Response within 24-48h</span>
            </div>

            {submitted ? (
              <p className="mt-3 text-sm font-medium text-accent-300">Thanks. Your message has been queued for review.</p>
            ) : null}
          </form>
        </div>
      </div>
    </SectionReveal>
  );
}

export default Contact;
