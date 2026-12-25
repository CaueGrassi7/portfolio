import Image from "next/image";
import { Ammonia } from "./ammonia";
import c101 from "./c101-routes.json";
import { LanguageSwitch } from "./language-switch";
import { aucRanges, links, type Content } from "./content";

/** Rewarming curves, T(t) = 1 - e^(-t/tau): the signal studied in the thesis. */
function RewarmingCurves() {
  const curves = Array.from({ length: 14 }, (_, i) => {
    const height = 40 + i * 26;
    const tau = 330 - i * 16;
    return Array.from({ length: 73 }, (_, p) => {
      const x = p * 20;
      return `${x},${(400 - height * (1 - Math.exp(-x / tau))).toFixed(1)}`;
    }).join(" ");
  });
  return (
    <svg className="curves" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
      {curves.map((points, i) => (
        <polyline key={points} points={points} strokeOpacity={0.12 + i * 0.035} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

// The chart axis runs from 0.4 to 0.8.
const pct = (auc: number) => `${((auc - 0.4) / 0.4) * 100}%`;

function AucChart({ t }: { t: Content["thesis"] }) {
  return (
    <figure className="auc">
      <figcaption>{t.chartTitle}</figcaption>
      <ul>
        {aucRanges.map((r, i) => (
          <li key={t.chartRows[i].label} className={r.best ? "best" : undefined}>
            <span>{t.chartRows[i].label}</span>
            <strong>{t.chartRows[i].value}</strong>
            <div className="track" aria-hidden="true">
              <i className="chance" style={{ left: pct(0.5) }} />
              <i className="mark" style={{ left: pct(r.from), width: `calc(${pct(r.to - r.from + 0.4)} + 10px)` }} />
            </div>
          </li>
        ))}
      </ul>
      <p>{t.chartNote}</p>
    </figure>
  );
}

function Architecture({ t }: { t: Content["mizukage"]["architecture"] }) {
  return (
    <section className="architecture">
      <h3>{t.title}</h3>
      <div className="layers">
        {[...t.apps, t.core, t.platform].map(([name, detail], i) => (
          <div key={name} className={i < 2 ? "node app" : i === 2 ? "node core" : "node"}>
            <strong>{name}</strong>
            <span>{detail}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function RouteMap({ alt }: { alt: string }) {
  const [dx, dy] = c101.depot;
  // Coordinates span 0-95 by 5-85; y grows upward in the benchmark.
  const point = ([x, y]: number[]) => `${x},${90 - y}`;
  return (
    <svg className="routes" viewBox="-27 -2 150 94" role="img" aria-label={alt}>
      {c101.routes.map((route) => (
        <polygon key={route.join()} points={[[dx, dy], ...route].map(point).join(" ")} />
      ))}
      {c101.routes.flat().map(([x, y]) => <circle key={`${x},${y}`} cx={x} cy={90 - y} r="0.8" />)}
      <rect x={dx - 1.8} y={90 - dy - 1.8} width="3.6" height="3.6" />
    </svg>
  );
}

const month = (value: string) => {
  const [year, m] = value.split("-").map(Number);
  return year * 12 + m - 1;
};
const START = month("2024-07");
const SPAN = month("2027-01") - START;

function Timeline({ from, to }: { from: string; to: string }) {
  const left = ((month(from) - START) / SPAN) * 100;
  const width = ((month(to) + 1 - month(from)) / SPAN) * 100;
  return <div className="span" aria-hidden="true"><i style={{ left: `${left}%`, width: `${width}%` }} /></div>;
}

function Actions({ t, resume }: { t: Content; resume?: boolean }) {
  return (
    <div className="actions">
      <a className="button" href={links.email}>{t.emailMe}</a>
      {resume && <a href="#resume">{t.resume.link}</a>}
      <a href={links.linkedin}>LinkedIn</a>
      <a href={links.github}>GitHub</a>
    </div>
  );
}

export function Home({ t }: { t: Content }) {
  const thumbnails = [
    <Image key="leaf" src="/leaflens.png" alt="" width={1869} height={951} sizes="(max-width: 900px) 100vw, 400px" />,
    <Image key="crop" src="/smart-crop.png" alt="" width={1896} height={948} sizes="(max-width: 900px) 100vw, 400px" />,
    <RouteMap key="routes" alt={t.routesAlt} />,
  ];
  return (
    <>
      <div className="bar">
        <nav className="wrap" aria-label={t.nav.label}>
          <a className="name" href="#top">Caue Grassi</a>
          <a href="#work">{t.nav.work}</a>
          <a href="#experience">{t.nav.experience}</a>
          <a href="#contact">{t.nav.contact}</a>
          <LanguageSwitch current={t.lang} label={t.languageLabel} />
        </nav>
      </div>

      <header className="hero" id="top">
        <div className="wrap intro">
          <h1>{t.headline}</h1>
          <p className="lead">{t.intro}</p>
          <Actions t={t} resume />
        </div>
        <RewarmingCurves />
        <dl className="wrap facts">
          {t.facts.map(([term, value]) => (
            <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </header>

      <main>
        <section id="work" className="wrap case">
          <div className="opening">
            <div>
              <h2>Mizukage Koi Manager</h2>
              <p className="lead">{t.mizukage.lead}</p>
            </div>
            <div className="copy">
              {t.mizukage.body.map((p) => <p key={p}>{p}</p>)}
              <p className="stack">Next.js, React Native, Supabase, PostgreSQL</p>
              <a href={links.mizukage}>{t.mizukage.visit}</a>
            </div>
          </div>
          <a className="shot" href={links.mizukage}>
            <Image
              src="/koi-manager-app.png" alt={t.mizukage.imageAlt} width={2040} height={830}
              sizes="(max-width: 1260px) 100vw, 1216px"
            />
          </a>
          <div className="details">
            <Architecture t={t.mizukage.architecture} />
            <Ammonia t={t.mizukage.ammonia} lang={t.lang} />
          </div>
        </section>

        <section className="dark">
          <div className="wrap case split">
            <div className="copy">
              <h2>{t.thesis.title}</h2>
              <p className="lead">{t.thesis.lead}</p>
              {t.thesis.body.map((p) => <p key={p}>{p}</p>)}
              <p className="stack">PyTorch, ResNet18, scikit-learn</p>
              <div className="links">
                <a href={links.thesis}>{t.thesis.read}</a>
                <a href={links.thesisCode}>{t.thesis.code}</a>
              </div>
            </div>
            <AucChart t={t.thesis} />
          </div>
        </section>

        <section className="wrap case">
          <div className="opening">
            <div>
              <h2>Cífria</h2>
              <p className="lead">{t.cifria.lead}</p>
            </div>
            <div className="copy">
              <p>{t.cifria.body}</p>
              <p className="stack">React Native, FastAPI, PostgreSQL</p>
            </div>
          </div>
          <ol className="flow">
            {t.cifria.steps.map(([verb, rest]) => (
              <li key={verb}><strong>{verb}</strong> {rest}</li>
            ))}
          </ol>
        </section>

        <section className="mist">
          <div className="wrap case">
            <h2>{t.moreProjects}</h2>
            <ul className="gallery">
              {t.otherProjects.map((p, i) => (
                <li key={p.name}>
                  <div className="thumb">{thumbnails[i]}</div>
                  <h3><a href={p.href}>{p.name}</a></h3>
                  <p>{p.text}</p>
                  <p className="stack">{p.stack}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="experience" className="wrap case">
          <h2>{t.experience}</h2>
          <div className="years" aria-hidden="true">
            <div className="span"><span style={{ left: "20%" }}>2025</span><span style={{ left: "60%" }}>2026</span></div>
          </div>
          <ul className="jobs">
            {t.jobs.map((j) => (
              <li key={j.place}>
                <div>
                  <h3>{j.place}</h3>
                  <p>{j.role}</p>
                  <p className="stack">{j.dates}</p>
                </div>
                <p>{j.text}</p>
                <Timeline from={j.from} to={j.to} />
              </li>
            ))}
          </ul>
          <h2 className="second">{t.skillsTitle}</h2>
          <dl className="skills">
            {t.skills.map(([term, value]) => (
              <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </section>

        <section id="resume" className="mist">
          <div className="wrap case resume">
            <div className="copy">
              <h2>{t.resume.title}</h2>
              <p className="lead">{t.resume.text}</p>
              <div className="actions">
                <a className="button" href={t.resume.file} download>{t.resume.download}</a>
                <a href={t.resume.file} target="_blank">{t.resume.open}</a>
              </div>
              <a href={t.resume.other.href} lang={t.resume.other.lang} hrefLang={t.resume.other.lang} target="_blank">
                {t.resume.other.text}
              </a>
            </div>
            <div className="pages">
              {t.resume.pages.map((page, i) => (
                <a key={page.src} href={`${t.resume.file}#page=${i + 1}`} target="_blank">
                  <Image src={page.src} alt={page.alt} width={910} height={1287} sizes="(max-width: 900px) 50vw, 380px" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <div>
            <h2>{t.contact.title}</h2>
            <p>{t.contact.text}</p>
          </div>
          <Actions t={t} />
        </div>
      </footer>
    </>
  );
}
