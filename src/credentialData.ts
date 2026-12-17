import {
  Award, Blocks, BrainCircuit, ChartNoAxesCombined, CodeXml, Database,
  Dna, GraduationCap, Layers, LibraryBig, Medal, Search, Server,
  Sparkles, Trophy, Workflow,
} from 'lucide-react'

export const publication = {
  title: 'Research Intelligence Pipeline for Drug Discovery',
  venue: 'TechRxiv',
  year: 2026,
  project: 'drug-discovery',
  // Replace null with the confirmed preprint URL when available.
  url: null as string | null,
  summary: 'My co-authors and I compared AI-generated and manually designed pipelines for finding papers relevant to drug discovery. I built the tools that rank and group papers from five sources.',
}

export const methods = [
  {
    label: 'Collect', icon: LibraryBig,
    title: '5,000+ documents',
    text: 'The pipeline retrieved scientific documents from five sources. I added automatic retries to handle temporary interruptions during collection.',
  },
  {
    label: 'Rank', icon: Search,
    title: 'Search and clustering',
    text: 'I represented documents with TF-IDF, ranked matches by cosine similarity and used HDBSCAN to group related papers.',
  },
  {
    label: 'Evaluate', icon: ChartNoAxesCombined,
    title: '86.8% F1 score',
    text: 'We evaluated how well the filter identified relevant papers. The F1 score combines precision and recall in a single measure.',
  },
]

// Groups describe the areas of experience, without assigning proficiency scores.
export const skillGroups = [
  { name: 'Languages', icon: CodeXml, items: ['Python', 'SQL', 'PL/SQL', 'R', 'Java', 'JavaScript', 'C++'] },
  { name: 'Machine learning', icon: BrainCircuit, items: ['PyTorch', 'scikit-learn', 'CNNs', 'Transformers', 'computer vision', 'reinforcement learning'] },
  { name: 'Generative AI', icon: Sparkles, items: ['Natural language processing', 'Hugging Face', 'RAG', 'AI agents', 'vLLM', 'Ollama'] },
  { name: 'Computational biology', icon: Dna, items: ['Single-cell RNA-seq', 'cell annotation', 'gene expression analysis', 'cytokine response'] },
  { name: 'Data science', icon: Workflow, items: ['pandas', 'NumPy', 'Matplotlib', 'HDBSCAN', 'feature engineering', 'model evaluation'] },
  { name: 'Infrastructure & MLOps', icon: Server, items: ['Git', 'Docker', 'Linux', 'AWS', 'CI/CD', 'pytest'] },
  { name: 'Full-stack development', icon: Layers, items: ['React', 'Vite', 'AngularJS', 'Node.js', 'FastAPI', 'Flask'] },
  { name: 'Databases', icon: Database, items: ['MongoDB', 'Redis'] },
  { name: 'Blockchain', icon: Blocks, items: ['Lightning Network', 'Taproot Assets', 'Solidity', 'Ethereum', 'Web3'] },
]

export const achievements = [
  { icon: Trophy, title: 'Dell × NVIDIA AI Hackathon', detail: '5th place · 2026', project: 'pitcrew', label: 'Pitcrew' },
  { icon: Medal, title: 'MIT Bitcoin Hackathon', detail: 'Finalist · 2026', project: 'nobell', label: 'NoBell' },
  { icon: GraduationCap, title: 'Northeastern University', detail: '4.0 GPA · MS in Applied Artificial Intelligence' },
  { icon: Award, title: 'MIT 6.S191', detail: 'Introduction to Deep Learning · Certificate' },
]

