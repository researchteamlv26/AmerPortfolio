import {
  profile, themes, thesis, publications, manuscripts, projects, kindColor,
  leadership, education, awards, skills, highlights, heroStats, news,
} from "./data";
import { Mail, GitHub, LinkedIn, ThemeIcon } from "./icons";
import HeroCanvas from "./HeroCanvas";
import Nav from "./Nav";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

function Head({ k, title, note }) {
  return (
    <div className="head">
      <span className="k">{k}</span>
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  );
}

// Generated cover art for each project card, drawn from its category.
function Thumb({ kind, title }) {
  const c = kindColor[kind] || "#2563eb";
  const glyph = {
    Research: <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"><circle cx="0" cy="-14" r="6" /><circle cx="-18" cy="12" r="6" /><circle cx="18" cy="12" r="6" /><path d="M-4-9-14 7M4-9 14 7M-12 12h24" /></g>,
    Web: <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><rect x="-26" y="-20" width="52" height="38" rx="5" /><path d="M-26-10h52M-10 2l-7 6 7 6M10 2l7 6-7 6" /></g>,
    "Live site": <g fill="none" stroke="#fff" strokeWidth="3"><circle r="22" /><path d="M-22 0h44M0-22c-9 8-9 36 0 44M0-22c9 8 9 36 0 44" /></g>,
    Mobile: <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"><rect x="-14" y="-24" width="28" height="48" rx="6" /><path d="M-4 17h8" /></g>,
    Game: <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"><path d="M-26-6a8 8 0 0 1 8-8h36a8 8 0 0 1 8 8l3 16a6 6 0 0 1-11 4l-4-6h-24l-4 6a6 6 0 0 1-11-4z" /><path d="M-15-4v10M-20 1h10" /><circle cx="14" cy="-1" r="2" fill="#fff" /><circle cx="20" cy="4" r="2" fill="#fff" /></g>,
  }[kind];
  const id = `g${title.replace(/[^a-z0-9]/gi, "")}`;
  return (
    <svg className="thumb" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c} />
          <stop offset="1" stopColor="#0b1530" />
        </linearGradient>
        <pattern id={`${id}p`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#ffffff2e" />
        </pattern>
      </defs>
      <rect width="320" height="150" fill={`url(#${id})`} />
      <rect width="320" height="150" fill={`url(#${id}p)`} />
      <circle cx="260" cy="20" r="70" fill="#ffffff14" />
      <circle cx="40" cy="150" r="50" fill="#ffffff10" />
      <g transform="translate(160 75)">{glyph}</g>
    </svg>
  );
}

function ProjectCard({ item: [kind, title, text, tech, url] }) {
  const inner = (
    <>
      <Thumb kind={kind} title={title} />
      <div className="pbody">
        <span className="kind">{kind}</span>
        <h3>{title}</h3>
        <p>{text}</p>
        <ul className="chips">{tech.split("|").map((t) => <li key={t}>{t}</li>)}</ul>
        {url && <span className="go">{url.includes("github.com") ? "View on GitHub" : "Visit site"} <b aria-hidden="true">→</b></span>}
      </div>
    </>
  );
  const style = { "--c": kindColor[kind] };
  return url ? (
    <a className="pcard" style={style} href={url} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : (
    <article className="pcard" style={style}>{inner}</article>
  );
}

// Rows with the date in a fixed left column, so every date lines up.
function DatedList({ items, className = "" }) {
  return (
    <ol className={`dated ${className}`}>
      {items.map(([d, h, s]) => (
        <li key={h + d}>
          <time>{d}</time>
          <span className="dot" aria-hidden="true" />
          <div>
            <h3>{h}</h3>
            {s && <p>{s}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

const awardCount = awards.reduce((n, [, list]) => n + list.length, 0);

export default function Home() {
  return (
    <>
      <Nav name={profile.name} />

      <header className="hero" id="top">
        <HeroCanvas />
        <div className="heroIn">
          <div className="heroText">
            <p className="hello">Undergraduate researcher · CSE, AUST</p>
            <h1>{profile.name}</h1>
            <p className="tag">Deep learning for low-resource language and smart agriculture in Bangladesh.</p>
            <ul className="hl">
              {highlights.map(([b, t]) => <li key={t}><span>{b}</span>{t}</li>)}
            </ul>
            <div className="hstats">
              {heroStats.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}
            </div>
            <div className="ctas">
              <a className="btn primary" href={`${base}/Ahnaf_Amer_CV.pdf`} target="_blank" rel="noopener">Download CV</a>
              <a className="btn" href="#contact">Contact me</a>
              <a className="icon" href={profile.github} aria-label="GitHub"><GitHub /></a>
              <a className="icon" href={profile.linkedin} aria-label="LinkedIn"><LinkedIn /></a>
            </div>
          </div>
          <div className="portrait">
            <div className="ring" aria-hidden="true" />
            <img src={`${base}/photo.jpg`} alt="Portrait of Ahnaf Amer at the Department of CSE, AUST" width="480" height="425" />
            <span className="badge"><i aria-hidden="true" />Open to research collaborations</span>
          </div>
        </div>
      </header>

      <main>
        <section className="sec news" aria-label="Latest updates">
          <div className="newsBox">
            <h2 className="newsT">Latest updates</h2>
            <DatedList items={news.map(([d, t]) => [d, t, ""])} className="compact" />
          </div>
        </section>

        <section id="education" className="sec">
          <Head k="Education" title="Where I study" />
          <div className="edu">
            {education.map(([h, d, s], i) => (
              <article key={h} className={i === 0 ? "main" : ""}>
                <span className="logo" style={{ background: i === 0 ? "#1e40af" : "#475569" }}>{i === 0 ? "AUST" : "EUSC"}</span>
                <div>
                  <span className="d">{d}</span>
                  <h3>{h}</h3>
                  <p>{s}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="research" className="sec tint">
          <div className="inner">
            <Head k="Research" title="What I work on" note="Models that hold up on noisy, real-world data from Bangladesh." />
            <div className="themes">
              {themes.map((t) => (
                <div className="th" key={t.title}>
                  <ThemeIcon name={t.icon} />
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              ))}
            </div>
            <article className="thesis">
              <div className="thL">
                <span className="pill">Undergraduate thesis</span>
                <h3>{thesis.title}</h3>
                <p>{thesis.summary}</p>
                <p className="sup">Supervisor: <a href={thesis.supervisorUrl} target="_blank" rel="noopener noreferrer">{thesis.supervisor}</a>, {thesis.supervisorTitle}</p>
              </div>
              <ol className="thR">
                {thesis.points.map((p, i) => <li key={p}><b>{i + 1}</b>{p}</li>)}
              </ol>
            </article>
          </div>
        </section>

        <section id="publications" className="sec">
          <Head k="Publications" title="Papers and manuscripts" note={`${publications.length} conference papers · ${manuscripts.length} manuscripts under review or in preparation`} />
          <div className="pubs">
            {publications.map(([b, t, v]) => (
              <article className="pub" key={t}>
                <span className="pb">{b}</span>
                <h3>{t}</h3>
                <p>{v}</p>
              </article>
            ))}
          </div>
          <h3 className="sub">Under review and in preparation</h3>
          <div className="mss">
            {manuscripts.map(([b, t, v]) => (
              <article className="ms" key={t}>
                <span className="mb">{b}</span>
                <div><h4>{t}</h4><p>{v}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="sec tint2">
          <div className="inner">
            <Head k="Projects" title="Things I have built" note="Research code, full-stack web apps, mobile apps and a game. Cards with a link open the code or the live site." />
            <div className="pgrid">{projects.map((p) => <ProjectCard key={p[1]} item={p} />)}</div>
          </div>
        </section>

        <section id="experience" className="sec">
          <Head k="Experience" title="Leadership" />
          <article className="org">
            <header className="orgHead">
              <img src={`${base}/arc-logo.png`} alt="AUST Robotics Club logo" width="256" height="256" />
              <div>
                <h3>AUST Robotics Club</h3>
                <p>Ahsanullah University of Science and Technology · Fall 2022 – Present</p>
              </div>
            </header>
            <DatedList items={leadership.map(([h, d, s]) => [d, h, s === "AUST Robotics Club" ? "" : s.replace("AUST Robotics Club · ", "")])} />
          </article>
        </section>

        <section id="awards" className="sec tint3">
          <div className="inner">
            <Head k="Awards" title={`${awardCount} awards and competitions`} />
            <div className="aw">
              {awards.map(([h, list], i) => (
                <div key={h} className={`awc a${i}`}>
                  <div className="awh"><span>{list.length}</span><h3>{h}</h3></div>
                  <ul>{list.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="sec">
          <Head k="Skills" title="Tools I use" />
          <div className="skills">
            {skills.map(([h, l]) => (
              <div className="sk" key={h}>
                <h3>{h}</h3>
                <ul className="chips">{l.split(", ").map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="foot" id="contact">
        <div className="footIn">
          <div className="cta">
            <div>
              <span className="k">Contact</span>
              <h2>Let&apos;s work together</h2>
              <p>Open to research collaborations, research assistant roles and graduate study opportunities in deep learning and NLP.</p>
            </div>
            <a className="btn primary" href={`mailto:${profile.email}`}><Mail />Email me</a>
          </div>
          <div className="fcols">
            <div>
              <h3>{profile.name}</h3>
              <p>Undergraduate researcher, Department of CSE, Ahsanullah University of Science and Technology.</p>
              <div className="soc">
                <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
                <a href={profile.github} aria-label="GitHub"><GitHub /></a>
                <a href={profile.linkedin} aria-label="LinkedIn"><LinkedIn /></a>
              </div>
            </div>
            <div>
              <h3>Explore</h3>
              <ul>
                <li><a href="#research">Research</a></li>
                <li><a href="#publications">Publications</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href={`${base}/Ahnaf_Amer_CV.pdf`} target="_blank" rel="noopener">CV (PDF)</a></li>
              </ul>
            </div>
            <div>
              <h3>Reach me</h3>
              <ul>
                <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
                <li>{profile.phone}</li>
                <li>{profile.location}</li>
              </ul>
            </div>
          </div>
          <div className="fbot"><span>© 2026 {profile.name}</span><a href="#top">Back to top ↑</a></div>
        </div>
      </footer>
    </>
  );
}
