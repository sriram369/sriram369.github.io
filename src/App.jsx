import {
  ArrowUpRight, DownloadSimple, EnvelopeSimple, GithubLogo, GitFork,
  LinkedinLogo, ListChecks, Moon, Sun,
} from '@phosphor-icons/react/ssr'

function Profile() {
  return (
    <header className="profile" id="home">
      <div className="portrait">
        <img src="/img/sriram.webp" width="724" height="1086" fetchPriority="high"
          alt="Sriram in his Johns Hopkins graduation gown" />
      </div>
      <h1>Sriram<br />Naidu Thota<span>.</span></h1>
      <p className="byline"><strong>AI Engineer</strong> <span>Brooklyn, NY</span></p>
      <p className="intro">
        I build dispatch and billing software for New York’s elevator crews. My open‑source work focuses on AI reliability.
      </p>
      <p className="tools">
        Python <span>·</span> TypeScript <span>·</span> SQL
      </p>
      <div id="contact">
        <a className="resume" href="/Sriram_Resume.pdf" download="Sriram_Naidu_Thota_Resume.pdf">
          <DownloadSimple weight="bold" size={18} aria-hidden="true" /> Resume
        </a>
        <nav aria-label="Contact">
          <a href="mailto:thotasriramnaidu@gmail.com"><EnvelopeSimple size={19} aria-hidden="true" />Email</a>
          <a href="https://github.com/sriram369"><GithubLogo size={19} aria-hidden="true" />GitHub</a>
          <a href="https://www.linkedin.com/in/sriramthota/"><LinkedinLogo size={19} aria-hidden="true" />LinkedIn</a>
        </nav>
      </div>
    </header>
  )
}

function Entry({ logo, icon, name, role, date, href, children }) {
  return (
    <article>
      <div className={logo ? 'logo' : 'symbol'} aria-hidden="true">
        {logo ? <img src={logo} width="28" height="28" alt="" /> : icon}
      </div>
      <div className="detail">
        <div className="heading">
          <h3>
            {href ? (
              <a href={href}>{name}<ArrowUpRight size={16} weight="bold" aria-hidden="true" /></a>
            ) : name}
            {role && <span className="role">{role}</span>}
          </h3>
          <span className="date">{date}</span>
        </div>
        <p>{children}</p>
      </div>
    </article>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#experience">Skip to experience</a>
      <button className="theme" type="button" aria-label="Dark mode" aria-pressed="false" hidden>
        <Moon size={20} aria-hidden="true" />
        <Sun size={21} aria-hidden="true" />
      </button>
      <main id="main">
        <Profile />
        <div className="record">
          <section id="experience">
            <h2>Experience</h2>
            <Entry logo="/nouveau-favicon.jpg" name="Nouveau Elevator" role="AI Engineer" date="Aug 2026 - Present">
              Our platform handles 1,000+ service jobs a day. I built AI agents that cut time spent on forms and dispatch by about 90%.
            </Entry>
            <Entry logo="/ola-favicon.png" name="Krutrim (Ola)" role="AI Engineer Intern" date="Aug - Nov 2023">
              I fine-tuned models for Indian languages and measured how training affected accuracy, formatting and response time.
            </Entry>
          </section>
          <section id="projects">
            <h2>Selected projects</h2>
            <Entry icon={<GitFork size={22} />} name="Switchyard" href="https://github.com/sriram369/switchyard" date="2026">
              I built an LLM gateway that handled about 2,400 requests per second in tests, with zero client errors during a 15-second outage.
            </Entry>
            <Entry icon={<ListChecks size={22} />} name="ClaimBench" href="https://github.com/sriram369/claimbench" date="2026">
              This benchmark checks what AI agents say they did against what changed. I tested 10 models across 357 runs for $1.05.
            </Entry>
          </section>
          <section id="education">
            <h2>Education</h2>
            <Entry logo="/jhu-favicon.png" name="Johns Hopkins University" date="2025 - 2026">
              MS in Information Systems and Artificial Intelligence
            </Entry>
            <Entry logo="/vit-favicon.jpg" name="Vellore Institute of Technology" date="2021 - 2025">
              BTech in Computer Science
            </Entry>
            <Entry logo="/nus-favicon.png" name="National University of Singapore" date="2024">
              AI research · Led Ikshana, a speech-to-gesture project
            </Entry>
          </section>
        </div>
      </main>
    </>
  )
}
