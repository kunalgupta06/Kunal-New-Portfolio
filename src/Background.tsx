import { useRef, type MouseEvent } from 'react'
import Credentials from './Credentials'
import { ArrowDown, ArrowUp, ChevronDown } from 'lucide-react'
import { education, roles } from './profile'
import './background.css'
import Projects from './Projects'

function About() {
  return <section className="story" id="about" tabIndex={-1} aria-labelledby="about-title">
    <h2 id="about-title">About me<span>.</span></h2>
    <p className="lead">Can we predict an immune cell’s response to a signal more accurately if we know its subtype?</p>
    <p>That’s what I’m testing at Attivare Therapeutics. I use single-cell data to study how immune cells respond to cytokines, the proteins cells use to communicate.</p>
    <p>I studied data science and information technology in parallel. During my internship at Bajaj Allianz, I put both to work building a policy search dashboard and a recommendation model. Now I’m applying those skills to biology while earning my master’s in applied AI at Northeastern University.</p>
    <a className="text-link" href="#experience">See my experience <ArrowDown size={16}/></a>
  </section>
}

function Education() {
  return <section id="education" tabIndex={-1} aria-labelledby="education-title">
    <h2 id="education-title">Education<span>.</span></h2>
    <ul className="degrees" role="list">
      {education.map(({school, degree, period, note}) =>
        <li key={school}>
          <h3>{school}</h3>
          <p>{degree}</p>
          <div className="study-meta">
            <span>{period}</span>
            {note && <span>{note}</span>}
          </div>
        </li>
      )}
    </ul>
  </section>
}

function Experience() {
  return <section id="experience" tabIndex={-1} aria-labelledby="experience-title">
    <h2 id="experience-title">Experience<span>.</span></h2>
    <ol className="timeline" role="list">
      {roles.map(job => <li key={job.employer}>
        <div className="period">
          <time dateTime={job.start}>{job.from}</time>
          {' – '}
          {job.end ? <time dateTime={job.end}>{job.to}</time> : 'Present'}
        </div>
        <div className="job">
          <h3>{job.title}</h3>
          <p className="employer">{job.employer}</p>
          <p className="outcome">{job.summary}</p>
          <details>
            <summary className="text-link">
              <span>Technical details<span className="sr-only"> at {job.employer}</span></span>
              <ChevronDown size={16} aria-hidden="true"/>
            </summary>
            <ul>
              {job.details.map(text => <li key={text}>{text}</li>)}
            </ul>
          </details>
        </div>
      </li>)}
    </ol>
  </section>
}

export default function Background() {
  // Restore focus to the exact link that opened a study, even outside the gallery.
  const origin = useRef<HTMLAnchorElement | null>(null)
  function rememberLink(e: MouseEvent<HTMLAnchorElement>) {
    if (!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) origin.current = e.currentTarget
  }
  return <div className="background">
    <div className="profile-pair">
      <About/>
      <Education/>
    </div>
    <Experience/>
    <Projects origin={origin} rememberLink={rememberLink}/>
    <Credentials rememberLink={rememberLink}/>
    <div className="return"><a className="text-link" href="#intro">Back to top <ArrowUp size={16}/></a></div>
  </div>
}
