import { Fragment, type CSSProperties } from 'react';
import Image from 'next/image';
import { Mail, MapPin, ArrowRight, ChevronRight } from 'lucide-react';
import { DATA, SITE_URL } from '@/lib/data';
import { GithubIcon, LinkedinIcon } from '@/components/icons';
import Nav from '@/components/Nav';
import Projects from '@/components/Projects';
import Timeline from '@/components/Timeline';
import { CopyEmail, ContactForm } from '@/components/Contact';
import { MotionProvider, Reveal, SplitHeading, Magnetic } from '@/components/motion';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

/** Hero headline: each word rises from behind a mask (CSS only, so it starts at first paint). */
function HeroTitle() {
  const parts: { text: string; accent?: boolean }[] = [
    { text: 'Digital' }, { text: 'Technology' }, { text: '&' },
    { text: 'Intelligent', accent: true }, { text: 'Systems', accent: true },
  ];
  return (
    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.05]">
      {parts.map((p, i) => (
        <Fragment key={p.text}>
          <span className="word-mask">
            <span style={{ '--i': i } as CSSProperties} className={p.accent ? 'text-accent-blue' : undefined}>
              {p.text}
            </span>
          </span>
          {i < parts.length - 1 && ' '}
        </Fragment>
      ))}
    </h1>
  );
}

function TechMarquee({ items }: { items: string[] }) {
  const row = (hidden?: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {items.map((name) => (
        <li key={name} className="flex items-center gap-10 whitespace-nowrap text-sm font-semibold uppercase tracking-widest text-subtle">
          {name}
          <span className="h-1 w-1 rounded-full bg-accent-blue" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden border-y border-border py-6" aria-label="Technologies I work with">
      <div className="marquee-track">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}

export default function Home() {
  const profile = DATA.profile;
  const categories = Array.from(new Set(DATA.skills.map((s) => s.category)));
  const liveCount = DATA.projects.filter((p) => p.links.some((l) => l.kind !== 'source')).length;
  const stats = [
    { value: DATA.projects.length, label: 'Projects' },
    { value: liveCount, label: 'Live demos' },
    { value: 'M.Sc.', label: 'Ostfalia University' },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: SITE_URL,
    image: `${SITE_URL}${profile.profile_image}`,
    jobTitle: 'M.Sc. Digital Technology student, AI & Machine Learning',
    description: profile.about,
    email: `mailto:${profile.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Wolfenbüttel', addressRegion: 'Lower Saxony', addressCountry: 'DE' },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Ostfalia University of Applied Sciences' },
      { '@type': 'CollegeOrUniversity', name: 'Veer Narmad South Gujarat University' },
    ],
    knowsAbout: DATA.skills.map((s) => s.name),
    sameAs: [profile.linkedin, profile.github],
  };

  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-md focus:bg-foreground focus:text-background focus:text-sm focus:font-bold">
        Skip to content
      </a>
      <div id="top" className="min-h-screen font-sans antialiased bg-background text-foreground">
        <Nav name={profile.name} />

        <main id="main">
          <section className="relative isolate pt-28 md:pt-40 pb-20">
            <div className="hero-bg" aria-hidden="true" />
            <div className="max-w-5xl mx-auto px-6">
              <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                <div className="lg:col-span-8 order-2 lg:order-1">
                  <div className="fade-up flex items-center gap-2 mb-8" style={delay(0)}>
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-ping motion-reduce:animate-none" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-widest text-subtle">
                      Available for Werkstudent roles in AI / ML
                    </span>
                  </div>
                  <HeroTitle />
                  <p className="fade-up text-lg md:text-xl text-muted leading-relaxed max-w-xl mb-12" style={delay(450)}>
                    {profile.headline}
                  </p>
                  <div className="fade-up flex flex-wrap items-center gap-4" style={delay(550)}>
                    <Magnetic>
                      <a
                        href="#projects"
                        className="group px-8 py-4 bg-foreground text-background text-sm font-bold rounded-lg hover:opacity-90 transition-opacity flex items-center gap-3"
                      >
                        View projects <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                      </a>
                    </Magnetic>
                    <Magnetic>
                      <a
                        href="#contact"
                        className="block px-8 py-4 border border-border text-sm font-bold rounded-lg hover:border-accent-blue hover:text-accent-blue transition-colors"
                      >
                        Get in touch
                      </a>
                    </Magnetic>
                    <div className="flex gap-4 ml-2">
                      <a aria-label="LinkedIn (opens in a new tab)" href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-subtle hover:text-accent-blue transition-colors"><LinkedinIcon size={20} /></a>
                      <a aria-label="GitHub (opens in a new tab)" href={profile.github} target="_blank" rel="noopener noreferrer" className="text-subtle hover:text-accent-blue transition-colors"><GithubIcon size={20} /></a>
                    </div>
                  </div>
                  <dl className="fade-up grid grid-cols-3 gap-6 mt-14 pt-8 border-t border-border max-w-xl" style={delay(650)}>
                    {stats.map((s) => (
                      <div key={s.label} className="flex flex-col-reverse">
                        <dt className="text-xs font-bold uppercase tracking-widest text-subtle mt-1">{s.label}</dt>
                        <dd className="text-3xl font-bold tracking-tight">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="lg:col-span-4 relative order-1 lg:order-2 flex items-center gap-5 lg:block">
                  <div
                    className="fade-up relative w-20 shrink-0 lg:w-full aspect-square pro-card overflow-hidden lg:mb-6 lg:max-w-[280px] lg:ml-auto"
                    style={delay(200)}
                  >
                    <Image
                      src={profile.profile_image}
                      alt={`Portrait of ${profile.name}`}
                      fill
                      sizes="(min-width: 1024px) 280px, 80px"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                      priority
                    />
                  </div>
                  <div className="fade-up flex flex-col gap-1 lg:px-2 lg:text-right" style={delay(300)}>
                    <div className="flex items-center gap-2 text-subtle font-semibold text-xs uppercase tracking-widest lg:justify-end">
                      <MapPin size={12} aria-hidden="true" /> {profile.location}
                    </div>
                    <div className="text-sm font-medium text-subtle">Master of Science in Digital Technology</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <TechMarquee items={DATA.skills.map((s) => s.name)} />

          <div className="max-w-5xl mx-auto px-6">
            <section id="about">
              <div className="grid lg:grid-cols-12 gap-12">
                <div className="lg:col-span-4">
                  <p className="eyebrow mb-4">/ Background</p>
                  <SplitHeading text="Bridging AI with Engineering." className="text-3xl font-bold tracking-tight mb-6" />
                </div>
                <div className="lg:col-span-8">
                  <Reveal className="text-lg leading-relaxed text-muted space-y-6">
                    <p>{profile.about}</p>
                  </Reveal>
                  <div className="grid sm:grid-cols-2 gap-10 pt-10">
                    {categories.map((category, i) => (
                      <Reveal key={category} delay={i * 0.08}>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-subtle mb-4 border-b border-border pb-2">{category}</h3>
                        <ul className="flex flex-wrap gap-2">
                          {DATA.skills.filter((s) => s.category === category).map((skill) => (
                            <li
                              key={skill.name}
                              className="text-xs font-bold text-muted px-3 py-1.5 border border-border rounded-md hover:border-accent-blue hover:text-accent-blue hover:-translate-y-0.5 transition-all"
                            >
                              {skill.name}
                            </li>
                          ))}
                        </ul>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section id="projects" className="border-t border-border">
              <div className="flex flex-wrap justify-between items-end gap-6 mb-16">
                <div>
                  <p className="eyebrow mb-4">/ Portfolio</p>
                  <SplitHeading text="Selected Projects" className="text-4xl font-bold tracking-tight" />
                </div>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-subtle hover:text-accent-blue transition-colors">
                  <GithubIcon size={14} /> All repositories <ChevronRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </a>
              </div>
              <Projects projects={DATA.projects} />
            </section>

            <section id="education" className="border-t border-border">
              <div className="max-w-4xl mx-auto">
                <p className="eyebrow mb-4 text-center">/ Academic record</p>
                <SplitHeading text="Education" className="text-4xl font-bold tracking-tight mb-12 text-center" />
                <Timeline items={DATA.education} />
              </div>
            </section>

            <section id="contact" className="border-t border-border mb-20">
              <Reveal y={40}>
                <div className="pro-card p-8 md:p-16">
                  <div className="grid lg:grid-cols-2 gap-16">
                    <div>
                      <p className="eyebrow mb-6">/ Contact</p>
                      <SplitHeading text="Let's talk." className="text-4xl font-bold tracking-tight mb-6" />
                      <p className="text-muted mb-8">
                        Open to Werkstudent roles and projects in AI, Machine Learning and Intelligent Systems.
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <a href={`mailto:${profile.email}`} className="flex items-center gap-3 font-semibold text-sm hover:text-accent-blue transition-colors break-all">
                          <Mail size={16} className="text-accent-blue shrink-0" aria-hidden="true" />
                          {profile.email}
                        </a>
                        <CopyEmail email={profile.email} />
                      </div>
                      <div className="flex gap-6 mt-8 text-xs font-bold uppercase tracking-widest text-subtle">
                        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent-blue transition-colors"><LinkedinIcon size={14} /> LinkedIn</a>
                        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent-blue transition-colors"><GithubIcon size={14} /> GitHub</a>
                      </div>
                    </div>
                    <ContactForm email={profile.email} />
                  </div>
                </div>
              </Reveal>
            </section>
          </div>
        </main>

        <footer className="py-12 px-6 border-t border-border">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="font-bold text-lg tracking-tight">
              {profile.name}<span className="text-accent-blue">.</span>
            </div>
            <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-subtle">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent-blue transition-colors">LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent-blue transition-colors">GitHub</a>
              <a href={`mailto:${profile.email}`} className="hover:text-accent-blue transition-colors">Email</a>
            </div>
            <p className="text-xs font-bold text-subtle uppercase tracking-widest">
              © {new Date().getFullYear()} / {profile.name}
            </p>
          </div>
        </footer>
      </div>
    </MotionProvider>
  );
}
