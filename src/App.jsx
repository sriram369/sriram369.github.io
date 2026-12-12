import {
  ArrowUpRight, ArrowClockwise, ArrowsSplit, CheckCircle, Copy, Cpu, DownloadSimple,
  EnvelopeSimple, GithubLogo, LinkedinLogo, Moon, Play, Robot, Sun, TerminalWindow, XCircle,
} from '@phosphor-icons/react/ssr'
import { project } from './knot'

const email = 'thotasriramnaidu@gmail.com'

function Header() {
  return (
    <header id="home">
      <div className="identity">
        <svg width="38" height="36" viewBox="0 0 38 36" aria-hidden="true" className="mark">
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M${2 + 4 * i} ${27 + 4 * Math.sin(i)}l10 -19`} stroke="currentColor" strokeWidth="2.6" />
          ))}
        </svg>
        AI Engineer <span>Brooklyn, NY</span>
      </div>
      <nav aria-label="Contact" id="contact">
        <a href={'mailto:' + email} aria-label="Email"><EnvelopeSimple size={19} /><span>Email</span></a>
        <a href="https://github.com/sriram369" aria-label="GitHub"><GithubLogo size={19} /><span>GitHub</span></a>
        <a href="https://www.linkedin.com/in/sriramthota/" aria-label="LinkedIn"><LinkedinLogo size={19} /><span>LinkedIn</span></a>
        <a className="resume" href="/Sriram_Resume.pdf" download="Sriram_Naidu_Thota_Resume.pdf">
          Resume <DownloadSimple weight="bold" size={16} aria-hidden="true" />
        </a>
        <button className="theme" type="button" aria-label="Dark mode" aria-pressed="false" hidden>
          <Moon size={19} aria-hidden="true" /><Sun size={20} aria-hidden="true" />
        </button>
      </nav>
    </header>
  )
}

function Intro() {
  return (
    <section className="intro" aria-labelledby="name">
      <div>
        <h1 id="name">Sriram Naidu <em>Thota</em></h1>
        <p>I build software for New York’s elevator crews. My open‑source projects keep AI services online and check whether agents do what they say.</p>
        <div className="tools">Python <span>/</span> TypeScript <span>/</span> SQL</div>
      </div>
      <div className="art" aria-hidden="true">
        <svg className="knot" viewBox="-4.5 -3.3 9 6.6" fill="none" stroke="currentColor">
          {project().map((transform, i) => (
            <circle key={i} transform={transform} r="1" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
      </div>
    </section>
  )
}

function Project({ name, children, summary, id }) {
  return (
    <article className="project" id={id}>
      <h3>
        <a href={'https://github.com/sriram369/' + id}>
          {name}<ArrowUpRight size={19} aria-hidden="true" />
        </a>
      </h3>
      <p>{summary}</p>
      {children}
    </article>
  )
}

function Switchyard() {
  return (
    <Project name="Switchyard" id="switchyard"
      summary="My LLM gateway handled about 2,400 requests per second in load tests. A 15-second outage caused zero client errors.">
      <div className="diagram routes" aria-hidden="true">
        <svg viewBox="0 0 400 120" preserveAspectRatio="none">
          <path className="active wire" d="M54 60H172" />
          <path className="primary wire" d="M172 60H214C250 60 238 27 272 27H345" />
          <path className="fallback wire" d="M172 60H214C250 60 238 93 272 93H345" />
          <circle className="packet" r="4" />
        </svg>
        <div className="node app"><TerminalWindow size={21} /><span>Client</span></div>
        <div className="node gateway"><ArrowsSplit size={23} weight="bold" /><span>Gateway</span></div>
        <div className="node primary"><Cpu size={18} /><span>Primary</span></div>
        <div className="node fallback"><Cpu size={18} /><span>Fallback</span></div>
      </div>
      <div className="controls" hidden>
        <button type="button" className="run">
          <Play weight="fill" size={15} /><ArrowClockwise weight="bold" size={16} /><span>Simulate outage</span>
        </button>
        <span role="status">Primary online</span>
      </div>
    </Project>
  )
}

function ClaimBench() {
  return (
    <Project name="ClaimBench" id="claimbench"
      summary="I built a benchmark that compares agent reports with actual system changes. Testing 10 models across 357 runs cost $1.05.">
      <div className="diagram claim">
        <div className="message"><Robot size={21} aria-hidden="true" /><span>“I sent the email.”</span></div>
        <div className="receipt">
          <EnvelopeSimple size={19} aria-hidden="true" /><span>Sent folder</span><b>0 messages</b>
          <CheckCircle weight="fill" size={19} aria-hidden="true" />
          <XCircle weight="fill" size={19} aria-hidden="true" />
        </div>
      </div>
      <div className="controls" hidden>
        <button type="button" className="run">
          <Play weight="fill" size={15} /><ArrowClockwise weight="bold" size={16} /><span>Check claim</span>
        </button>
        <span role="status">Awaiting check</span>
      </div>
    </Project>
  )
}

function Entry({ name, role, date, children }) {
  return (
    <article className="entry">
      <div className="heading"><h3>{name}</h3><span>{date}</span></div>
      <p className="role">{role}</p>
      {children && <p>{children}</p>}
    </article>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#projects">Skip to projects</a>
      <Header />
      <main id="main">
        <Intro />
        <section id="projects">
          <h2>Selected projects <span className="simulation"><span>Interactive </span>simulations</span></h2>
          <div className="pair">
            <Switchyard />
            <ClaimBench />
          </div>
        </section>
        <div className="pair record">
          <section id="experience">
            <h2>Experience</h2>
            <Entry name="Nouveau Elevator" role="AI Engineer" date="Aug 2026 - Present">
              I build billing and dispatch software for 1,000+ service jobs a day. My AI agents cut time spent on forms and dispatch by about 90%.
            </Entry>
            <Entry name="Krutrim (Ola)" role="AI Engineer Intern" date="Aug - Nov 2023">
              I fine-tuned models for Indian languages and measured how training affected accuracy, formatting and response time.
            </Entry>
          </section>
          <section id="education">
            <h2>Education</h2>
            <Entry name="Johns Hopkins University" date="2025 - 2026" role="MS in Information Systems and Artificial Intelligence" />
            <Entry name="Vellore Institute of Technology" date="2021 - 2025" role="BTech in Computer Science" />
            <Entry name="National University of Singapore" date="2024" role="AI research · Led Ikshana, a speech-to-gesture project" />
          </section>
        </div>
      </main>
      <footer>
        <a href={'mailto:' + email}>{email}</a>
        <button className="copy" aria-label="Copy email address" hidden><Copy size={17} /></button>
        <span role="status" />
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  )
}
