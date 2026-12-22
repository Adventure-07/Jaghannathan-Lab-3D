export type ProjectCategory = 'web' | 'genomics' | 'ai';

export interface SpecimenProject {
  id: string;
  rungIndex: number;
  title: string;
  shortName: string;
  category: ProjectCategory;
  badge: string;
  organismOrDataset: string;
  accentColor: string;
  summary: string;
  biologicalDataInside: string;
  metrics: Array<{ label: string; value: string }>;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const PROFILE = {
  name: 'Jaghannathan M',
  role: 'Bioinformatics Engineer',
  tagline:
    'Building interactive 3D bioinformatics platforms, reproducible genomics pipelines, and computational drug-discovery workflows.',
  subTagline:
    'Third-year B.Tech Bioinformatics engineer at SASTRA Deemed University combining full-stack web engineering (React, FastAPI, Three.js) with NGS, metagenomics, molecular docking, and offline AI systems.',
  location: 'Thanjavur, Tamil Nadu, India',
  email: 'jaghannathan04092006@gmail.com',
  phone: '+91 93443 38330',
  linkedin: 'https://www.linkedin.com/in/jaghannathan-m-06281b371',
  github: 'https://github.com/Adventure-07',
  university: 'SASTRA Deemed University, Thanjavur',
  degree: 'B.Tech in Bioinformatics (Third Year · Expected 2028)',
  languages: ['English', 'Tamil'],
  leadership: 'PR and Hospitality Volunteer, SASTRA Deemed University',
};

export const HERO_METRICS = [
  { value: '4 Live', label: 'Deployed BioTech Web Apps' },
  { value: '89,488', label: 'Metagenomic Contigs (AIxLife)' },
  { value: '22,283', label: 'Probes Analyzed (GSE10072)' },
  { value: '2×', label: 'InSilicoMics Internships' },
];

export const SPECIMEN_PROJECTS: SpecimenProject[] = [
  {
    id: 'helixforge-studio',
    rungIndex: 0,
    title: 'HelixForge Studio',
    shortName: 'HelixForge',
    category: 'web',
    badge: 'Flagship · Live Web Workbench',
    organismOrDataset: 'PDB 1HFG · FASTA / FASTQ / VCF',
    accentColor: '#38bdf8',
    summary:
      '100% client-side frosted-glass bioinformatics workbench and algorithm observatory built for students, researchers, educators, and BioTech developers.',
    biologicalDataInside:
      '6-frame ORFs, SantaLucia Nearest-Neighbor Tm, SpCas9 sgRNA scoring, Needleman–Wunsch & Smith–Waterman DP matrices, NJ/UPGMA trees, and interactive 3D PDB protein backbones + Ramachandran torsion plots.',
    metrics: [
      { label: 'Interactive Labs', value: '8 Modules' },
      { label: 'Architecture', value: '100% Client-Side' },
      { label: 'Deployment', value: 'Netlify Live' },
    ],
    highlights: [
      '8 integrated labs covering Sequence & ORF Intelligence, Alignment DP Matrix Observatory, Phylogenetics Studio, NGS QC & RNA-Seq Volcano plots, 3D Structure & Torsion Lab, BioTech Dev Sandbox, and Classroom Quiz Lab.',
      'Drag-to-rotate HTML5 Canvas 3D protein backbone viewer supporting built-in 1HFG folds, custom .pdb uploads, and live RCSB PDB fetching.',
      'Generates reproducible Biopython, R/DESeq2, and Nextflow DSL2 scripts directly in the browser.',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'HTML5 Canvas', 'Netlify'],
    liveUrl: 'https://helixforge-studio.netlify.app',
  },
  {
    id: 'reportlens-studio',
    rungIndex: 0,
    title: 'ReportLens — Private Lab Clarity Studio',
    shortName: 'ReportLens',
    category: 'web',
    badge: 'Flagship · Live Zero-Upload App',
    organismOrDataset: '64 Biomarkers · 10 Clinical Panels',
    accentColor: '#0f766e',
    summary:
      'Privacy-first, 100% client-side lab & paper report translator featuring live camera/photo OCR, 64 biomarkers across 10 panels, encrypted AES-256-GCM vaults, and printable Doctor Briefs.',
    biologicalDataInside:
      'CBC, Lipid, Advanced Cardiac (ApoB, Lp(a)), Metabolic/Kidney, Liver, Thyroid, Hormones, Vitamins/Minerals, Inflammation, and Autoimmune/Screening panels with US/SI conversions and global format parsing.',
    metrics: [
      { label: 'Biomarkers', value: '64 / 10 Panels' },
      { label: 'Privacy', value: '0 File Uploads' },
      { label: 'Languages', value: 'EN · TA · HI · ES' },
    ],
    highlights: [
      'Physical paper capture via live webcam scanner, mobile rear-camera photo upload, scanned-PDF OCR fallback (Tesseract.js), and side-by-side value review.',
      'Verified 62/62 (100%) parsing accuracy across real-world LabCorp (US), Apollo / Dr Lal (India), and NHS UK (SI) report formats.',
      'Includes AES-256-GCM encrypted local backups, cross-marker pattern signals, med-lab interference warnings (Biotin, Metformin, Creatine), WCAG AA+ accessibility, and installable PWA.',
    ],
    stack: ['React 19', 'TypeScript', 'Tesseract.js OCR', 'pdf.js', 'Web Crypto API', 'Netlify'],
    liveUrl: 'https://reportlens-studio.netlify.app',
  },
  {
    id: 'biocheck-toolkit',
    rungIndex: 10,
    title: 'BioCheck — RNA-seq Data Quality Toolkit',
    shortName: 'BioCheck',
    category: 'genomics',
    badge: 'Release Candidate 1 · Toolkit',
    organismOrDataset: 'RNA-seq Count Matrices & Metadata',
    accentColor: '#0284c7',
    summary:
      'Offline Python bioinformatics data quality toolkit that validates RNA-seq count tables and sample metadata before downstream analysis — catching missing values, duplicates, invalid counts, and swapped sample ordering.',
    biologicalDataInside:
      'Cross-validates gene-by-sample count matrices against sample sheets (detecting subtle order swaps like S01,S02,S03 vs. S02,S01,S03) with CLI, Python API, Tkinter desktop GUI, and interactive HTML reports.',
    metrics: [
      { label: 'Release', value: 'RC1 · Python 3.10+' },
      { label: 'Interfaces', value: 'CLI · API · GUI' },
      { label: 'Output', value: 'Interactive HTML' },
    ],
    highlights: [
      'Detects missing values, duplicate identifiers, invalid negative/non-integer counts, and mismatched sample label ordering before DE analysis.',
      'Runs 100% locally via Python, terminal CLI (`python3 run.py demo`), or Tkinter desktop window with zero cloud dependency.',
      'Exports self-contained interactive HTML audit reports (`review.html`) with pass/fail exit codes for CI and lab workflows.',
    ],
    stack: ['Python 3.10+', 'RNA-seq QC', 'Tkinter GUI', 'CLI', 'HTML Reports'],
    githubUrl: 'https://github.com/Adventure-07/BioCheck',
  },
  {
    id: 'biodatatrust',
    rungIndex: 1,
    title: 'BioDataTrust — Bioactivity Quality Platform',
    shortName: 'BioDataTrust',
    category: 'web',
    badge: 'Live Web Platform',
    organismOrDataset: 'ChEMBL Experimental Bioactivity',
    accentColor: '#2dd4bf',
    summary:
      'Full-stack bioinformatics web platform evaluating the reliability and scientific comparability of experimental bioactivity records.',
    biologicalDataInside:
      'ChEMBL-derived experimental assay records transformed into canonical models with pairwise comparability verification and numerical agreement diagnostics.',
    metrics: [
      { label: 'Data Source', value: 'ChEMBL' },
      { label: 'API Layer', value: 'FastAPI' },
      { label: 'Deployment', value: 'Vercel Live' },
    ],
    highlights: [
      'Implemented data ingestion, canonical conversion, pairwise comparability checks, and numerical agreement analysis workflows.',
      'Flags records into evidence-based comparability states (potentially comparable, insufficiently evidenced, or not comparable) with transparent reasoning.',
      'Built end-to-end across Python FastAPI backend and React + Vite frontend.',
    ],
    stack: ['Python', 'FastAPI', 'React', 'Vite', 'ChEMBL'],
    liveUrl: 'https://bio-data-trust-deploy.vercel.app/',
    githubUrl: 'https://github.com/Adventure-07/BioDataTrust-deploy',
  },
  {
    id: 'batch-adme',
    rungIndex: 2,
    title: 'Batch ADME — Molecular & PK Analyzer',
    shortName: 'Batch ADME',
    category: 'web',
    badge: 'Live Web Platform',
    organismOrDataset: 'SMILES · Drug-Like Compounds',
    accentColor: '#818cf8',
    summary:
      'Web application for batch pharmacokinetic (ADME) profiling, drug-likeness filtering, and molecular structure visualization from SMILES and uploaded files.',
    biologicalDataInside:
      'Batch small-molecule SMILES libraries processed with RDKit cheminformatics descriptors, ADME property predictions, and 2D molecular structure rendering.',
    metrics: [
      { label: 'Cheminformatics', value: 'RDKit' },
      { label: 'Input Mode', value: 'Batch SMILES / File' },
      { label: 'Deployment', value: 'Netlify + Render' },
    ],
    highlights: [
      'Supports batch processing of drug-like molecules via multi-line SMILES input and uploaded compound files.',
      'Computes molecular properties, ADME-oriented outputs, and drug-likeness filters with live structure visualization and CSV export.',
    ],
    stack: ['Python', 'RDKit', 'React', 'Flask / FastAPI'],
    liveUrl: 'https://batchadme-studio.netlify.app',
    githubUrl: 'https://github.com/Adventure-07/batchadme-studio',
  },
  {
    id: 'soil-metagenomics',
    rungIndex: 3,
    title: 'Soil Microbiome Metagenomics',
    shortName: 'AIxLife Soil',
    category: 'genomics',
    badge: 'AIxLife 2026 Poster',
    organismOrDataset: 'Soil Bacteria · SRR20019782 & SRR20019783',
    accentColor: '#34d399',
    summary:
      'Shotgun metagenomic assembly, binning, and functional annotation of ~15.1 GB of soil microbial community sequencing data—presented as a poster at AIxLife 2026.',
    biologicalDataInside:
      'Two public soil microbiome datasets (15.1 GB) assembled into 89,488 microbial contigs (~43 Mb) with 460 high-confidence KEGG-annotated functional bacterial genes.',
    metrics: [
      { label: 'Assembled Contigs', value: '89,488' },
      { label: 'Total Length', value: '~43 Mb' },
      { label: 'Functional Genes', value: '460' },
    ],
    highlights: [
      'Executed SRA/FASTQ QC, MEGAHIT de novo assembly, Bowtie2 mapping, MetaBAT2 genome binning, Prodigal gene prediction, and DIAMOND/KEGG functional annotation.',
      'Analyzed functional diversity across soil microbial communities under research guide Vishnu Raj S.',
      'Presented research findings at the AIxLife 2026 conference poster session.',
    ],
    stack: ['MEGAHIT', 'Bowtie2', 'MetaBAT2', 'Prodigal', 'DIAMOND / KEGG'],
  },
  {
    id: 'ngs-shigella',
    rungIndex: 4,
    title: 'NGS Reference Pipeline — Shigella sonnei',
    shortName: 'Shigella NGS',
    category: 'genomics',
    badge: 'Nextflow Automation',
    organismOrDataset: 'Shigella sonnei · Paired-End Reads',
    accentColor: '#f472b6',
    summary:
      'Automated Nextflow workflow orchestrating end-to-end paired-end bacterial reference alignment, variant calling, and functional variant annotation.',
    biologicalDataInside:
      'Shigella sonnei paired-end FASTQ reads processed through quality control, BWA reference alignment, BCFtools variant calling, and SnpEff genomic annotation.',
    metrics: [
      { label: 'Orchestrator', value: 'Nextflow' },
      { label: 'Organism', value: 'S. sonnei' },
      { label: 'Data Type', value: 'Paired-End NGS' },
    ],
    highlights: [
      'Integrated FastQC, BWA, SAMtools, BCFtools, and SnpEff inside a single reproducible Nextflow DSL pipeline.',
      'Automated paired-end read processing and structured variant outputs for downstream pathogen genomics interpretation.',
    ],
    stack: ['Nextflow', 'FastQC', 'BWA', 'SAMtools', 'BCFtools', 'SnpEff', 'Linux'],
    githubUrl: 'https://github.com/Adventure-07',
  },
  {
    id: 'gse10072-capstone',
    rungIndex: 5,
    title: 'Lung Adenocarcinoma Expression Capstone',
    shortName: 'GSE10072 Lung',
    category: 'genomics',
    badge: 'Statistical Genomics',
    organismOrDataset: 'Homo sapiens · NCBI GEO GSE10072',
    accentColor: '#fbbf24',
    summary:
      'Zero-dependency Python differential expression and confounder-stratification study across 107 lung adenocarcinoma and matched normal tissue arrays.',
    biologicalDataInside:
      '22,283 Affymetrix GPL96 probes across 58 tumors and 49 normal samples (33 matched pairs), revealing SPP1, AGER, CDH5, PECAM1, and smoking-induced CYP1B1.',
    metrics: [
      { label: 'Probes Tested', value: '22,283' },
      { label: 'Robust Hits (FDR)', value: '859' },
      { label: 'Paired Persistence', value: '100%' },
    ],
    highlights: [
      'Implemented exact Welch’s t-test, Benjamini–Hochberg FDR, and Bonferroni corrections using pure Python standard library + unit tests.',
      'Verified 100% (859/859) hit persistence in 33 matched tumor-normal pairs and 97.8% in never-smokers, while isolating CYP1B1 tobacco-smoke induction.',
      'Documented alveolar/endothelial cellularity confounders and adjacent-margin limitations.',
    ],
    stack: ['Python 3.10+', 'Welch t-test', 'BH FDR', 'NCBI GEO', 'unittest'],
    githubUrl: 'https://github.com/Adventure-07/capstone-public-dataset-analysis',
  },
  {
    id: 'phix174-blastp',
    rungIndex: 6,
    title: 'phiX174 Pipeline & BLASTP Annotation',
    shortName: 'phiX174 / BLASTP',
    category: 'genomics',
    badge: 'CLI Workflows',
    organismOrDataset: 'Phage phiX174 & Human HBB (NP_000509.1)',
    accentColor: '#22d3ee',
    summary:
      'Reproducible Python CLI suites for 4-stage viral genome ORF analysis and automated EMBL-EBI BLASTP Swiss-Prot protein annotation.',
    biologicalDataInside:
      'Escherichia phage phiX174 (NC_001422.1, 5,386 bp) six-frame overlapping genes (D, E, F, G, H) + 100-hit Swiss-Prot HBB ortholog vs. HBD paralog annotation.',
    metrics: [
      { label: 'Genome Size', value: '5,386 bp' },
      { label: 'BLAST Hits', value: '100 Swiss-Prot' },
      { label: 'Dependencies', value: '0 External' },
    ],
    highlights: [
      'Chained FASTA QC, 200 bp sliding-window GC profiling, six-frame ORF discovery, and protein translation into deterministic disk artifacts.',
      'Built EMBL-EBI REST BLASTP 2.16.0+ client separating true mammalian HBB orthologs from higher-scoring HBD paralogs with full unit-test coverage.',
    ],
    stack: ['Python 3.10+', 'EMBL-EBI REST', 'BLASTP 2.16.0+', 'FASTA', 'unittest'],
    githubUrl: 'https://github.com/Adventure-07/database-search-annotation',
  },
  {
    id: 'variant-calling-annotator',
    rungIndex: 7,
    title: 'Genomic Variant Calling & Annotator',
    shortName: 'Variant Caller',
    category: 'genomics',
    badge: 'Clinical Genomics Pipeline',
    organismOrDataset: 'Homo sapiens HBB (NM_000518.5)',
    accentColor: '#e11d48',
    summary:
      'Three-stage dependency-free Python pipeline performing pileup variant calling, VCF v4.2 QC filtering (Ti/Tv & strand-bias checks), and CDS codon impact annotation.',
    biologicalDataInside:
      'Analyzes HBB coding sequence (51..494) to detect pathogenic HbS (p.Glu7Val), HbC (p.Glu7Lys), HbE (p.Glu27Lys), beta-thalassemia nonsense (p.Gln40*), frameshifts, and sequencing artifacts.',
    metrics: [
      { label: 'Called / PASS', value: '12 / 9' },
      { label: 'Ti/Tv Ratio', value: '7.0' },
      { label: 'Unit Tests', value: '4 / 4 OK' },
    ],
    highlights: [
      'Stage 1 pileup variant caller emits VCF v4.2 with DP, AD, AF, mean BQ, and strand bias (SB) validated against reference FASTA.',
      'Stage 2 hard-filters LOW_DP, LOW_QUAL, LOW_BQ, and STRAND_BIAS artifacts while computing Transition/Transversion (Ti/Tv) metrics.',
      'Stage 3 translates reference vs. alternate codons to emit HGVS c./p. notation and clinical impact tiers with full unittest coverage.',
    ],
    stack: ['Python 3.10+', 'VCF v4.2', 'FASTA', 'HGVS', 'unittest'],
    githubUrl: 'https://github.com/Adventure-07/variant-calling-annotator',
  },
  {
    id: 'scrna-seq-explorer',
    rungIndex: 8,
    title: 'scRNA-seq Explorer Pipeline',
    shortName: 'scRNA-seq',
    category: 'genomics',
    badge: 'Single-Cell Genomics',
    organismOrDataset: 'PBMC 120 Cells × 25 Immune Genes',
    accentColor: '#0d9488',
    summary:
      'Zero-dependency Python single-cell RNA-seq pipeline running cell/mitochondrial QC, CP10K+log1p normalization, HVG selection, pure-Python PCA + K-Means++ clustering, and Welch t-test marker ranking.',
    biologicalDataInside:
      'Separates 104 QC-passing PBMC single cells into 4 immune clusters driven by CD3D, NKG7, MS4A1, and LYZ while filtering empty droplets and high-mitochondrial cells.',
    metrics: [
      { label: 'Cells QC PASS', value: '104 / 120' },
      { label: 'Clusters', value: '4 Immune' },
      { label: 'Unit Tests', value: '3 / 3 OK' },
    ],
    highlights: [
      'Pure-Python covariance PCA and deterministic K-Means++ clustering over Fano-ranked highly variable genes (excluding MT- transcripts).',
      'Generates interactive SVG PCA cluster scatter plot and marker table in HTML alongside cluster_markers.csv.',
    ],
    stack: ['Python 3.10+', 'scRNA-seq', 'PCA', 'K-Means++', 'unittest'],
    githubUrl: 'https://github.com/Adventure-07/scrna-seq-explorer',
  },
  {
    id: 'auto-phylo-builder',
    rungIndex: 9,
    title: 'Automated Phylogenetics Pipeline',
    shortName: 'Auto-Phylo',
    category: 'genomics',
    badge: 'Molecular Evolution',
    organismOrDataset: 'Human & Gorilla Globins (HBB, HBD, HBG1, HBA1)',
    accentColor: '#c2410c',
    summary:
      'Automated multi-FASTA phylogenetic reconstruction tool supporting p-distance, JC69, and K2P models, Neighbor-Joining & UPGMA trees, bootstrap clade support, and Newick/SVG export.',
    biologicalDataInside:
      'Reconstructs globin evolutionary relationships recovering the (Human_HBB, Gorilla_HBB, Human_HBD) beta/delta clade with 100 bootstrap replicates.',
    metrics: [
      { label: 'Models', value: 'p / JC69 / K2P' },
      { label: 'Algorithms', value: 'NJ & UPGMA' },
      { label: 'Unit Tests', value: '3 / 3 OK' },
    ],
    highlights: [
      'Outputs standard Newick (.nwk) trees, ASCII cladograms, and publication-clean SVG phylograms with bootstrap support badges.',
      'Verified with unittest coverage across evolutionary distance monotonicity, clade recovery, and output serialization.',
    ],
    stack: ['Python 3.10+', 'Neighbor-Joining', 'UPGMA', 'Newick', 'Bootstrap'],
    githubUrl: 'https://github.com/Adventure-07/auto-phylo-builder',
  },
  {
    id: 'portable-offline-ai',
    rungIndex: 7,
    title: 'Portable Offline AI v2 (Vulkan & Metal)',
    shortName: 'Offline AI v2',
    category: 'ai',
    badge: 'Systems & Local AI',
    organismOrDataset: 'Local GGUF LLMs · Private RAG',
    accentColor: '#a78bfa',
    summary:
      'Zero-install, 100% private offline LLM and local document Q&A suite engineered to run directly from a 32 GB USB drive across Windows, Linux, and macOS.',
    biologicalDataInside:
      'Local scientific document Q&A (ask_my_docs.html) powered by native llama.cpp Vulkan/Metal inference with 3-tier hardware auto-scaling (1.5B, 3B, 14B models).',
    metrics: [
      { label: 'GPU Backends', value: 'Vulkan & Metal' },
      { label: 'Model Tiers', value: '1.5B / 3B / 14B' },
      { label: 'Host Install', value: 'Zero Install' },
    ],
    highlights: [
      'Replaced slow CPU fallbacks with native llama-server Vulkan (NVIDIA/AMD/Intel), AVX2 CPU, and Apple Silicon Metal binaries.',
      'Eliminated USB I/O stalls using RAM/VRAM preloading (--no-mmap) and Flash Attention (-fa on), orchestrated via PowerShell and Bash setup scripts.',
    ],
    stack: ['llama.cpp', 'Vulkan', 'Apple Metal', 'PowerShell', 'Bash', 'HTML/JS'],
  },
];

export const INTERNSHIPS = [
  {
    role: 'Intern — Drug Design & Molecular Docking',
    company: 'InSilicoMics Research Pvt. Ltd.',
    location: 'TNAU Campus, Coimbatore (Offline)',
    period: '09 Jun 2026 – 08 Jul 2026',
    details: [
      'Completed project-based training titled "Drug Design and Molecular Docking" through hands-on modeling and demonstrations.',
      'Executed molecular docking workflows using AutoDock Vina, practicing protein/ligand preparation, binding interaction analysis, and molecular dynamics concepts.',
    ],
  },
  {
    role: 'Bioinformatics Intern — NGS & Genomics',
    company: 'InSilicoMics Research Pvt. Ltd.',
    location: 'Ooty, Tamil Nadu (Offline)',
    period: '01 Dec 2025 – 30 Dec 2025',
    details: [
      'Completed an intensive project-oriented internship focused on next-generation sequencing (NGS) and genomics workflows.',
      'Gained practical experience in sequence data handling, quality control, and standard bioinformatics analysis pipelines.',
    ],
  },
];

export const CREDENTIALS = [
  {
    title: 'AIxLife 2026 Poster Presentation',
    org: 'Soil Microbiome Metagenomics (Guide: Vishnu Raj S)',
    date: '2026',
    detail: '89,488 contigs (~43 Mb) & 460 high-confidence functional genes from 15.1 GB soil datasets.',
  },
  {
    title: 'Pfizer — Molecule to Market',
    org: 'Forage Job Simulation',
    date: 'Sep 2026',
    detail: 'Pharmaceutical development lifecycle and drug commercialization simulation.',
  },
  {
    title: 'Tata — GenAI Powered Data Analytics',
    org: 'Forage Job Simulation',
    date: 'Aug 2026',
    detail: 'Applied generative AI analytics and data-driven business insight simulation.',
  },
  {
    title: 'Deloitte — Cyber Job Simulation',
    org: 'Forage Job Simulation',
    date: 'Jul 2026',
    detail: 'Enterprise security analysis and cyber incident response simulation.',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'NGS, Genomics & Metagenomics',
    items: [
      'Nextflow',
      'FastQC',
      'Trimmomatic',
      'BWA',
      'Bowtie2',
      'SAMtools',
      'BCFtools',
      'SnpEff',
      'MEGAHIT',
      'MetaBAT2',
      'Prodigal',
      'DIAMOND',
      'Kraken2',
      'BLAST / NCBI / SRA Toolkit',
    ],
  },
  {
    title: 'Drug Discovery & Structural Biology',
    items: [
      'AutoDock Vina',
      'Molecular Docking',
      'Molecular Dynamics',
      'RDKit',
      'Batch ADME',
      'SwissADME',
      'ChEMBL',
      'PyMOL',
      'UCSF Chimera',
      'MGLTools',
      'PDB Backbone & Torsion',
    ],
  },
  {
    title: 'Full-Stack Web & 3D Engineering',
    items: [
      'React',
      'TypeScript',
      'Vite',
      'Three.js / WebGL',
      'FastAPI',
      'Flask',
      'REST APIs',
      'HTML5 Canvas & CSS',
      'Netlify / Vercel / Render',
    ],
  },
  {
    title: 'Languages & Systems',
    items: [
      'Python',
      'JavaScript',
      'SQL',
      'Java',
      'C / C++',
      'Linux & Bash',
      'Git & GitHub',
      'llama.cpp (Vulkan / Metal)',
    ],
  },
];
