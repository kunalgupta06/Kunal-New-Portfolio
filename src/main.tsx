import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Check, Download, Github, GraduationCap, Linkedin, Mail, Menu, Monitor, Moon, Sun, Trophy, X } from 'lucide-react'
import { email, github, linkedIn, resume, sections, type Item, type Section } from './profile'
import Network from './Network'
import Background from './Background'
import './style.css'

const themes = { system: Monitor, light: Sun, dark: Moon }
type Theme = keyof typeof themes

function ThemePicker() {
  const [mode, setMode] = useState<Theme>((document.documentElement.dataset.theme as Theme) || 'system')
  const [open, setOpen] = useState(false)
  const picker = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const Icon = themes[mode]
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (!picker.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [])
  function choose(next: Theme) {
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('kg-theme', next) } catch { /* Optional in private windows. */ }
    setMode(next)
    setOpen(false)
    toggle.current?.focus()
  }
  return <div className="relative" ref={picker}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
    onKeyDown={e => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus() } }}>
    <button className="icon" aria-label={'Color theme: ' + mode} aria-expanded={open}
      title="Color theme" ref={toggle} onClick={() => setOpen(!open)}><Icon size={19}/></button>
    {open && <div className="popover" role="group" aria-label="Color theme">
      {(Object.keys(themes) as Theme[]).map(key => {
        const Glyph = themes[key]
        return <button key={key} onClick={() => choose(key)} aria-pressed={mode === key}>
          <Glyph size={16}/>{key}{mode === key && <Check size={15} className="ml-auto"/>}
        </button>
      })}
    </div>}
  </div>
}

function Preview({section, close}: {section: Section, close: () => void}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} aria-labelledby="section-title" onCancel={close}
    onClick={e => { if (e.target === e.currentTarget) close() }}>
    <div className="sheet">
      <div className="flex items-center justify-between">
        <h2 id="section-title">{section}</h2>
        <button className="icon" onClick={close} aria-label="Close"><X size={21}/></button>
      </div>
      {sections[section].map(({title, detail, link}: Item) => <article key={title}>
        <h3>{link ? <a href={link} target="_blank" rel="noreferrer">{title} <ArrowUpRight size={17}/></a> : title}</h3>
        <p>{detail}</p>
      </article>)}
    </div>
  </dialog>
}

function App() {
  const [section, setSection] = useState<Section | null>(null)
  const [mobile, setMobile] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  function show(item: Section) {
    if (mobile) menuButton.current?.focus()
    setMobile(false)
    setSection(item)
  }
  return <>
    <a className="skip" href="#intro">Skip to introduction</a>
    <header onKeyDown={e => { if (e.key === 'Escape' && mobile) { setMobile(false); menuButton.current?.focus() } }}>
      <div className="frame bar flex items-center justify-between">
        <a href="#intro" aria-label="Kunal Gupta home" className="logo" onClick={() => setMobile(false)}>KG<span>.</span></a>
        <nav aria-label="Main" id="navigation" className={mobile ? 'expanded' : ''}>
          <a href="#about" onClick={() => setMobile(false)}>About</a>
          <a href="#education" onClick={() => setMobile(false)}>Education</a>
          <a href="#experience" onClick={() => setMobile(false)}>Experience</a>
          <a href="#projects" onClick={() => setMobile(false)}>Projects</a>
          <a href="#research" onClick={() => setMobile(false)}>Research</a>
          <a href="#skills" onClick={() => setMobile(false)}>Skills</a>
          <a href="#achievements" onClick={() => setMobile(false)}>Achievements</a>
          {(Object.keys(sections) as Section[]).map(s => <button key={s} onClick={() => show(s)}>{s}</button>)}
        </nav>
        <div className="tools flex items-center">
          <ThemePicker/>
          <a className="resume" href={resume} download="Kunal-Gupta-Resume.pdf">Résumé <Download size={15}/></a>
          <button className="icon hamburger" ref={menuButton} aria-label="Navigation" aria-controls="navigation"
            aria-expanded={mobile} onClick={() => setMobile(!mobile)}>{mobile ? <X/> : <Menu/>}</button>
        </div>
      </div>
    </header>
    <main className="frame" id="intro" tabIndex={-1} onClick={() => setMobile(false)}>
      <section className="hero" aria-labelledby="name">
        <div className="intro">
          <p className="status flex items-center"><span/>Open to full-time roles · June 2027</p>
          <h1 id="name">Kunal Gupta<span>.</span></h1>
          <p className="role">AI/ML Engineer &amp; Data Scientist</p>
          <p className="bio">I build machine learning systems to study immune cells, forecast Antarctic sea ice, and help engineers resolve production incidents.</p>
          <div className="actions flex items-center">
            <button className="primary" onClick={() => { location.hash = "projects"; document.getElementById("projects")?.scrollIntoView() }}>View projects <ArrowRight size={18}/></button>
            <button className="secondary" onClick={() => show('Contact')}><Mail size={17}/> Get in touch</button>
          </div>
          <div className="social flex items-center">
            <a href={github} target="_blank" rel="noreferrer"><Github size={18}/>GitHub</a>
            <a href={linkedIn} target="_blank" rel="noreferrer"><Linkedin size={18}/>LinkedIn</a>
            <a href={email}><Mail size={18}/>Email</a>
          </div>
        </div>
        <Network/>
      </section>
      <aside aria-label="Career highlights" className="highlights">
        <a href="#experience">
          <BriefcaseBusiness size={25}/><span><strong>AI/ML Engineer</strong>Attivare Therapeutics</span>
        </a>
        <a href="#education">
          <GraduationCap size={25}/><span><strong>MS in Applied AI</strong>Northeastern University</span>
        </a>
        <button onClick={() => { location.hash = "projects"; document.getElementById("projects")?.scrollIntoView() }}>
          <Trophy size={25}/><span><strong>Hackathon Finalist</strong>Dell × NVIDIA and MIT Bitcoin</span>
        </button>
      </aside>
      <Background/>
    </main>
    {section && <Preview section={section} close={() => setSection(null)}/>}
  </>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>)
