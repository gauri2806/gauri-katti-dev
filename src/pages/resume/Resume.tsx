import { motion } from "framer-motion";
import {
    ArrowDownToLine,
    ArrowUpRight,
    BriefcaseBusiness,
    GraduationCap,
    Trophy,
} from "lucide-react";
import { experiences } from "./data/experience";
import { skillGroups } from "./data/skills";
import { education } from "./data/education";
import { achievements } from "./data/achievements";

function Resume() {
    return (
        <main>
            {/* Hero */}
            <section className="mx-auto max-w-7xl px-6 pb-16 pt-12 lg:px-8 lg:pb-24 lg:pt-20">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
                            Resume
                        </p>

                        <h1 className="mt-5 font-display text-5xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-6xl">
                            Experience, skills,
                            <br />
                            <span className="text-[var(--color-text-secondary)]">
                                and the work behind them.
                            </span>
                        </h1>


                        <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--color-text-secondary)]">
                            Frontend Engineer with 3 years of combined experience,
                            including internship experience, building enterprise web
                            applications using React.js and JavaScript. Experienced in
                            end-to-end frontend feature development, REST API integration,
                            performance optimization, debugging, and automated testing.
                        </p>


                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href="/resume/GauriKResume.pdf"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 py-3 text-sm font-medium text-[var(--color-background)] transition-transform duration-200 hover:-translate-y-0.5"
                            >
                                View Resume
                                <ArrowUpRight size={16} />
                            </a>

                            <a
                                href="/resume/GauriKResume.pdf"
                                download
                                className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] px-5 py-3 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-border-hover)] hover:bg-[var(--color-surface-hover)]"
                            >
                                Download PDF
                                <ArrowDownToLine size={16} />
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            <div className="border-t border-[var(--color-border)]">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">

                    {/* Experience */}
                    <section className="border-b border-[var(--color-border)] py-16 lg:py-24">
                        <SectionHeading
                            icon={<BriefcaseBusiness size={18} />}
                            eyebrow="Experience"
                            title="Where I've worked"
                        />

                        <div className="mt-12 space-y-12">
                            {experiences.map((experience) => (
                                <Experience
                                    key={`${experience.role}-${experience.period}`}
                                    {...experience}
                                />
                            ))}
                        </div>
                    </section>

                    {/* Skills */}
                    <section className="border-b border-[var(--color-border)] py-16 lg:py-24">
                        <SectionHeading
                            eyebrow="Toolkit"
                            title="Technical Skills"
                        />

                        <div className="mt-10 grid gap-4 md:grid-cols-2">
                            {skillGroups.map((group) => (
                                <SkillGroup key={group.title} {...group} />
                            ))}
                        </div>
                    </section>

                    {/* Education */}
                    <section className="border-b border-[var(--color-border)] py-16 lg:py-24">
                        <SectionHeading
                            icon={<GraduationCap size={18} />}
                            eyebrow="Education"
                            title="Academic background"
                        />

                        <div className="relative mt-12">
                            <div className="absolute bottom-0 left-[7px] top-2 hidden w-px bg-[var(--color-border)] sm:block" />

                            <div className="space-y-10">
                                {education.map((item) => (
                                    <EducationItem key={item.degree} {...item} />
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Achievements */}
                    <section className="border-b border-[var(--color-border)] py-16 lg:py-24">
                        <SectionHeading
                            icon={<Trophy size={18} />}
                            eyebrow="Milestones"
                            title="Achievements"
                        />

                        <div className="mt-10 grid gap-4 md:grid-cols-2">
                            {achievements.map((item) => (
                                <AchievementCard key={item.number} {...item} />
                            ))}
                        </div>
                    </section>

                    {/* PDF CTA */}
                    <section className="py-16 lg:py-24">
                        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center sm:p-12">
                            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
                                Full resume
                            </p>

                            <h2 className="mt-4 font-display text-3xl font-semibold text-[var(--color-text-primary)]">
                                Want the traditional one-page version?
                            </h2>

                            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[var(--color-text-muted)]">
                                Open the full PDF for a compact overview of my experience,
                                skills, projects, achievements, and education.
                            </p>

                            <a
                                href="/resume/GauriKResume.pdf"
                                target="_blank"
                                rel="noreferrer"
                                className="mt-7 inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] px-5 py-3 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-border-hover)] hover:bg-[var(--color-surface-hover)]"
                            >
                                Open PDF
                                <ArrowUpRight size={16} />
                            </a>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}

interface SectionHeadingProps {
    icon?: React.ReactNode;
    eyebrow: string;
    title: string;
}

function SectionHeading({
    icon,
    eyebrow,
    title,
}: SectionHeadingProps) {
    return (
        <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
                {icon}
                <span>{eyebrow}</span>
            </div>

            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
                {title}
            </h2>
        </div>
    );
}

interface ExperienceProps {
    role: string;
    company: string;
    context?: string;
    location: string;
    period: string;
    points: string[];
    highlight?: {
        title: string;
        description: string;
        technologies: string[];
    };
}

function Experience({
    role,
    company,
    context,
    location,
    period,
    points,
    highlight,
}: ExperienceProps) {
    return (
        <article className="grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
            <div>
                <p className="font-mono text-xs text-[var(--color-text-muted)]">
                    {period}
                </p>

                <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                    {location}
                </p>
            </div>

            <div>
                <h3 className="font-display text-xl font-semibold text-[var(--color-text-primary)]">
                    {role}
                </h3>

                <p className="mt-1 text-sm text-[var(--color-accent)]">
                    {company}
                    {context && ` · ${context}`}
                </p>

                {/* Featured Contribution */}
                {highlight && (
                    <div className="mt-6 rounded-2xl border border-[var(--color-accent)]/20 bg-[var(--color-surface)] p-5 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-accent)]">
                                Featured Contribution
                            </span>

                            <span className="rounded-full border border-[var(--color-border)] px-3 py-1 font-mono text-[10px] text-[var(--color-text-muted)]">
                                Frontend Engineering
                            </span>
                        </div>

                        <h4 className="mt-4 font-display text-lg font-semibold text-[var(--color-text-primary)]">
                            {highlight.title}
                        </h4>

                        <p className="mt-2 text-sm leading-7 text-[var(--color-text-secondary)]">
                            {highlight.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                            {highlight.technologies.map((technology) => (
                                <span
                                    key={technology}
                                    className="rounded-lg border border-[var(--color-border)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--color-text-muted)]"
                                >
                                    {technology}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                <ul className="mt-5 space-y-3">
                    {points.map((point) => (
                        <li
                            key={point}
                            className="relative pl-5 text-sm leading-7 text-[var(--color-text-secondary)]"
                        >
                            <span className="absolute left-0 top-[0.75rem] h-1.5 w-1.5 rounded-full bg-[var(--color-border-hover)]" />
                            {point}
                        </li>
                    ))}
                </ul>
            </div>
        </article>
    );
}

interface SkillGroupProps {
    title: string;
    skills: string[];
}

function SkillGroup({ title, skills }: SkillGroupProps) {
    return (
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--color-accent)]">
                {title}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
                {skills.map((skill) => (
                    <span
                        key={skill}
                        className="rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm text-[var(--color-text-secondary)]"
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </div>
    );
}

interface EducationItemProps {
    year: string;
    degree: string;
    institution: string;
    location: string;
    result: string;
    featured?: boolean;
}

function EducationItem({
    year,
    degree,
    institution,
    location,
    result,
    featured = false,
}: EducationItemProps) {
    return (
        <div className="relative grid gap-4 sm:grid-cols-[90px_minmax(0,1fr)] sm:gap-8">
            {/* Timeline marker */}
            <div className="relative hidden sm:block">
                <div
                    className={`absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 ${featured
                        ? "border-[var(--color-accent)] bg-[var(--color-background)]"
                        : "border-[var(--color-border-hover)] bg-[var(--color-background)]"
                        }`}
                />
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors duration-300 hover:border-[var(--color-border-hover)]">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <p className="font-mono text-xs text-[var(--color-text-muted)]">
                            {year}
                        </p>

                        <h3 className="mt-2 font-display text-xl font-semibold text-[var(--color-text-primary)]">
                            {degree}
                        </h3>

                        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                            {institution}
                        </p>

                        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                            {location}
                        </p>
                    </div>

                    <span
                        className={`shrink-0 rounded-lg border px-3 py-2 font-mono text-xs ${featured
                            ? "border-[var(--color-accent)]/30 text-[var(--color-accent)]"
                            : "border-[var(--color-border)] text-[var(--color-text-secondary)]"
                            }`}
                    >
                        {result}
                    </span>
                </div>
            </div>
        </div>
    );
}

interface AchievementCardProps {
    number: string;
    title: string;
    category: string;
    description: string;
}

function AchievementCard({
    number,
    title,
    category,
    description,
}: AchievementCardProps) {
    return (
        <article className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors duration-300 hover:border-[var(--color-border-hover)]">
            <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-xs text-[var(--color-accent)]">
                    {number}
                </span>

                <span className="rounded-full border border-[var(--color-border)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                    {category}
                </span>
            </div>

            <h3 className="mt-8 font-display text-xl font-semibold text-[var(--color-text-primary)]">
                {title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                {description}
            </p>
        </article>
    );
}

export default Resume;