import {
  CREDENTIALS,
  INTERNSHIPS,
  PROFILE,
  SKILL_GROUPS,
  SPECIMEN_PROJECTS,
} from './portfolioData';

export type OrganelleKind =
  | 'nucleoid'
  | 'helix'
  | 'plasmid'
  | 'ribosome'
  | 'flagellum'
  | 'receptor'
  | 'granule'
  | 'capsule';

export interface BacterialHotspot {
  id: string;
  organelleName: string;
  biologicalRole: string;
  categoryLabel: string;
  kind: OrganelleKind;
  color: string;
  /** 3D position on or inside the bacterium */
  position: [number, number, number];
  /** Ideal camera offset relative to the hotspot when zoomed in */
  cameraOffset: [number, number, number];
  /** Short title shown in HUD */
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  metrics?: Array<{ label: string; value: string }>;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  isContact?: boolean;
  isInternships?: boolean;
  isSkills?: boolean;
}

const byId = (id: string) => SPECIMEN_PROJECTS.find((p) => p.id === id)!;

const helixForge = byId('helixforge-studio');
const reportLens = byId('reportlens-studio');
const bioCheck = byId('biocheck-toolkit');
const bioDataTrust = byId('biodatatrust');
const batchAdme = byId('batch-adme');
const soilMeta = byId('soil-metagenomics');
const shigellaNgs = byId('ngs-shigella');
const gse10072 = byId('gse10072-capstone');
const phixBlast = byId('phix174-blastp');
const variantCaller = byId('variant-calling-annotator');
const scrnaSeq = byId('scrna-seq-explorer');
const autoPhylo = byId('auto-phylo-builder');
const offlineAi = byId('portable-offline-ai');

export const BACTERIA_HOTSPOTS: BacterialHotspot[] = [
  {
    id: 'nucleoid-identity',
    organelleName: 'Chromosomal Nucleoid Core',
    biologicalRole: 'Central Genomic Identity & Education',
    categoryLabel: 'Identity · B.Tech Bioinformatics',
    kind: 'nucleoid',
    color: '#ea580c',
    position: [0.0, 0.0, 0.0],
    cameraOffset: [0.4, 0.65, 4.4],
    title: `${PROFILE.name} — ${PROFILE.role}`,
    subtitle: `${PROFILE.degree} · ${PROFILE.university}`,
    summary:
      'Third-year B.Tech Bioinformatics engineer at SASTRA Deemed University, Thanjavur, building interactive 3D bioinformatics platforms, reproducible NGS/metagenomics pipelines, and drug-discovery tools.',
    highlights: [
      `Education: ${PROFILE.degree} at ${PROFILE.university}.`,
      `Leadership: ${PROFILE.leadership}.`,
      `Languages: ${PROFILE.languages.join(' & ')}.`,
      '4 deployed BioTech web apps (HelixForge Studio, ReportLens, BioDataTrust, Batch ADME) + 2 offline internships at InSilicoMics Research.',
    ],
    metrics: [
      { label: 'Deployed Web Apps', value: '4 Live' },
      { label: 'Internships', value: '2× Offline' },
      { label: 'Graduation', value: '2028' },
    ],
    tags: ['SASTRA University', 'B.Tech Bioinformatics', 'Thanjavur', 'BioTech Dev'],
    githubUrl: PROFILE.github,
  },
  {
    id: 'dna-helixforge',
    organelleName: 'DNA Major Groove — HelixForge',
    biologicalRole: 'Flagship Interactive Bioinformatics Workbench',
    categoryLabel: 'Live Web App · Flagship',
    kind: 'helix',
    color: '#f97316',
    position: [-1.85, 0.72, 0.88],
    cameraOffset: [-0.8, 0.85, 3.6],
    title: helixForge.title,
    subtitle: helixForge.organismOrDataset,
    summary: helixForge.summary,
    highlights: helixForge.highlights,
    metrics: helixForge.metrics,
    tags: helixForge.stack,
    liveUrl: helixForge.liveUrl,
  },
  {
    id: 'plasmid-reportlens',
    organelleName: 'Circular Plasmid γ — ReportLens',
    biologicalRole: 'Zero-Upload Clinical & Paper Lab Clarity Studio',
    categoryLabel: 'Live Web App · OCR & Privacy',
    kind: 'plasmid',
    color: reportLens.accentColor,
    position: [-0.85, 0.95, 1.55],
    cameraOffset: [-0.4, 0.85, 3.6],
    title: reportLens.title,
    subtitle: reportLens.organismOrDataset,
    summary: reportLens.summary,
    highlights: reportLens.highlights,
    metrics: reportLens.metrics,
    tags: reportLens.stack,
    liveUrl: reportLens.liveUrl,
  },
  {
    id: 'granule-biocheck',
    organelleName: 'Quality Gate — BioCheck RC1',
    biologicalRole: 'Offline RNA-seq Count Matrix & Metadata QC Toolkit',
    categoryLabel: 'Pipeline · RNA-seq QC',
    kind: 'granule',
    color: bioCheck.accentColor,
    position: [1.95, 0.15, 1.35],
    cameraOffset: [1.05, 0.3, 3.5],
    title: bioCheck.title,
    subtitle: bioCheck.organismOrDataset,
    summary: bioCheck.summary,
    highlights: bioCheck.highlights,
    metrics: bioCheck.metrics,
    tags: bioCheck.stack,
    githubUrl: bioCheck.githubUrl,
  },
  {
    id: 'plasmid-biodatatrust',
    organelleName: 'Circular Plasmid α',
    biologicalRole: 'Extrachromosomal Bioactivity Quality Engine',
    categoryLabel: 'Live Web App · ChEMBL',
    kind: 'plasmid',
    color: '#0d9488',
    position: [1.55, 1.15, 1.15],
    cameraOffset: [0.85, 1.0, 3.5],
    title: bioDataTrust.title,
    subtitle: bioDataTrust.organismOrDataset,
    summary: bioDataTrust.summary,
    highlights: bioDataTrust.highlights,
    metrics: bioDataTrust.metrics,
    tags: bioDataTrust.stack,
    liveUrl: bioDataTrust.liveUrl,
    githubUrl: bioDataTrust.githubUrl,
  },
  {
    id: 'plasmid-batchadme',
    organelleName: 'Circular Plasmid β',
    biologicalRole: 'Pharmacokinetic & ADME Screening Ring',
    categoryLabel: 'Live Web App · RDKit',
    kind: 'plasmid',
    color: '#d97706',
    position: [2.05, -0.95, -0.95],
    cameraOffset: [1.25, -0.65, -3.5],
    title: batchAdme.title,
    subtitle: batchAdme.organismOrDataset,
    summary: batchAdme.summary,
    highlights: batchAdme.highlights,
    metrics: batchAdme.metrics,
    tags: batchAdme.stack,
    liveUrl: batchAdme.liveUrl,
    githubUrl: batchAdme.githubUrl,
  },
  {
    id: 'capsule-metagenomics',
    organelleName: 'Minor Groove — Soil Metagenome',
    biologicalRole: 'Environmental Metagenomic Assembly & Annotation',
    categoryLabel: 'AIxLife 2026 Poster',
    kind: 'capsule',
    color: '#059669',
    position: [-0.35, 1.68, -0.45],
    cameraOffset: [-0.15, 1.95, 3.5],
    title: soilMeta.title,
    subtitle: `${soilMeta.organismOrDataset} · Guide: Vishnu Raj S`,
    summary: soilMeta.summary,
    highlights: soilMeta.highlights,
    metrics: soilMeta.metrics,
    tags: soilMeta.stack,
  },
  {
    id: 'flagellum-shigella',
    organelleName: '5′ Telomere — Shigella NGS',
    biologicalRole: 'Automated Bacterial Reference & Variant Pipeline',
    categoryLabel: 'Nextflow · Pathogen NGS',
    kind: 'flagellum',
    color: '#e11d48',
    position: [-3.65, 0.55, -0.65],
    cameraOffset: [-2.1, 0.85, 3.9],
    title: shigellaNgs.title,
    subtitle: shigellaNgs.organismOrDataset,
    summary: shigellaNgs.summary,
    highlights: shigellaNgs.highlights,
    metrics: shigellaNgs.metrics,
    tags: shigellaNgs.stack,
    githubUrl: shigellaNgs.githubUrl,
  },
  {
    id: 'dna-genomics-gse',
    organelleName: 'DNA Transcription Hub — Locus B',
    biologicalRole: 'Transcriptomics, Phage ORFs & BLASTP Annotation',
    categoryLabel: 'Statistical Genomics & CLI',
    kind: 'helix',
    color: '#c2410c',
    position: [0.95, -0.52, -1.25],
    cameraOffset: [0.6, -0.45, -3.7],
    title: `${gse10072.title} + ${phixBlast.shortName}`,
    subtitle: `${gse10072.organismOrDataset} · ${phixBlast.organismOrDataset}`,
    summary:
      'Pure-Python computational genomics studies covering 22,283 lung adenocarcinoma microarray probes (GSE10072), 4-stage phiX174 genome ORF analysis, and EMBL-EBI BLASTP protein annotation.',
    highlights: [
      ...gse10072.highlights.slice(0, 2),
      ...phixBlast.highlights,
    ],
    metrics: [
      { label: 'GSE10072 Probes', value: '22,283' },
      { label: 'Paired Persistence', value: '100%' },
      { label: 'BLASTP Hits', value: '100' },
    ],
    tags: ['Python 3.10+', 'Welch t-test', 'BH FDR', 'BLASTP', 'phiX174', 'unittest'],
  },
  {
    id: 'dna-variant-caller',
    organelleName: 'Variant Caller — HBB Locus',
    biologicalRole: 'Genomic Variant Calling & Clinical Impact Pipeline',
    categoryLabel: 'Pipeline #1 · VCF & HGVS',
    kind: 'helix',
    color: variantCaller.accentColor,
    position: [-2.85, 1.05, 0.45],
    cameraOffset: [-1.4, 1.0, 3.6],
    title: variantCaller.title,
    subtitle: variantCaller.organismOrDataset,
    summary: variantCaller.summary,
    highlights: variantCaller.highlights,
    metrics: variantCaller.metrics,
    tags: variantCaller.stack,
    githubUrl: variantCaller.githubUrl,
  },
  {
    id: 'dna-scrna-seq',
    organelleName: 'scRNA-seq — PBMC Explorer',
    biologicalRole: 'Single-Cell RNA-Seq QC, PCA & Marker Ranking',
    categoryLabel: 'Pipeline #2 · Single-Cell',
    kind: 'plasmid',
    color: scrnaSeq.accentColor,
    position: [2.75, 0.85, -0.65],
    cameraOffset: [1.3, 0.8, -3.5],
    title: scrnaSeq.title,
    subtitle: scrnaSeq.organismOrDataset,
    summary: scrnaSeq.summary,
    highlights: scrnaSeq.highlights,
    metrics: scrnaSeq.metrics,
    tags: scrnaSeq.stack,
    githubUrl: scrnaSeq.githubUrl,
  },
  {
    id: 'dna-auto-phylo',
    organelleName: 'Auto-Phylo — Tree Builder',
    biologicalRole: 'Automated Distance Matrix & Bootstrap Phylogeny',
    categoryLabel: 'Pipeline #3 · Phylogenetics',
    kind: 'granule',
    color: autoPhylo.accentColor,
    position: [0.35, -1.35, 0.95],
    cameraOffset: [0.2, -1.0, 3.6],
    title: autoPhylo.title,
    subtitle: autoPhylo.organismOrDataset,
    summary: autoPhylo.summary,
    highlights: autoPhylo.highlights,
    metrics: autoPhylo.metrics,
    tags: autoPhylo.stack,
    githubUrl: autoPhylo.githubUrl,
  },
  {
    id: 'ribosome-internships',
    organelleName: 'Ribosome Complex — Internships',
    biologicalRole: 'Industry Internships & Molecular Docking',
    categoryLabel: '2× InSilicoMics + Forage',
    kind: 'ribosome',
    color: '#b45309',
    position: [-1.15, -1.25, 1.15],
    cameraOffset: [-0.7, -1.0, 3.5],
    title: 'InSilicoMics Research Internships & Certifications',
    subtitle: 'NGS & Genomics (Ooty) · Drug Design & Molecular Docking (Coimbatore)',
    summary:
      'Completed two offline, project-based bioinformatics internships at InSilicoMics Research Pvt. Ltd., alongside industry job simulations with Pfizer, Tata, and Deloitte.',
    highlights: [
      `${INTERNSHIPS[0].role} (${INTERNSHIPS[0].period}, ${INTERNSHIPS[0].location}): ${INTERNSHIPS[0].details[1]}`,
      `${INTERNSHIPS[1].role} (${INTERNSHIPS[1].period}, ${INTERNSHIPS[1].location}): ${INTERNSHIPS[1].details[1]}`,
      ...CREDENTIALS.slice(1).map((c) => `${c.title} — ${c.org} (${c.date})`),
    ],
    metrics: [
      { label: 'Offline Internships', value: '2×' },
      { label: 'Docking Engine', value: 'AutoDock Vina' },
      { label: 'Job Simulations', value: '3 Completed' },
    ],
    tags: ['InSilicoMics', 'AutoDock Vina', 'NGS', 'Molecular Docking', 'Pfizer / Tata / Deloitte'],
    isInternships: true,
  },
  {
    id: 'granule-ai-skills',
    organelleName: 'Polymerase Node — AI & Stack',
    biologicalRole: 'Offline Vulkan/Metal AI & Full Technical Matrix',
    categoryLabel: 'Local AI + Full Tech Stack',
    kind: 'granule',
    color: '#7c3aed',
    position: [-2.45, -0.78, -0.95],
    cameraOffset: [-1.4, -0.8, -3.6],
    title: `${offlineAi.title} & Engineering Stack`,
    subtitle: 'llama.cpp Vulkan/Metal · NGS, Drug Discovery & Full-Stack Web',
    summary: offlineAi.summary,
    highlights: [
      ...offlineAi.highlights,
      ...SKILL_GROUPS.map((g) => `${g.title}: ${g.items.slice(0, 6).join(', ')}`),
    ],
    metrics: offlineAi.metrics,
    tags: [
      'Python',
      'React / TypeScript',
      'FastAPI / Flask',
      'Three.js',
      'RDKit',
      'Nextflow',
      'llama.cpp',
    ],
    isSkills: true,
  },
  {
    id: 'receptor-contact',
    organelleName: '3′ Promoter — Contact & Links',
    biologicalRole: 'External Signal Dock & Direct Contact',
    categoryLabel: 'Connect & Hire',
    kind: 'receptor',
    color: '#15803d',
    position: [3.55, -0.15, 0.35],
    cameraOffset: [2.1, 0.55, 3.8],
    title: 'Connect with Jaghannathan M',
    subtitle: `${PROFILE.location} · Open for BioTech & Software Opportunities`,
    summary:
      'Ready to collaborate on bioinformatics engineering, computational biology pipelines, drug-discovery web tools, and full-stack scientific platforms.',
    highlights: [
      `Email: ${PROFILE.email}`,
      `Phone: ${PROFILE.phone}`,
      'LinkedIn & GitHub direct links available below.',
    ],
    tags: ['Email', 'Phone', 'LinkedIn', 'GitHub', 'Thanjavur, India'],
    githubUrl: PROFILE.github,
    isContact: true,
  },
];
