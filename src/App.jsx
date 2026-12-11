import { useState } from 'react';
import FluxLines from './components/FluxLines';

const RESUME_CONFIG = {
  fileUrl: '/resume.pdf', // Place your resume PDF in public/resume.pdf
  fileName: 'Agam_Goel_Resume.pdf',
};

const PROFILE = {
  name: 'Agam Goel',
  role: 'Full-Stack Developer • B.Tech CSE @ Uttaranchal Institute of Technology',
  tagline:
    'Undergraduate full-stack developer in Dehradun building end-to-end web applications with clean interfaces, reliable REST APIs, and structured data models.',
  location: 'Dehradun, India',
  status: 'Actively Seeking Full-Stack Roles',
  email: 'your-email@example.com', // Replace with your email
  socials: [
    { label: 'GitHub', href: 'https://github.com/your-username' }, // Replace with your GitHub
    { label: 'LinkedIn', href: 'https://linkedin.com/in/your-profile' }, // Replace with your LinkedIn
  ],
};

const VIBE_GRADIENTS = [
  { name: 'Midnight Cobalt', from: '#1A2A6C', to: '#2C5364', lines: ['#7DD3FC', '#A5B4FC', '#F0ABFC'] },
  { name: 'Velvet Dusk', from: '#2D1B4E', to: '#4E2A5A', lines: ['#F472B6', '#C084FC', '#93C5FD'] },
  { name: 'Deep Lagoon', from: '#12353B', to: '#1F5C4D', lines: ['#5EEAD4', '#67E8F9', '#BEF264'] },
  { name: 'Berry Ember', from: '#3B1D3A', to: '#612940', lines: ['#FDA4AF', '#FDBA74', '#E879F9'] },
];

function randomChannel(min, max) {
  const value = Math.floor(Math.random() * (max - min + 1)) + min;
  return value.toString(16).padStart(2, '0').toUpperCase();
}

function generateNonBlackHex() {
  const rgb = [
    randomChannel(36, 120),
    randomChannel(36, 120),
    randomChannel(36, 120),
  ];
  const dominant = Math.floor(Math.random() * 3);
  rgb[dominant] = randomChannel(96, 170);
  return `#${rgb.join('')}`;
}

function createRandomGradientVibe() {
  const from = generateNonBlackHex();
  const to = generateNonBlackHex();
  return {
    name: 'Custom Vibe',
    from,
    to,
    lines: ['#67E8F9', '#F0ABFC', '#FDE68A'],
  };
}

const SKILL_CONTAINERS = [
  {
    category: 'Frontend & UI',
    summary: 'Responsive interfaces, state management, and modern styling.',
    skills: [
      'HTML5 & Semantic Markup',
      'CSS3 & Tailwind CSS',
      'JavaScript (ES6+)',
      'React & Vite',
      'Responsive & Accessible UI',
    ],
  },
  {
    category: 'Backend & APIs',
    summary: 'Server logic, routing, authentication, and service integration.',
    skills: [
      'Node.js',
      'Express.js',
      'RESTful API Design',
      'JWT & Session Auth',
      'Middleware & Validation',
    ],
  },
  {
    category: 'Databases & Data',
    summary: 'Schema design, querying, and persistent storage layers.',
    skills: [
      'SQL (PostgreSQL / MySQL)',
      'NoSQL (MongoDB)',
      'CRUD & Indexing Basics',
      'JSON Data Modeling',
      'API Caching & Pagination',
    ],
  },
  {
    category: 'DevOps, Git & Tooling',
    summary: 'Version control, testing workflows, and deployment pipelines.',
    skills: [
      'Git & GitHub',
      'npm & Build Bundling',
      'Environment & Config Mgmt',
      'Postman / API Testing',
      'Linux & Cloud Deployment',
    ],
  },
];

const PROJECTS = [
  {
    title: 'Full-Stack Web Platform',
    summary: 'End-to-end web application connecting a responsive React frontend with a Node/Express API.',
    highlight: 'Structured modular routes, reusable UI components, and clear error states.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express'],
    liveUrl: '',
    repoUrl: 'https://github.com/your-username/project-1',
  },
  {
    title: 'REST API & Data Service',
    summary: 'Backend service handling structured requests, validation, and data persistence.',
    highlight: 'Clean endpoint contracts, status codes, and environment-based configuration.',
    stack: ['Node.js', 'Express', 'REST API', 'SQL / NoSQL'],
    liveUrl: '',
    repoUrl: 'https://github.com/your-username/project-2',
  },
  {
    title: 'Interactive Frontend Suite',
    summary: 'Fast single-page experience focused on layout precision, visual polish, and usability.',
    highlight: 'Sub-second Vite builds, mobile-first grids, and smooth interactive controls.',
    stack: ['JavaScript', 'React', 'Tailwind CSS'],
    liveUrl: '',
    repoUrl: 'https://github.com/your-username/project-3',
  },
];

const BACKGROUND_ITEMS = [
  {
    badge: 'Education',
    title: 'B.Tech in Computer Science & Engineering',
    org: 'Uttaranchal Institute of Technology, Dehradun',
    period: 'Undergraduate',
    notes: 'Building core computer science fundamentals alongside full-stack web development projects.',
  },
  {
    badge: 'Focus',
    title: 'Full-Stack Web Engineering',
    org: 'Dehradun, India',
    period: 'Open to Opportunities',
    notes: 'Focused on frontend engineering, Node.js backends, API integrations, and production readiness.',
  },
];

export default function App() {
  const [vibeIndex, setVibeIndex] = useState(0);
  const [customVibe, setCustomVibe] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formState, setFormState] = useState({ status: 'idle', message: '' });

  const activeVibe = customVibe || VIBE_GRADIENTS[vibeIndex];
  const gradientCss = `linear-gradient(135deg, ${activeVibe.from} 0%, ${activeVibe.to} 100%)`;

  function handleCycleGradient() {
    setCustomVibe(null);
    setVibeIndex((prev) => (prev + 1) % VIBE_GRADIENTS.length);
  }

  function handleRandomGradient(e) {
    e.preventDefault();
    setCustomVibe(createRandomGradientVibe());
  }

  async function handleContactSubmit(e) {
    e.preventDefault();
    setFormState({ status: 'loading', message: 'Sending your message...' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Unable to send message.');
      }

      setFormState({
        status: 'success',
        message: data.message || 'Message sent successfully.',
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setFormState({
        status: 'error',
        message: err.message || 'Could not reach the backend server.',
      });
    }
  }

  return (
    <div
      className="relative min-h-dvh w-full text-zinc-100 transition-all duration-500 selection:bg-cyan-400/30 selection:text-cyan-200"
      style={{ background: gradientCss }}
    >
      {/* Animated FluxLines background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-80">
        <FluxLines
          transparent={false}
          backgroundColor={activeVibe.from}
          colors={activeVibe.lines}
        />
      </div>

      {/* Gradient tint overlay so both hex stops remain distinct */}
      <div
        className="fixed inset-0 z-0 pointer-events-none transition-all duration-500"
        style={{ background: gradientCss, opacity: 0.58 }}
      />

      <div className="relative z-10 flex min-h-dvh flex-col">
        {/* Minimalist Top Bar */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-black/25 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-7">
            <div className="flex items-center gap-6">
              <a href="#top" className="text-sm font-semibold tracking-tight text-white sm:text-base">
                {PROFILE.name}
              </a>

              <nav aria-label="Main Navigation" className="hidden items-center gap-4 text-xs text-zinc-200/85 md:flex sm:text-sm">
                <a href="#skills" className="hover:text-white transition">
                  Skills
                </a>
                <a href="#projects" className="hover:text-white transition">
                  Projects
                </a>
                <a href="#background" className="hover:text-white transition">
                  Education
                </a>
                <a href="#contact" className="hover:text-white transition">
                  Contact
                </a>
              </nav>
            </div>

            {/* Right Controls: Gradient Hex Button + Resume View/Download */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCycleGradient}
                onContextMenu={handleRandomGradient}
                title="Click to cycle gradient vibe • Right-click for random non-black hex gradient"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-black/30 px-2.5 py-1.5 font-mono text-[11px] font-medium text-white hover:border-white/35 transition sm:text-xs"
              >
                <span
                  aria-hidden="true"
                  className="h-3 w-3 rounded-full border border-white/40"
                  style={{ background: gradientCss }}
                />
                <span>
                  {activeVibe.from} → {activeVibe.to}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-100 hover:bg-white/10 transition"
              >
                Resume
              </button>

              <a
                href={RESUME_CONFIG.fileUrl}
                download={RESUME_CONFIG.fileName}
                className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-cyan-200 transition"
              >
                Download
              </a>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main id="top" className="mx-auto w-full max-w-6xl flex-1 space-y-16 px-4 py-9 sm:px-7 sm:py-12">
          {/* Compact Hero / Title Container */}
          <section className="max-w-3xl rounded-2xl border border-white/15 bg-black/30 p-5 shadow-xl backdrop-blur-md sm:p-7">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium">
              <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-cyan-200">
                {PROFILE.status}
              </span>
              <span className="rounded-full border border-white/10 bg-black/25 px-2.5 py-0.5 text-zinc-200">
                {PROFILE.location}
              </span>
              <span className="text-zinc-300/80">Vibe: {activeVibe.name}</span>
            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {PROFILE.name}
            </h1>
            <p className="mt-1.5 text-sm font-medium text-cyan-200 sm:text-base">
              {PROFILE.role}
            </p>
            <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-zinc-200/90 sm:text-sm">
              {PROFILE.tagline}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href="#projects"
                className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-cyan-200 transition sm:text-sm"
              >
                Projects
              </a>
              <a
                href="#contact"
                className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/15 transition sm:text-sm"
              >
                Contact
              </a>
            </div>
          </section>

          {/* Full-Stack Skill Set Containers */}
          <section id="skills" className="space-y-5">
            <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-cyan-200">
                  Capabilities
                </p>
                <h2 className="mt-0.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                  Full-Stack Skill Set
                </h2>
              </div>
              <p className="text-xs text-zinc-200/80 sm:text-sm">
                Frontend, backend, database, and workflow technologies.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {SKILL_CONTAINERS.map((container) => (
                <div
                  key={container.category}
                  className="flex flex-col justify-between rounded-2xl border border-white/15 bg-black/30 p-5 backdrop-blur-md transition hover:border-white/30"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-white sm:text-base">
                      {container.category}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-200/75">
                      {container.summary}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {container.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-white/15 bg-white/10 px-2 py-1 text-xs text-zinc-100"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Projects Container Grid */}
          <section id="projects" className="space-y-5">
            <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-cyan-200">
                  Selected Work
                </p>
                <h2 className="mt-0.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                  Projects
                </h2>
              </div>
              <p className="text-xs text-zinc-200/80 sm:text-sm">
                Replace placeholder links and descriptions with your live builds.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {PROJECTS.map((project) => (
                <article
                  key={project.title}
                  className="flex flex-col justify-between rounded-2xl border border-white/15 bg-black/30 p-5 backdrop-blur-md transition hover:border-white/30"
                >
                  <div>
                    <h3 className="text-base font-semibold text-white sm:text-lg">{project.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-200/90 sm:text-sm">
                      {project.summary}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-cyan-200">
                      {project.highlight}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/15 bg-white/10 px-2 py-0.5 text-xs text-zinc-100"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-4 border-t border-white/10 pt-3.5 text-xs sm:text-sm">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium text-cyan-200 hover:underline"
                      >
                        Live Demo
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-zinc-200 hover:text-white hover:underline"
                      >
                        GitHub Repo
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Education & Career Status */}
          <section id="background" className="space-y-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-cyan-200">
                Profile
              </p>
              <h2 className="mt-0.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                Education & Current Focus
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {BACKGROUND_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/15 bg-black/30 p-5 backdrop-blur-md"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold uppercase tracking-wider text-cyan-200">
                      {item.badge}
                    </span>
                    <span className="text-zinc-300">{item.period}</span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-white sm:text-lg">{item.title}</h3>
                  <p className="text-xs text-zinc-200 sm:text-sm">{item.org}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-200/80 sm:text-sm">{item.notes}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Contact & Social Links */}
          <section id="contact" className="space-y-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-cyan-200">
                Connect
              </p>
              <h2 className="mt-0.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                Contact & Links
              </h2>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-black/30 p-5 backdrop-blur-md">
                <div>
                  <h3 className="text-base font-semibold text-white">Direct Details</h3>
                  <p className="mt-1.5 text-xs text-zinc-200/90 sm:text-sm">
                    Based in <span className="text-white">{PROFILE.location}</span> and open to full-stack opportunities.
                  </p>
                  <p className="mt-2.5 text-xs text-zinc-200/90 sm:text-sm">
                    Email:{' '}
                    <a href={`mailto:${PROFILE.email}`} className="text-cyan-200 hover:underline">
                      {PROFILE.email}
                    </a>
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {PROFILE.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/15 transition sm:text-sm"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>

              <form
                onSubmit={handleContactSubmit}
                className="space-y-3.5 rounded-2xl border border-white/15 bg-black/30 p-5 backdrop-blur-md"
              >
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-200">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-white/15 bg-black/35 px-3 py-2 text-xs text-white focus:border-cyan-300 focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-200">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-white/15 bg-black/35 px-3 py-2 text-xs text-white focus:border-cyan-300 focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-200">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-white/15 bg-black/35 px-3 py-2 text-xs text-white focus:border-cyan-300 focus:outline-none sm:text-sm"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={formState.status === 'loading'}
                    className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-cyan-200 disabled:opacity-60 transition sm:text-sm"
                  >
                    {formState.status === 'loading' ? 'Sending...' : 'Send Message'}
                  </button>

                  {formState.status !== 'idle' && (
                    <span
                      className={`text-xs ${
                        formState.status === 'error'
                          ? 'text-rose-300'
                          : formState.status === 'success'
                            ? 'text-emerald-300'
                            : 'text-zinc-200'
                      }`}
                    >
                      {formState.message}
                    </span>
                  )}
                </div>
              </form>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/10 bg-black/25 py-4 text-center text-xs text-zinc-200/80 backdrop-blur-md">
          {PROFILE.name} • {PROFILE.location}
        </footer>
      </div>

      {/* Resume Preview Modal */}
      {resumeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="flex h-[85dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-zinc-950/95 shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3">
              <div>
                <h3 className="text-sm font-semibold text-white">Agam Goel — Resume</h3>
                <p className="text-xs text-zinc-400">Preview or download PDF</p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={RESUME_CONFIG.fileUrl}
                  download={RESUME_CONFIG.fileName}
                  className="rounded-lg bg-cyan-400 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-cyan-300 transition"
                >
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/10 transition"
                >
                  Close
                </button>
              </div>
            </div>

            <iframe
              src={RESUME_CONFIG.fileUrl}
              title="Agam Goel Resume PDF"
              className="h-full w-full flex-1 bg-white"
            />
          </div>
        </div>
      )}
    </div>
  );
}