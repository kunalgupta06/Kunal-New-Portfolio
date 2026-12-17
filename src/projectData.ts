import { github } from './profile'

export const filters = ['All', 'Machine learning', 'Generative AI', 'Computational biology', 'Engineering'] as const
export type Filter = typeof filters[number]
export type Topic = Exclude<Filter, 'All'>
export type Project = {
  id: string
  title: string
  topics: Topic[]
  context: string
  summary: string
  tools: string[]
  question: string
  method: string
  outcome: string
  repository?: string
  pending?: string
}

export const seaIceRepo = github + '/antarctic-sea-ice-forecast'
export const logs = seaIceRepo + '/tree/30075d1eb91066619d51fcc6818ee1b251b6a85f/logs'

export const projects: Project[] = [
  {
    id: 'pitcrew',
    title: 'Pitcrew',
    topics: ['Generative AI', 'Engineering'],
    context: 'Dell × NVIDIA · 5th place',
    summary: 'An on-device AI agent that investigates service incidents in about 34 seconds and asks an engineer to approve the fix.',
    tools: ['Qwen3', 'vLLM', 'OpenClaw'],
    question: 'How can an on-call engineer trace an outage and review a proposed fix without sending production data to a cloud model?',
    method: 'I built the agent loop and its tools on a Dell GB10. The agent inspects the service, estimates customer impact from the code and proposes a specific change. A human must approve that change with a one-time code before the agent can apply it.',
    outcome: 'In our hackathon test, the investigation took about 34 seconds across seven tool calls. The full incident took under three minutes to resolve. Our team placed fifth at the 2026 Dell × NVIDIA AI Hackathon.',
    pending: 'Pitcrew link',
  },
  {
    id: 'single-cell',
    title: 'Single-cell RNA sequencing',
    topics: ['Computational biology', 'Machine learning'],
    context: 'Attivare Therapeutics',
    summary: 'I tested different ways of labeling immune cells to study how cell subtype affects predictions of cytokine response.',
    tools: ['PyTorch', 'CUDA', 'scRNA-seq'],
    question: 'Does a more specific cell label help a model predict the response to a cytokine?',
    method: 'I built a GPU pipeline to classify cells in batches. I compared the original labels with classifier predictions and two alternatives. One assigned a label by voting within clusters. The other scored marker genes in each cell.',
    outcome: 'A validation check caught a mismatch in gene order before it could introduce incorrect labels across the dataset. The corrected pipeline made it possible to compare labeling methods. The effect on response prediction is still a research question.',
  },
  {
    id: 'sea-ice',
    title: 'Antarctic sea ice forecasting',
    topics: ['Machine learning'],
    context: 'Computer vision',
    summary: 'I combined three neural network architectures to model Antarctic sea ice from 140,000 satellite images.',
    tools: ['Python', 'ConvLSTM', 'Transformer'],
    question: 'How can a model use both local ice patterns and changes over time to forecast Antarctic sea ice?',
    method: 'I combined a convolutional network for spatial features, a ConvLSTM for changes between frames and a transformer for longer sequences. The project used imagery from the National Snow and Ice Data Center.',
    outcome: 'Across 26 logged steps, the lowest validation loss for sea ice was 0.0742 at step 24. These values describe a training run. The accuracy of a 50-year projection would need a separate evaluation.',
    repository: seaIceRepo,
  },
  {
    id: 'drug-discovery',
    title: 'Drug discovery literature search',
    topics: ['Machine learning', 'Generative AI'],
    context: 'TechRxiv · 2026 preprint',
    summary: 'A search pipeline filtered more than 5,000 scientific documents from five sources and achieved an F1 score of 86.8%.',
    tools: ['TF-IDF', 'HDBSCAN', 'LLMs'],
    question: 'How well can AI-generated and manually designed search pipelines identify papers relevant to drug discovery?',
    method: 'I built a search system that ranks documents by cosine similarity between TF-IDF vectors and groups related papers using HDBSCAN. I also connected the data sources and added a second language model as a fallback for synthesis.',
    outcome: 'The domain filter achieved an F1 score of 86.8% on the project evaluation. That score measures how well the filter selected relevant documents. My co-authors and I described the pipeline comparison in a preprint.',
    pending: 'Preprint link',
  },
  {
    id: 'nobell',
    title: 'NoBell',
    topics: ['Engineering'],
    context: 'MIT Bitcoin Hackathon · Finalist',
    summary: 'I led a team of five building a private equity marketplace with listing analysis and Lightning Network settlement.',
    tools: ['FastAPI', 'React', 'MongoDB'],
    question: 'How could a buyer assess a listing and verify that a transfer of ownership went through?',
    method: 'I designed two FastAPI services, connected them to the React interface and built the settlement workflow. The prototype uses Merkle proofs to verify ownership and a risk inspector that evaluates 12 financial metrics.',
    outcome: 'The demo supported 100 listings and over 70 equity tokens. In the prototype, the settlement step completed in under a second. NoBell was a finalist at the 2026 MIT Bitcoin Hackathon.',
    repository: github + '/Nobell-Decentralized-Equity-Marketplace',
  },
]

// Reserved until the project description and assets are available.
export const pendingProject = { title: 'Cross-species data integration', topic: 'Computational biology' }
