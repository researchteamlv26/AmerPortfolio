import {
  profile, stats, news, themes, thesis, publications, manuscripts,
  projects, kindColor, leadership, education, awards, skills,
} from "./data";
import { Mail, GitHub, LinkedIn, ThemeIcon } from "./icons";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nav = [
  ["#news", "News"], ["#research", "Research"], ["#publications", "Publications"],
  ["#projects", "Projects"], ["#experience", "Experience"], ["#awards", "Awards"], ["#contact", "Contact"],
];

function Band({ id, color, children }) {
  return (
    <div className="band" style={color ? { "--bandc": color } : undefined}>
      <section id={id}>{children}</section>
    </div>
  );
}

function Pub({ item: [badge, title, venue], rev }) {
  return (
    <div className="pub">
      <span className={`badge${rev ? " rev" : ""}`}>{badge}</span>
      <div>
        <h3>{title}</h3>
        <p className="v"><i>{venue}</i></p>
      </div>
    </div>
  );
}

function ProjectCard({ item: [kind, title, text, tech, url] }) {
  const inner = (
    <>
      <span className="kind">{kind}</span>
      <h3>{title}</h3>
      <p>{text}</p>
      <div className="chips">{tech.split("|").map((t) => <span key={t}>{t}</span>)}</div>
      {url && <span className="go">{url.includes("github.com") ? "View on GitHub" : "Visit site"} →</span>}
    </>
  );
  const style = { "--c": kindColor[kind] };
  return url ? (
    <a className="card" style={style} href={url} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : (
    <article className="card" style={style}>{inner}</article>
  );
}

function Timeline({ items }) {
  return (
    <ul className="tl">
      {items.map(([h, d, s]) => (
        <li key={h}>
          <div className="h"><b>{h}</b><span className="d">{d}</span></div>
          <p className="s">{s}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <header className="top">
        <div className="wrap">
          <b>{profile.name}</b>
          <nav>{nav.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</nav>
        </div>
      </header>

      <div className="hero">
        <div className="wrap">
          <img src={`${base}/photo.jpg`} alt="Portrait of Ahnaf Amer at the Department of CSE, AUST" width="480" height="425" />
          <div>
            <h1>{profile.name}</h1>
            <p className="role">{profile.role}<br />{profile.org}</p>
            <p className="bio">{profile.bio}</p>
            <div className="acts">
              <a className="act main" href={`mailto:${profile.email}`}><Mail />{profile.email}</a>
              <a className="act" href={profile.github}><GitHub />GitHub</a>
              <a className="act" href={profile.linkedin}><LinkedIn />LinkedIn</a>
            </div>
            <div className="hstats">
              {stats.map(([n, l]) => <span key={l}><b>{n}</b>{l}</span>)}
            </div>
          </div>
        </div>
      </div>

      <main>
        <Band id="news">
          <h2>News</h2>
          <ul className="news">
            {news.map(([d, t]) => <li key={t}><time>{d}</time><span>{t}</span></li>)}
          </ul>
        </Band>

        <Band id="research" color="#f0f9ff">
          <h2>Research</h2>
          <div className="themes">
            {themes.map((t) => (
              <div className="th" key={t.title}>
                <ThemeIcon name={t.icon} />
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
          <div className="thesis">
            <p className="k">{thesis.meta}</p>
            <h3>{thesis.title}</h3>
            <p>{thesis.summary}</p>
            <ul>{thesis.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <p className="sup">Supervisor: <a href={thesis.supervisorUrl} target="_blank" rel="noopener noreferrer">{thesis.supervisor}</a>, {thesis.supervisorTitle}</p>
          </div>
        </Band>

        <Band id="publications">
          <h2>Publications</h2>
          <h3 className="sub">Conference papers</h3>
          {publications.map((p) => <Pub key={p[1]} item={p} />)}
          <h3 className="sub">Under review and in preparation</h3>
          {manuscripts.map((p) => <Pub key={p[1]} item={p} rev />)}
        </Band>

        <Band id="projects" color="#fff7ed">
          <h2>Projects</h2>
          <div className="grid">{projects.map((p) => <ProjectCard key={p[1]} item={p} />)}</div>
        </Band>

        <Band id="experience">
          <h2>Experience and education</h2>
          <div className="cols">
            <div><h3>Leadership</h3><Timeline items={leadership} /></div>
            <div><h3>Education</h3><Timeline items={education} /></div>
          </div>
        </Band>

        <Band id="awards" color="#ecfdf5">
          <h2>Awards and competitions</h2>
          <div className="aw">
            {awards.map(([h, list]) => (
              <div key={h}><h3>{h}</h3><ul>{list.map((x) => <li key={x}>{x}</li>)}</ul></div>
            ))}
          </div>
        </Band>

        <Band id="skills">
          <h2>Skills</h2>
          {skills.map(([h, l]) => <div className="sk" key={h}><b>{h}</b><span>{l}</span></div>)}
        </Band>
      </main>

      <footer className="foot" id="contact">
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>Let&apos;s work together</h2>
              <p>Open to research collaborations, research assistant roles and graduate study opportunities in deep learning and NLP.</p>
            </div>
            <a href={`mailto:${profile.email}`}>Email me</a>
          </div>
          <div className="fcols">
            <div>
              <h3>{profile.name}</h3>
              <p>Undergraduate researcher, Department of CSE, Ahsanullah University of Science and Technology, Dhaka, Bangladesh.</p>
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
                <li><a href="#awards">Awards</a></li>
              </ul>
            </div>
            <div>
              <h3>Contact</h3>
              <ul>
                <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
                <li>{profile.phone}</li>
                <li>{profile.location}</li>
              </ul>
            </div>
          </div>
          <div className="fbot"><span>© 2026 {profile.name}</span><span>Deep learning · Bangla NLP · AI for agriculture</span></div>
        </div>
      </footer>
    </>
  );
}
