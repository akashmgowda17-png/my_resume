import { FormEvent, ReactNode, useCallback, useMemo, useState } from 'react';
import Scene3D from './components/Scene3D';
import { useActiveSection, useReveal, useTypewriter } from './components/hooks';
import {
  ArrowIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  WhatsAppIcon,
} from './components/Icons';
import { buildWhatsAppLink, CONTACT, PROFILE, PROJECTS, SKILLS } from './config';

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/** Card that tilts toward the pointer. */
function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
    el.style.setProperty('--my', `${(y + 0.5) * 100}%`);
  };
  const reset = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = '';
  };
  return (
    <div className={`tilt ${className}`} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </div>
  );
}

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal>
      <p className="kicker">{kicker}</p>
      <h2 className="section-title">{title}</h2>
    </Reveal>
  );
}

export default function App() {
  const ids = useMemo(() => NAV.map((n) => n.id), []);
  const active = useActiveSection(ids);
  const role = useTypewriter(PROFILE.roles);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', message: '' });

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  }, []);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name || 'a visitor'}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}`);
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  };

  const contactCards = [
    {
      key: 'email',
      label: 'Gmail',
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
      icon: <MailIcon />,
      color: '#f87171',
    },
    {
      key: 'whatsapp',
      label: 'WhatsApp',
      value: 'Chat with me',
      href: buildWhatsAppLink(),
      icon: <WhatsAppIcon />,
      color: '#4ade80',
    },
    {
      key: 'github',
      label: 'GitHub',
      value: CONTACT.github.replace('https://', ''),
      href: CONTACT.github,
      icon: <GitHubIcon />,
      color: '#e2e8f0',
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      value: 'Akash M',
      href: CONTACT.linkedin,
      icon: <LinkedInIcon />,
      color: '#60a5fa',
    },
  ];

  return (
    <>
      <Scene3D />
      <a href="#home" className="skip-link">Skip to content</a>

      <header className="nav">
        <a href="#home" className="logo" aria-label="Akash M home">
          <span className="logo-mark">A</span>
          <span>{PROFILE.name}</span>
        </a>
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Primary">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={active === n.id ? 'active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <button
          className="menu-btn"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="hero">
          <div className="hero-text">
            <p className="kicker fade-in">Hello, I&apos;m</p>
            <h1 className="hero-name fade-in" style={{ animationDelay: '0.1s' }}>
              {PROFILE.name}
            </h1>
            <p className="hero-role fade-in" style={{ animationDelay: '0.2s' }}>
              <span>{role}</span>
              <span className="caret" aria-hidden="true" />
            </p>
            <p className="hero-tagline fade-in" style={{ animationDelay: '0.3s' }}>
              {PROFILE.tagline}
            </p>
            <div className="hero-actions fade-in" style={{ animationDelay: '0.4s' }}>
              <a className="btn primary" href="#contact">
                Contact me <ArrowIcon />
              </a>
              <a className="btn ghost" href="/Akash_M_Resume.pdf" download>
                Resume <DownloadIcon />
              </a>
            </div>
            <div className="hero-social fade-in" style={{ animationDelay: '0.5s' }}>
              <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon /></a>
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
              <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon /></a>
              <a href={`mailto:${CONTACT.email}`} aria-label="Email"><MailIcon /></a>
            </div>
          </div>
          <a href="#about" className="scroll-hint" aria-label="Scroll to About">
            <span />
          </a>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <SectionTitle kicker="01 — About" title="A student who loves to build" />
          <div className="about-grid">
            <Reveal className="about-photo-wrap">
              <TiltCard className="about-photo">
                <img src="/akash.jpg" alt="Portrait of Akash M" width={320} height={320} loading="lazy" />
              </TiltCard>
            </Reveal>
            <Reveal delay={120} className="about-text">
              <p>{PROFILE.about}</p>
              <dl className="facts">
                <div><dt>College</dt><dd>{PROFILE.college}</dd></div>
                <div><dt>Degree</dt><dd>{PROFILE.degree}</dd></div>
                <div><dt>Currently</dt><dd>{PROFILE.semester}</dd></div>
                <div><dt>Languages</dt><dd>{PROFILE.languages.join(' · ')}</dd></div>
              </dl>
              <div className="chips" aria-label="Hobbies and interests">
                {PROFILE.hobbies.map((h) => (
                  <span key={h} className="chip">{h}</span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <SectionTitle kicker="02 — Skills" title="Technologies I work with" />
          <div className="skills-grid">
            {SKILLS.map((s, i) => (
              <Reveal key={s.name} delay={i * 90}>
                <TiltCard className="skill-card">
                  <div className="skill-icon">{s.icon}</div>
                  <h3>{s.name}</h3>
                  <p>{s.level}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <SectionTitle kicker="03 — Projects" title="Things I've built" />
          <div className="projects-grid">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <TiltCard className="project-card">
                  <span className="project-num">0{i + 1}</span>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <div className="chips">
                    {p.tags.map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>
                  {p.link && (
                    <a className="text-link" href={p.link} target="_blank" rel="noopener noreferrer">
                      View project <ArrowIcon />
                    </a>
                  )}
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <Reveal className="more-work">
            <a className="btn ghost" href={CONTACT.github} target="_blank" rel="noopener noreferrer">
              More on GitHub <GitHubIcon width={18} height={18} />
            </a>
          </Reveal>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section">
          <SectionTitle kicker="04 — Contact" title="Let's connect" />
          <Reveal>
            <p className="contact-intro">
              Looking for an internship, a collaboration, or just want to say hello? Pick whichever
              way suits you best — I&apos;ll get back to you soon.
            </p>
          </Reveal>

          <div className="contact-grid">
            {contactCards.map((c, i) => (
              <Reveal key={c.key} delay={i * 80}>
                <TiltCard className="contact-card">
                  <a
                    href={c.href}
                    target={c.key === 'email' ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    style={{ ['--c' as string]: c.color }}
                  >
                    <span className="contact-icon">{c.icon}</span>
                    <span className="contact-body">
                      <span className="contact-label">{c.label}</span>
                      <span className="contact-value">{c.value}</span>
                    </span>
                    <ArrowIcon className="contact-arrow" />
                  </a>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          <Reveal className="contact-extra">
            <form className="contact-form" onSubmit={onSubmit}>
              <h3>Send me a message</h3>
              <label>
                Your name
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  autoComplete="name"
                />
              </label>
              <label>
                Message
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message..."
                />
              </label>
              <button className="btn primary" type="submit">
                Send via email <ArrowIcon />
              </button>
              <p className="form-note">Opens your email app with the message ready to send.</p>
            </form>
            <button type="button" className="btn ghost copy-btn" onClick={copyEmail}>
              {copied ? '✓ Email copied' : `Copy ${CONTACT.email}`}
            </button>
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} {PROFILE.name}. Built with React &amp; Three.js.</p>
      </footer>
    </>
  );
}
