import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { logs } from './projectData'

// TensorBoard Loss/Ice values from the public train and val runs linked below.
// Zero-based steps, rounded to six decimals. Both series share the same y-axis.
const train = [0.113350,0.091096,0.088935,0.087775,0.086656,0.085899,0.085256,0.084815,0.084460,0.083805,0.083457,0.083150,0.082949,0.083107,0.082791,0.082517,0.082382,0.081098,0.080981,0.080892,0.080645,0.080547,0.080363,0.079566,0.079353,0.078956]
const validation = [0.086031,0.079999,0.082858,0.082457,0.081189,0.079626,0.077982,0.077978,0.077663,0.079025,0.078945,0.077366,0.077484,0.076889,0.076195,0.077312,0.077545,0.075037,0.074872,0.075239,0.077097,0.076117,0.075432,0.075601,0.074192,0.076139]
const best = validation.indexOf(Math.min(...validation))
const x = (i: number) => 53 + i * 12.8
const y = (value: number) => 160 - (value - .07) * 2600
const curves = [train, validation].map(values => values.map((v,i) => x(i) + ',' + y(v)).join(' '))

export default function LossChart({interactive = false}: {interactive?: boolean}) {
  const [step, setStep] = useState(best)
  return <>
    <svg viewBox="0 0 400 200" className="plot" role="img" aria-label="Sea ice loss over 26 steps. The validation minimum was 0.0742 at step 24."
      onPointerMove={e => {
        if (!interactive || e.pointerType === 'touch') return
        const rect = e.currentTarget.getBoundingClientRect()
        const pos = 400 * (e.clientX - rect.left) / rect.width
        setStep(Math.max(0, Math.min(25, Math.round((pos - 53) / 12.8))))
      }}>
      <g fontFamily="Geist Mono Variable, monospace" fontSize="11" fill="currentColor">
        <text x="21" y="20">Ice loss</text>
        <text x="222" y="20">Train</text>
        <text x="311" y="20">Validation</text>
        {[.07,.08,.09,.10,.11].map(v => <g key={v}>
          <text x="42" y={y(v)+4} textAnchor="end">{v.toFixed(2)}</text>
          <path d={'M53 '+y(v)+'h320'} stroke="currentColor" opacity=".16"/>
        </g>)}
        {[0,5,10,15,20,25].map(i => <text key={i} x={x(i)} y="181" textAnchor="middle">{i}</text>)}
        <text x="206" y="196" textAnchor="middle">Step</text>
      </g>
      {curves.map((points,i) => <g key={i} stroke={i ? 'var(--validation)' : 'var(--train)'} fill="none" strokeWidth="2.6" strokeLinejoin="round">
        <path d={i ? 'M282 16h23' : 'M193 16h23'} strokeDasharray={i ? '5 3' : undefined}/>
        <polyline points={points} strokeDasharray={i ? '5 3' : undefined}/>
        <circle cx={x(step)} cy={y((i ? validation : train)[step])} r="3.5" fill="var(--surface)"/>
      </g>)}
      <path d={'M'+x(step)+' 35v125'} stroke="currentColor" opacity=".4" strokeDasharray="3 4"/>
    </svg>
    {interactive && <div className="chart-controls">
      <label htmlFor="step">Step {step}</label>
      <input id="step" type="range" value={step} min="0" max="25"
        aria-valuetext={'Step '+step+', training '+train[step].toFixed(4)+', validation '+validation[step].toFixed(4)}
        onChange={e => setStep(Number(e.target.value))}/>
      <output htmlFor="step">Train {train[step].toFixed(4)} · Validation {validation[step].toFixed(4)}</output>
      <a href={logs} target="_blank" rel="noreferrer">Training logs <ExternalLink size={14}/></a>
    </div>}
  </>
}

