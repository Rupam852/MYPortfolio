"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Command,
  Download,
  ExternalLink,
  Mail,
  Sparkles,
  Code2,
  Cpu,
  Cloud,
  Layers,
} from "lucide-react";
import { BrandLogoIcon, GithubIcon, LinkedinIcon } from "./BrandIcons";
import {
  experiences,
  profile,
  projects,
  skillGroups,
  type Project,
} from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";
import { TerminalCard } from "./TerminalCard";
import { ProjectModal } from "./ProjectModal";
import { CommandPalette } from "./CommandPalette";
import { ContactForm } from "./ContactForm";
import { downloadResumePdf } from "@/lib/generateResumePdf";

const CATEGORIES = [
  "All",
  "Full-Stack / AI",
  "Full-Stack / Cloud",
  "Mobile",
  "Frontend / Systems",
] as const;

const SKILL_ICONS = [Code2, Layers, Cloud, Cpu];

export function BentoPortfolio() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [liveStats, setLiveStats] = useState(profile.stats);
  const [liveProjects, setLiveProjects] = useState<Project[]>(projects);

  useEffect(() => {
    let active = true;
    async function syncGithub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${profile.handle}`),
          fetch(`https://api.github.com/users/${profile.handle}/repos?per_page=100&sort=updated`),
        ]);
        if (!userRes.ok || !reposRes.ok) return;
        const user = (await userRes.json()) as { public_repos?: number; followers?: number };
        const repos = (await reposRes.json()) as Array<{
          name: string;
          fork?: boolean;
          description?: string | null;
          homepage?: string | null;
          html_url: string;
          language?: string | null;
          stargazers_count?: number;
          topics?: string[];
        }>;
        if (!active || !Array.isArray(repos)) return;

        const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count ?? 0), 0);
        const liveApps = repos.filter((r) => Boolean(r.homepage && r.homepage.trim())).length;

        setLiveStats([
          { label: "Live SaaS Apps", value: `${liveApps}+` },
          { label: "Public Repos", value: String(user.public_repos ?? 35) },
          { label: "Stars Earned", value: String(totalStars) },
          { label: "Followers", value: String(user.followers ?? 15) },
        ]);

        const existingKeys = new Set(
          projects.flatMap((p) => [p.title.toLowerCase(), p.repoLink.toLowerCase()])
        );

        const inferCategory = (lang: string, text: string, hasHome: boolean): Project["category"] => {
          if (lang === "Kotlin" || lang === "Dart") return "Mobile";
          if (/\b(ai|ml|llm|rag|vision|ocr)\b/i.test(text)) return "Full-Stack / AI";
          if (hasHome) return "Full-Stack / Cloud";
          return "Frontend / Systems";
        };

        const syncedExtras: Project[] = repos
          .filter((r) => {
            if (r.fork) return false;
            if (r.name === profile.handle || /_lab_|_sem|lab_/i.test(r.name)) return false;
            if (existingKeys.has(r.name.toLowerCase()) || existingKeys.has(r.html_url.toLowerCase())) {
              return false;
            }
            return Boolean((r.homepage && r.homepage.trim()) || (r.description && r.description.trim()));
          })
          .map((r) => {
            const lang = r.language ?? "Open Source";
            const desc = r.description?.trim() || "Open-source project synced live from GitHub.";
            const hasHome = Boolean(r.homepage && r.homepage.trim());
            const stack = [r.language, ...(r.topics ?? [])].filter((t): t is string => Boolean(t));
            return {
              id: `gh-${r.name.toLowerCase()}`,
              title: r.name,
              subtitle: `${lang} Repository`,
              description: desc,
              longDescription: desc,
              techStack: stack.length > 0 ? stack.slice(0, 5) : ["GitHub"],
              category: inferCategory(lang, `${r.name} ${desc}`, hasHome),
              metrics: {
                Stars: String(r.stargazers_count ?? 0),
                Language: lang,
              },
              liveLink: hasHome ? (r.homepage as string).trim() : r.html_url,
              repoLink: r.html_url,
            };
          });

        if (syncedExtras.length > 0) {
          setLiveProjects([...projects, ...syncedExtras]);
        }
      } catch {
        // Keep static fallback stats & projects on network/rate-limit error
      }
    }
    syncGithub();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredProjects =
    activeCategory === "All"
      ? liveProjects
      : liveProjects.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Floating Navbar */}
      <header className="sticky top-3 z-40 mx-auto w-[min(95vw,74rem)]">
        <div className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)]/85 px-4 py-2.5 backdrop-blur-md shadow-sm">
          <a
            href="#"
            className="flex items-center gap-2 font-mono text-sm font-bold tracking-tight"
          >
            <BrandLogoIcon className="h-7 w-7" />
            <span>{profile.brand}</span>
          </a>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--text-muted)]">
            <a href="#projects" className="transition hover:text-[var(--text)]">Projects</a>
            <a href="#skills" className="transition hover:text-[var(--text)]">Skills</a>
            <a href="#experience" className="transition hover:text-[var(--text)]">Journey</a>
            <a href="#contact" className="transition hover:text-[var(--text)]">Contact</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label="Open command palette"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 text-xs font-medium text-[var(--text-muted)] transition hover:border-[var(--border-hover)] hover:text-[var(--text)] cursor-pointer"
            >
              <Command className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="rounded bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] border border-[var(--border)]">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={downloadResumePdf}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3 text-xs font-semibold text-white transition hover:opacity-90 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Resume PDF</span>
            </button>

            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto w-[min(95vw,74rem)] flex-1 space-y-6 py-8">
        {/* HERO BENTO ROW */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Profile Card */}
          <div className="lg:col-span-2 flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-sm">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    width={64}
                    height={64}
                    className="h-16 w-16 rounded-2xl border border-[var(--border)] object-cover"
                  />
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Full-Stack & AI Systems</span>
                    </div>
                    <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
                      Hi, I&apos;m {profile.shortName}
                    </h1>
                  </div>
                </div>
              </div>

              <p className="mt-4 font-mono text-sm font-semibold text-[var(--cyan)]">
                &gt; {profile.roles[roleIndex]}
              </p>

              <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
                {profile.bio}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
              <div className="flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                >
                  View Featured Work
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-2.5 text-sm font-semibold transition hover:border-[var(--border-hover)]"
                >
                  Get In Touch
                </a>
                <button
                  type="button"
                  onClick={downloadResumePdf}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-4 py-2.5 text-sm font-semibold text-[var(--accent)] transition hover:bg-[var(--accent)] hover:text-white cursor-pointer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume (PDF)
                </button>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-muted)] transition hover:text-[var(--text)]"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-muted)] transition hover:text-[var(--text)]"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send Email"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-muted)] transition hover:text-[var(--text)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Terminal Card */}
          <TerminalCard />
        </section>

        {/* TELEMETRY & GITHUB BENTO ROW */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="grid grid-cols-2 gap-3">
            {liveStats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col justify-center rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm"
              >
                <div className="text-2xl font-bold tracking-tight text-[var(--accent)]">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2 flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold">GitHub Contribution Matrix</h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Live yearly activity synced from @{profile.handle}
                </p>
              </div>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                @{profile.handle}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-[var(--border)] bg-white p-3">
              <img
                src={`https://ghchart.rshah.org/4f46e5/${profile.handle}`}
                alt="Rupam's GitHub Contribution Calendar"
                loading="lazy"
                className="min-w-[540px] w-full"
              />
            </div>
          </div>
        </section>

        {/* PROJECTS BENTO SECTION */}
        <section id="projects" className="space-y-4 pt-2">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Featured Projects</h2>
              <p className="text-sm text-[var(--text-muted)]">
                Click any card to inspect architecture, metrics, and live deployments.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    activeCategory === cat
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  tabIndex={0}
                  className="group flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[var(--accent)]/60 cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent)]">
                        {project.category}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <a
                          href={project.repoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${project.title} GitHub repository`}
                          className="rounded-lg p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
                        >
                          <GithubIcon className="h-4 w-4" />
                        </a>
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${project.title} live demo`}
                          className="rounded-lg p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    <h3 className="mt-4 text-lg font-bold tracking-tight group-hover:text-[var(--accent)] transition">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[var(--cyan)]">
                      {project.subtitle}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
            ))}
          </div>
        </section>

        {/* SKILLS BENTO GRID */}
        <section id="skills" className="space-y-4 pt-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Technical Capabilities</h2>
            <p className="text-sm text-[var(--text-muted)]">
              Languages, cloud infrastructure, native mobile, and AI toolchains.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group, i) => {
              const Icon = SKILL_ICONS[i % SKILL_ICONS.length];
              return (
                <div
                  key={group.title}
                  className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm"
                >
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <Icon className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <h3>{group.title}</h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 text-xs font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* JOURNEY & CONTACT BENTO ROW */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-2 pt-2">
          {/* Experience Timeline */}
          <div
            id="experience"
            className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-sm"
          >
            <h2 className="text-xl font-bold tracking-tight">Engineering Journey</h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Milestones, SaaS builds, and computer science foundations.
            </p>

            <div className="mt-6 space-y-6 border-l-2 border-[var(--border)] pl-5">
              {experiences.map((exp) => (
                <div key={exp.title} className="relative">
                  <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-[var(--surface)] bg-[var(--accent)]" />
                  <span className="inline-block rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
                    {exp.period}
                  </span>
                  <h3 className="mt-1.5 text-sm font-bold">{exp.title}</h3>
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    {exp.subtitle}
                  </p>
                  <ul className="mt-2 space-y-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {exp.bullets.map((b) => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form Card */}
          <div
            id="contact"
            className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-sm"
          >
            <div>
              <h2 className="text-xl font-bold tracking-tight">Let&apos;s Build Together</h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Have a full-stack project, AI workflow, or engineering role in mind? Send a message directly.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4 text-xs text-[var(--text-muted)]">
              <span>Direct email: {profile.email}</span>
              <a
                href={profile.linksHub}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--accent)] hover:underline"
              >
                All Links Hub →
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mx-auto w-[min(95vw,74rem)] border-t border-[var(--border)] py-6 text-center text-xs text-[var(--text-muted)]">
        <p>© 2026 {profile.name}. Built with Next.js, Tailwind CSS &amp; Bento Grid architecture.</p>
      </footer>

      {/* Native <dialog> Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onSelectProject={(p) => setSelectedProject(p)}
        projectList={liveProjects}
      />
    </div>
  );
}
