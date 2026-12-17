export const github = 'https://github.com/kunalgupta06'
export const linkedIn = 'https://www.linkedin.com/in/kunal-gupta-004427224/'
export const email = 'mailto:gupta.kunal@northeastern.edu'
export const resume = './Kunal-Gupta-Resume.pdf'

// Brief navigation previews while the long-form sections are in review.
export type Item = { title: string, detail: string, link?: string }
export const sections = {
  Contact: [
    { title: 'gupta.kunal@northeastern.edu', detail: 'I’m open to full-time AI/ML and data science roles starting in June 2027.', link: email },
    { title: 'LinkedIn', detail: 'Connect with me on LinkedIn.', link: linkedIn },
    { title: 'GitHub', detail: 'Explore my public repositories.', link: github }
  ],
} satisfies Record<string, Item[]>

export type Section = keyof typeof sections

export const education = [
  {
    school: 'Northeastern University',
    degree: 'MS in Applied Artificial Intelligence',
    period: 'Sep 2025 – May 2027 (expected)',
    note: '4.0 GPA',
  },
  {
    school: 'Indian Institute of Technology Madras',
    degree: 'BS in Data Science and Applications',
    period: 'Sep 2021 – Sep 2025',
    note: 'Online',
  },
  {
    school: 'Guru Gobind Singh Indraprastha University',
    degree: 'BTech in Information Technology, major in Data Science',
    period: 'Sep 2021 – May 2025',
  }
]

// Keep public summaries independent of any internal datasets or classifier names.
export const roles = [
  {
    title: 'AI/ML Engineer',
    employer: 'Attivare Therapeutics',
    start: '2026-06', from: 'Jun 2026',
    summary: 'I built a pipeline that classifies immune cells from single-cell RNA sequencing data. It lets researchers compare how different ways of labeling cells affect predictions of cytokine response.',
    details: [
      'I used PyTorch to process gene expression data in batches on a GPU.',
      'I added a validation check that caught a gene ordering error before it could affect the full analysis.',
      'I compared labels assigned to groups of similar cells with labels based on marker genes in individual cells.',
    ],
  },
  {
    title: 'AI/ML Software Engineering Intern',
    employer: 'Bajaj Allianz Life Insurance',
    start: '2024-07', from: 'Jul 2024', end: '2024-09', to: 'Sep 2024',
    summary: 'I combined five data sources into one dashboard, cutting the time it took operations teams to look up a policy by about 40%.',
    details: [
      'I built the dashboard with Java, AngularJS and PL/SQL, and developed a model to recommend policies based on customer needs.',
      'I optimized SQL queries and server settings to support 2,500 concurrent requests and more than 700 daily users.',
    ],
  },
]
