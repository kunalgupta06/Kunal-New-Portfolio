import { useEffect, useRef, useState, type RefObject, type MouseEventHandler } from 'react'
import { ArrowRight, ArrowUpRight, Cpu, FileText, Github, Image as ImageIcon, Link2, ScanSearch, ShieldCheck, X, Zap } from 'lucide-react'
import { projects, pendingProject, filters, type Filter, type Project } from './projectData'
import LossChart from './LossChart'
import './projects.css'

// Deterministic point clouds illustrate the labeling concept without using lab data.
const clusters = [
  [102,118,59,29,-.5,'#2468ee'], [188,64,65,25,.35,'#7855e7'],
  [248,128,60,30,-.4,'#00a694'], [307,73,41,18,-.65,'#e67554'],
  [168,147,32,15,.3,'#09a2d6'],
]
function Cells() {
  return <svg viewBox="0 0 400 200" aria-hidden="true">
    {clusters.map(([x,y,w,h,tilt,color],i) =>
      <g key={i} fill={String(color)} transform={'translate('+x+' '+y+') rotate('+Number(tilt)*57+')'}>
        {Array.from({length: Math.round(Number(w)*2.4)},(_,n) => {
          const t = n*2.39996, r = Math.sqrt((n+1)/(Number(w)*2.4))
          return <circle key={n} cx={Math.cos(t)*r*Number(w)+6*Math.sin(9*n)} cy={Math.sin(t)*r*Number(h)+6*Math.cos(5*n)+6*Math.cos(t*2)*r}
            r={1.3+(n%5)*.35} opacity={.64+(n%4)*.11}/>
        })}
      </g>)}
  </svg>
}

function Artwork({id, detail = false}: {id: string, detail?: boolean}) {
  if (id === 'sea-ice') return <div className="plate ice"><LossChart interactive={detail}/></div>
  return <div aria-hidden="true" className={'plate '+id}>
    {id === 'single-cell' ? <><Cells/><small>Synthetic illustration</small></> :
    <svg viewBox="0 0 400 200">
      {id === 'pitcrew' && <g>
        {[-1,1].map(sign => <g key={sign} transform={'translate(200 100) scale('+sign+' 1)'} fill="none" stroke="currentColor" strokeWidth="1.6">
          {[-3,-2,-1,0,1,2,3].map(i => <g key={i}>
            <path opacity=".55" d={'M40 '+i*10+'h'+(58-Math.abs(i)*10)+'l'+Math.abs(i)*11+' '+i*11+'h'+(56-Math.abs(i)*9)}/>
            <circle cx={154-Math.abs(i)*8} cy={i*21} r="3.6" fill="currentColor" stroke="none"/>
          </g>)}
        </g>)}
        <rect x="153" y="53" width="94" height="94" rx="24" fill="currentColor" opacity=".15"/>
        <rect x="161" y="61" width="78" height="78" rx="18" fill="currentColor"/>
        <Cpu x="178" y="78" width="44" height="44" color="var(--surface)" strokeWidth="1.4"/>
      </g>}
      {id === 'drug-discovery' && <g>
        {[-2,-1,0,1,2].map(i => <g key={i} transform={'translate('+(200+i*45)+' '+(96+Math.abs(i)*7)+') rotate('+i*10+')'}>
          <rect x="-39" y="-52" width="78" height="104" rx="9" fill="var(--surface)" stroke="currentColor" strokeWidth="1.7"/>
          <FileText x="-26" y="-30" width="52" height="52" strokeWidth="1.2" opacity=".6"/>
        </g>)}
        <circle cx="219" cy="112" r="34" fill="currentColor"/>
        <ScanSearch x="199" y="92" width="40" height="40" color="var(--surface)"/>
      </g>}
      {id === 'nobell' && <g transform="translate(200 100)">
        {[-1,1].map(i => <g key={i} transform={'translate('+i*95+' 0)'}>
          {[22,11,0,-11,-22].map(y => <g key={y}>
            <path d={'M-40 '+y+'v10a40 15 0 0 0 80 0v-10'} fill="var(--surface)" stroke="currentColor" strokeWidth="1.8"/>
            <ellipse cy={y} rx="40" ry="15" stroke="currentColor" strokeWidth="1.8" fill="var(--surface)"/>
          </g>)}
          <Zap x="-13" y="-35" width="26" height="26" fill="currentColor"/>
        </g>)}
        <path d="M-99 -51Q0 -103 99 -51 M-99 57Q0 103 99 57" fill="none" stroke="currentColor" strokeDasharray="4 5" strokeWidth="2"/>
        <ShieldCheck x="-27" y="-27" width="54" height="54" strokeWidth="1.5"/>
      </g>}
    </svg>}
  </div>
}

function Tools({project}: {project: Project}) {
  return <ul className="tech" aria-label="Technologies">{project.tools.map(t=><li key={t}>{t}</li>)}</ul>
}

function CaseStudy({project, close}: {project: Project, close: () => void}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = dialog.current!
    const title = document.title
    document.title = project.title + ' | Kunal Gupta'
    el.showModal()
    return () => { el.close(); document.title = title }
  }, [project])
  return <dialog ref={dialog} aria-labelledby="case-title" className="study"
    onCancel={e=>{e.preventDefault(); close()}}
    onClick={e=>{ if(e.target === e.currentTarget) close() }}>
    <div>
      <div className="study-bar">
        <span>{project.context}</span>
        <button className="icon" aria-label="Close case study" onClick={close}><X size={20}/></button>
      </div>
      <div className="study-body">
        <h2 id="case-title">{project.title}</h2>
        <Tools project={project}/>
        <Artwork id={project.id} detail/>
        <h3>Question</h3><p>{project.question}</p>
        <h3>What I built</h3><p>{project.method}</p>
        <h3>Result</h3><p>{project.outcome}</p>
        {project.repository && <a href={project.repository} className="text-link" target="_blank" rel="noreferrer"><Github size={17}/> View on GitHub <ArrowUpRight size={16}/></a>}
        {project.pending && <div className="pending-link"><Link2 size={16}/>{project.pending} · Coming soon</div>}
      </div>
    </div>
  </dialog>
}

// A fragment URL can open a case study directly on a static host or offline.
function selected() {
  return projects.find(project => location.hash === '#project/' + project.id)
}

type ProjectProps = {
  origin: RefObject<HTMLAnchorElement | null>
  rememberLink: MouseEventHandler<HTMLAnchorElement>
}

export default function Projects({origin, rememberLink}: ProjectProps) {
  const [filter, setFilter] = useState<Filter>('All')
  const [current, setCurrent] = useState(selected)
  const filtered = projects.filter(p => filter === 'All' || p.topics.includes(filter))
  const showPlaceholder = filter === 'All' || filter === pendingProject.topic
  useEffect(() => {
    function sync() { setCurrent(selected()) }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  useEffect(() => {
    if (!current && origin.current) {
      origin.current.focus({preventScroll:true})
      origin.current = null
    }
  }, [current, origin])
  function close() {
    if (origin.current) history.back()
    else location.hash = 'projects'
  }
  return <section id="projects" tabIndex={-1} aria-labelledby="projects-title">
    <div className="gallery-head">
      <h2 id="projects-title">Projects<span>.</span></h2>
      <span role="status">{filtered.length} case {filtered.length === 1 ? 'study' : 'studies'}</span>
    </div>
    <div className="filters" role="group" aria-label="Filter projects">
      {filters.map(f => <button key={f} aria-pressed={filter === f} onClick={()=>setFilter(f)}>{f}</button>)}
    </div>
    <div className="project-grid">
      {filtered.map(p => <div key={p.id} className="project-card">
        <Artwork id={p.id}/>
        <div className="card-copy">
          <span className="context">{p.context}</span>
          <h3>{p.title}</h3><p>{p.summary}</p>
          <Tools project={p}/>
          <div className="card-links">
            <a href={'#project/'+p.id} className="text-link read-case" aria-label={'View case study: '+p.title}
              onClick={rememberLink}>
              View case study <ArrowRight size={16}/>
            </a>
            {p.repository && <a className="repo-link" href={p.repository} aria-label={p.title+' on GitHub'} target="_blank" rel="noreferrer"><Github size={16}/>GitHub</a>}
          </div>
        </div>
      </div>)}
      {showPlaceholder && <div className="empty-project">
        <ImageIcon size={30} aria-hidden="true"/>
        <h3>{pendingProject.title}</h3><p>Case study coming soon</p>
      </div>}
    </div>
    {current && <CaseStudy project={current} close={close}/>}
  </section>
}

