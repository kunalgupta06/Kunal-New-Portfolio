import { useState, type MouseEventHandler } from 'react'
import { ArrowRight, ArrowUpRight, FileText, Link2 } from 'lucide-react'
import { achievements, methods, publication, skillGroups } from './credentialData'
import './credentials.css'

type Props = { rememberLink: MouseEventHandler<HTMLAnchorElement> }

function Research({ rememberLink }: Props) {
  // Lead with the measured result. Each button reveals the corresponding method.
  const [index, setIndex] = useState(methods.length - 1)
  return <section className="credential-section" id="research" tabIndex={-1} aria-labelledby="research-title">
    <h2 id="research-title">Research<span>.</span></h2>
    <div className="research-layout">
      <div className="publication">
        <div className="publication-meta">
          <FileText size={16} aria-hidden="true"/> {publication.venue} · Preprint · {publication.year}
        </div>
        <h3>{publication.title}</h3>
        <p>{publication.summary}</p>
        <div className="paper-actions">
          <a href={'#project/' + publication.project} className="text-link" onClick={rememberLink}>
            View case study <ArrowRight size={16}/>
          </a>
          {publication.url
            ? <a className="text-link" href={publication.url} target="_blank" rel="noreferrer">Read preprint <ArrowUpRight size={16}/></a>
            : <span className="paper-placeholder"><Link2 size={15} aria-hidden="true"/>Preprint link · Coming soon</span>}
        </div>
      </div>
      <div className="method-figure">
        <div className="method-options" role="group" aria-label="Research pipeline steps">
          {methods.map(({label, icon: Icon}, i) =>
            <button key={label} type="button" aria-pressed={index === i} aria-controls="method-detail"
              onClick={() => setIndex(i)}>
              <span><Icon size={21} aria-hidden="true"/></span>{label}
            </button>
          )}
        </div>
        <div id="method-detail" aria-live="polite" aria-atomic="true">
          {methods.map((step,i) => <div key={step.label} aria-hidden={i !== index}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>)}
        </div>
      </div>
    </div>
  </section>
}

function Skills() {
  return <section className="credential-section" id="skills" tabIndex={-1} aria-labelledby="skills-title">
    <h2 id="skills-title">Technical skills<span>.</span></h2>
    <ul className="skill-groups" role="list">
      {skillGroups.map(({name, icon: Icon, items}) => <li key={name}>
        <h3><Icon size={21} aria-hidden="true"/>{name}</h3>
        <p>{items.join(', ')}</p>
      </li>)}
    </ul>
  </section>
}

function Achievements({rememberLink}: Props) {
  return <section className="credential-section" id="achievements" tabIndex={-1} aria-labelledby="achievements-title">
    <h2 id="achievements-title">Achievements<span>.</span></h2>
    <ul className="awards" role="list">
      {achievements.map(({icon: Icon, title, detail, project, label}) => <li key={title}>
        <Icon size={23} aria-hidden="true"/>
        <h3>{title}</h3>
        <p>{detail}</p>
        {project && <a href={'#project/' + project} onClick={rememberLink} className="text-link">
          {label}<span className="sr-only"> case study</span> <ArrowRight size={16}/>
        </a>}
      </li>)}
    </ul>
  </section>
}

export default function Credentials(props: Props) {
  return <>
    <Research {...props}/>
    <Skills/>
    <Achievements {...props}/>
  </>
}
