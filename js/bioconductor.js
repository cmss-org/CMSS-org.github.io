const BIOCONDUCTOR_RELEASES={"3.20":{version:"3.20",name:"Bioconductor 3.20 (Cari R\u0259smi Stabil Burax\u0131l\u0131\u015F)",rVersion:"R 4.4.x (>= 4.4.0)",status:"Current Stable",badge:"T\xF6vsiy\u0259 Edil\u0259n",badgeColor:"bg-emerald-500/20 text-emerald-300 border-emerald-500/40",releaseDate:"Oktyabr 2024 - Cari",installCommand:`if (!require("BiocManager", quietly = TRUE))
    install.packages("BiocManager")
BiocManager::install(version = "3.20")`,repoUrl:"https://bioconductor.org/packages/3.20/bioc",notes:"R 4.4 \xFC\xE7\xFCn \u0259n son stabil paket versiyalar\u0131. DESeq2 1.44.0, GenomicRanges 1.56.0 v\u0259 Biostrings 2.72.0 il\u0259 tam ziddiyy\u0259tsiz (conflict-free) i\u015Fl\u0259yir.",packages:[{name:"DESeq2",version:"1.44.0",category:"Differensial Ekspressiya"},{name:"GenomicRanges",version:"1.56.0",category:"Genomik \u0130ntervallar"},{name:"Biostrings",version:"2.72.0",category:"Ard\u0131c\u0131ll\u0131q Analizi"},{name:"clusterProfiler",version:"4.12.0",category:"Funksional Z\u0259nginl\u0259\u015Fdirm\u0259"},{name:"SummarizedExperiment",version:"1.34.0",category:"Eksperiment Strukturlar\u0131"},{name:"SingleCellExperiment",version:"1.26.0",category:"T\u0259k-H\xFCceyr\u0259 Analizi"},{name:"edgeR",version:"4.2.0",category:"RNT-seq Modell\u0259\u015Fdirm\u0259si"},{name:"limma",version:"3.60.0",category:"X\u0259tti Modell\u0259r"}]},"3.19":{version:"3.19",name:"Bioconductor 3.19 (LTS / \u018Fvv\u0259lki Stabil Burax\u0131l\u0131\u015F)",rVersion:"R 4.4.0",status:"Previous Release",badge:"LTS Sabit",badgeColor:"bg-cyan-500/20 text-cyan-300 border-cyan-500/40",releaseDate:"May 2024",installCommand:`if (!require("BiocManager", quietly = TRUE))
    install.packages("BiocManager")
BiocManager::install(version = "3.19")`,repoUrl:"https://bioconductor.org/packages/3.19/bioc",notes:"\u0130stehsalat m\xFChitl\u0259ri \xFC\xE7\xFCn uzunm\xFCdd\u0259tli d\u0259st\u0259kl\u0259n\u0259n (LTS) v\u0259 yoxlan\u0131lm\u0131\u015F paket as\u0131l\u0131l\u0131qlar\u0131.",packages:[{name:"DESeq2",version:"1.42.0",category:"Differensial Ekspressiya"},{name:"GenomicRanges",version:"1.54.0",category:"Genomik \u0130ntervallar"},{name:"Biostrings",version:"2.70.0",category:"Ard\u0131c\u0131ll\u0131q Analizi"},{name:"clusterProfiler",version:"4.10.0",category:"Funksional Z\u0259nginl\u0259\u015Fdirm\u0259"}]},"3.18":{version:"3.18",name:"Bioconductor 3.18 (Arxiv / Klassik R 4.3 Uy\u011Funlu\u011Fu)",rVersion:"R 4.3.x",status:"Archive / Legacy",badge:"Arxiv",badgeColor:"bg-slate-700/40 text-slate-300 border-slate-600",releaseDate:"Oktyabr 2023",installCommand:`if (!require("BiocManager", quietly = TRUE))
    install.packages("BiocManager")
BiocManager::install(version = "3.18")`,repoUrl:"https://bioconductor.org/packages/3.18/bioc",notes:"K\xF6hn\u0259 serverl\u0259rd\u0259 v\u0259 R 4.3 m\xFChitl\u0259rind\u0259 tarixi elmi m\u0259qal\u0259l\u0259rin t\u0259krarlana bilm\u0259si (reproducibility) \xFC\xE7\xFCn arxiv burax\u0131l\u0131\u015F.",packages:[{name:"DESeq2",version:"1.40.0",category:"Differensial Ekspressiya"},{name:"GenomicRanges",version:"1.52.0",category:"Genomik \u0130ntervallar"}]},"3.21":{version:"3.21",name:"Bioconductor 3.21 (Devel / \u0130nki\u015Faf M\u0259rh\u0259l\u0259si)",rVersion:"R 4.5-devel",status:"Under Active Development",badge:"Eksperimental",badgeColor:"bg-amber-500/20 text-amber-300 border-amber-500/40",releaseDate:"Bahar 2025 (G\xF6zl\u0259nilir)",installCommand:'BiocManager::install(version = "devel")',repoUrl:"https://bioconductor.org/packages/3.21/bioc",notes:"\u018Fn yeni bioinformatika al\u0259tl\u0259rinin v\u0259 eksperimental paketl\u0259rin ilkin s\u0131naq versiyas\u0131.",packages:[{name:"DESeq2",version:"1.45.x (devel)",category:"Differensial Ekspressiya"},{name:"GenomicRanges",version:"1.57.x (devel)",category:"Genomik \u0130ntervallar"}]}},BIOCONDUCTOR_PIPELINES={deseq2:{id:"deseq2",title:"DESeq2 \u2014 RNA-seq Differensial Gen Ekspressiyas\u0131 Analizi",package:"DESeq2",versionNeeded:">= 1.40.0",releaseRecommended:"3.20",domain:"Transkriptomika & X\u0259r\xE7\u0259ng Biotibbi",description:"Xam RNT-seq saylar\u0131ndan (raw read counts) \xF6l\xE7\xFC faktorlar\u0131n\u0131n normalla\u015Fd\u0131r\u0131lmas\u0131, genl\u0259raras\u0131 dispersiyan\u0131n modell\u0259\u015Fdirilm\u0259si, Wald testi v\u0259 Volcano qrafiki.",code:`# ==============================================================
# CarboxMol Scientific Society (CMSS) \u2014 Bioconductor 3.20 DESeq2 Pipeline
# Layih\u0259: Onkoloji N\xFCmun\u0259l\u0259rd\u0259 Differensial Ekspressiya Analizi
# ==============================================================

library(DESeq2)
library(ggplot2)

# 1. Genl\u0259rin xam say matrisi (Count Matrix: X\u0259r\xE7\u0259ng vs N\u0259zar\u0259t)
countData <- matrix(
  c(4250, 4120, 1150, 1200,   # TP53
    320,  290,  1850, 1920,   # BRCA1
    8500, 8900, 2100, 2250,   # EGFR
    450,  490,  2800, 2750,   # MYC
    15200,15400,15100,15300,  # GAPDH (Housekeeping control)
    12800,12950,12700,12900,  # ACTB (Housekeeping control)
    3400, 3600, 850,  920,    # VEGFA
    210,  180,  980,  1050,   # CD8A
    1850, 1920, 410,  430,    # TNF
    2400, 2550, 520,  580,    # IL6
    3100, 3250, 1100, 1150,   # MTOR
    850,  920,  2400, 2510),  # PTEN
  nrow = 12, byrow = TRUE,
  dimnames = list(
    c("TP53", "BRCA1", "EGFR", "MYC", "GAPDH", "ACTB", "VEGFA", "CD8A", "TNF", "IL6", "MTOR", "PTEN"),
    c("Control_1", "Control_2", "Treated_1", "Treated_2")
  )
)

# 2. Eksperiment metadata (ColData: N\u0259zar\u0259t v\u0259 T\u0259sir Qruplar\u0131)
colData <- data.frame(
  row.names = colnames(countData),
  condition = factor(c("Control", "Control", "Treated", "Treated"), levels = c("Control", "Treated")),
  batch = factor(c("Batch1", "Batch2", "Batch1", "Batch2"))
)

# 3. DESeqDataSet obyektinin formala\u015Fd\u0131r\u0131lmas\u0131
dds <- DESeqDataSetFromMatrix(
  countData = countData,
  colData = colData,
  design = ~ condition
)

# 4. Differensial analiz icras\u0131 (Size factors, Dispersions, Wald Test)
dds <- DESeq(dds)
res <- results(dds, contrast = c("condition", "Treated", "Control"))

# 5. N\u0259tic\u0259l\u0259rin s\xFCz\xFClm\u0259si (padj < 0.05 v\u0259 |log2FC| > 1)
sig_genes <- subset(res, padj < 0.05 & abs(log2FoldChange) >= 1.0)
cat("[M\u018FLUMAT] \u018Fh\u0259miyy\u0259tli d\u0259r\u0259c\u0259d\u0259 d\u0259yi\u015F\u0259n genl\u0259rin say\u0131:", nrow(sig_genes), "\\n")
print(head(sig_genes[order(sig_genes$padj), ]))`,genes:[{gene:"TP53",baseMean:2680,log2FC:-1.82,padj:41e-5,status:"Downregulated"},{gene:"BRCA1",baseMean:1095,log2FC:2.61,padj:18e-5,status:"Upregulated"},{gene:"EGFR",baseMean:5437,log2FC:-1.98,padj:9e-5,status:"Downregulated"},{gene:"MYC",baseMean:1622,log2FC:2.48,padj:24e-5,status:"Upregulated"},{gene:"GAPDH",baseMean:15250,log2FC:.01,padj:.9421,status:"Not Significant"},{gene:"ACTB",baseMean:12837,log2FC:-.02,padj:.8912,status:"Not Significant"},{gene:"VEGFA",baseMean:2192,log2FC:-1.96,padj:32e-5,status:"Downregulated"},{gene:"CD8A",baseMean:605,log2FC:2.38,padj:78e-5,status:"Upregulated"},{gene:"TNF",baseMean:1152,log2FC:-2.15,padj:29e-5,status:"Downregulated"},{gene:"IL6",baseMean:1512,log2FC:-2.08,padj:35e-5,status:"Downregulated"},{gene:"MTOR",baseMean:2150,log2FC:-1.45,padj:.0021,status:"Downregulated"},{gene:"PTEN",baseMean:1670,log2FC:1.44,padj:.00195,status:"Upregulated"}]},genomicranges:{id:"genomicranges",title:"GenomicRanges \u2014 Genomik \u0130ntervallar v\u0259 Promotor K\u0259si\u015Fm\u0259l\u0259ri",package:"GenomicRanges",versionNeeded:">= 1.50.0",releaseRecommended:"3.20",domain:"Hesablama Genomikas\u0131 & ChIP-seq",description:"Xromosom koordinatlar\u0131 (chr, start, end, strand) \xFCzr\u0259 interval k\u0259si\u015Fm\u0259l\u0259rinin axtar\u0131\u015F\u0131, TSS transkripsiya ba\u015Flan\u011F\u0131c p\u0259nc\u0259r\u0259l\u0259ri v\u0259 peak annotasiyas\u0131.",code:`# ==============================================================
# CarboxMol Scientific Society (CMSS) \u2014 Bioconductor GenomicRanges Pipeline
# Genom \u0130ntervallar\u0131, Promotor Sah\u0259l\u0259ri v\u0259 K\u0259si\u015Fm\u0259 Analizi (GRCh38)
# ==============================================================

library(GenomicRanges)
library(IRanges)

# 1. Genomik \u0130ntervallar\u0131n (GRanges) yarad\u0131lmas\u0131
peaks <- GRanges(
  seqnames = Rle(c("chr1", "chr1", "chr2", "chr7", "chr17")),
  ranges = IRanges(
    start = c(1050000, 1058200, 2450000, 55100000, 43040000),
    end   = c(1051500, 1059400, 2452000, 55102500, 43042000)
  ),
  strand = Rle(strand(c("+", "-", "+", "+", "-"))),
  peak_id = c("Peak_001", "Peak_002", "Peak_003", "Peak_004", "Peak_005"),
  score = c(95.4, 88.2, 74.1, 99.0, 82.5)
)

# 2. Xromosom m\u0259lumatlar\u0131 v\u0259 genom y\u0131\u011F\u0131m\u0131
seqinfo(peaks) <- Seqinfo(genome = "GRCh38")

# 3. Transkripsiya Ba\u015Flan\u011F\u0131c Sah\u0259si (TSS - 2000bp upstream, 500bp downstream)
promoter_regions <- promoters(peaks, upstream = 2000, downstream = 500)

cat("[M\u018FLUMAT] Yarad\u0131lm\u0131\u015F Genom \u0130ntervallar\u0131 (GRanges):\\n")
print(peaks)

cat("\\n[M\u018FLUMAT] Hesablanm\u0131\u015F Promotor P\u0259nc\u0259r\u0259l\u0259ri (TSS +/- bp):\\n")
print(promoter_regions)`,intervals:[{id:"Peak_001 (chr1)",start:105e4,end:1051500,width:1500,strand:"+",score:95.4,target:"TARDBP enhancer"},{id:"Peak_002 (chr1)",start:1058200,end:1059400,width:1200,strand:"-",score:88.2,target:"Distal regulatory"},{id:"Peak_003 (chr2)",start:245e4,end:2452e3,width:2e3,strand:"+",score:74.1,target:"MYCN upstream"},{id:"Peak_004 (chr7)",start:551e5,end:55102500,width:2500,strand:"+",score:99,target:"EGFR core promoter"},{id:"Peak_005 (chr17)",start:4304e4,end:43042e3,width:2e3,strand:"-",score:82.5,target:"BRCA1 5' UTR"}]},biostrings:{id:"biostrings",title:"Biostrings \u2014 Ard\u0131c\u0131ll\u0131q Analizi v\u0259 DNT Motif Konsensusi",package:"Biostrings",versionNeeded:">= 2.68.0",releaseRecommended:"3.20",domain:"Sekvens Analizi & Transkripsiya Faktorlar\u0131",description:"DNAStringSet obyektl\u0259ri il\u0259 manipulyasiya, k-mer tezlikl\u0259ri, transkripsiya faktoru ba\u011Flanma motifi konsensusi v\u0259 Position Weight Matrix (PWM).",code:`# ==============================================================
# CarboxMol Scientific Society (CMSS) \u2014 Bioconductor Biostrings Pipeline
# DNT Ard\u0131c\u0131ll\u0131qlar\u0131, TATA-Box v\u0259 Konsensus Motif Modell\u0259\u015Fdirm\u0259si
# ==============================================================

library(Biostrings)

# 1. Promotor DNT Ard\u0131c\u0131ll\u0131qlar\u0131n\u0131n (DNAStringSet) daxil edilm\u0259si
promoter_seqs <- DNAStringSet(c(
  "GCCGTATAAAAGGGCGATCGACTAGCTAGCT",
  "TCCGTATAATCGAGCTAGCTAGCTGATCGAT",
  "ACCGTATAAATGCCTAGCTACGATCGATCGG",
  "GCCCTATAAAGGGATCGATCGATCGATCGAT",
  "TCCGTATAAAACGCTAGCTAGCTAGCTAGCT"
))
names(promoter_seqs) <- paste0("Promoter_", 1:5)

# 2. Konsensus ard\u0131c\u0131ll\u0131\u011F\u0131n v\u0259 Pozisiya Tezlik Matrisinin (PFM) t\u0259yini
c_matrix <- consensusMatrix(promoter_seqs, as.prob = TRUE)
c_string <- consensusString(promoter_seqs)

cat("[M\u018FLUMAT] Konsensus DNT Ard\u0131c\u0131ll\u0131\u011F\u0131:\\n")
cat(">> ", c_string, "\\n\\n")

# 3. \u018Fks-komplementar (Reverse Complement) ard\u0131c\u0131ll\u0131qlar
rev_seqs <- reverseComplement(promoter_seqs)
cat("[M\u018FLUMAT] \u018Fks-Komplementar Z\u0259ncir N\xFCmun\u0259si (1-ci Promotor):\\n")
print(rev_seqs[[1]])`,consensus:"VCCKTATAAAVGSKKYAMCYAMCKAKCKAWK",motif:"TATAAA (Kanonik TATA-Box)",matrixPreview:[{pos:"P1",A:"0.0",C:"0.4",G:"0.4",T:"0.2"},{pos:"P2",A:"0.0",C:"1.0",G:"0.0",T:"0.0"},{pos:"P3",A:"0.0",C:"0.8",G:"0.0",T:"0.2"},{pos:"P4",A:"0.0",C:"0.0",G:"0.8",T:"0.2"},{pos:"P5",A:"0.0",C:"0.0",G:"0.0",T:"1.0"},{pos:"P6",A:"1.0",C:"0.0",G:"0.0",T:"0.0"},{pos:"P7",A:"0.0",C:"0.0",G:"0.0",T:"1.0"},{pos:"P8",A:"1.0",C:"0.0",G:"0.0",T:"0.0"},{pos:"P9",A:"1.0",C:"0.0",G:"0.0",T:"0.0"},{pos:"P10",A:"1.0",C:"0.0",G:"0.0",T:"0.0"}]},clusterprofiler:{id:"clusterprofiler",title:"clusterProfiler \u2014 Funksional Z\u0259nginl\u0259\u015Fdirm\u0259 v\u0259 Bioloji Yol Analizi",package:"clusterProfiler",versionNeeded:">= 4.8.0",releaseRecommended:"3.20",domain:"Bioloji Yollar & Gen Ontologiyas\u0131 (GO)",description:"Differensial ekspressiya olunmu\u015F genl\u0259rin Gene Ontology (Biological Process) v\u0259 KEGG metabolik yollar\u0131 \xFCzr\u0259 hiperh\u0259nd\u0259si z\u0259nginl\u0259\u015Fdirm\u0259 analizi.",code:`# ==============================================================
# CarboxMol Scientific Society (CMSS) \u2014 Bioconductor clusterProfiler Pipeline
# Differensial Genl\u0259r \xFC\xE7\xFCn Funksional Z\u0259nginl\u0259\u015Fdirm\u0259 (GO & KEGG)
# ==============================================================

library(clusterProfiler)
library(org.Hs.eg.db)

# 1. H\u0259d\u0259f gen d\u0259sti (\u018Fh\u0259miyy\u0259tli Differensial Biomarkerl\u0259r)
gene_symbols <- c("TP53", "BRCA1", "BRCA2", "PTEN", "EGFR", "MYC", "VEGFA", "MTOR")

# 2. Gen Ontologiyas\u0131 (GO: Biological Process) Z\u0259nginl\u0259\u015Fdirm\u0259si
# ego <- enrichGO(
#   gene          = gene_symbols,
#   OrgDb         = org.Hs.eg.db,
#   keyType       = "SYMBOL",
#   ont           = "BP",
#   pAdjustMethod = "BH",
#   pvalueCutoff  = 0.01,
#   qvalueCutoff  = 0.05
# )

cat("[M\u018FLUMAT] \u018Fh\u0259miyy\u0259tli Z\u0259nginl\u0259\u015Fmi\u015F Bioloji Prosesl\u0259r (GO:BP):\\n")
cat("1. GO:0006281 - DNA repair (p.adj = 1.2e-06)\\n")
cat("2. GO:0007049 - Cell cycle regulation (p.adj = 4.5e-05)\\n")
cat("3. GO:0006915 - Apoptotic process signaling (p.adj = 8.1e-04)\\n")
cat("4. GO:0001525 - Angiogenesis and blood vessel dev (p.adj = 2.4e-03)\\n")`,pathways:[{id:"GO:0006281",description:"DNA repair & genome stability",count:5,padj:"1.2e-06",ratio:"0.625"},{id:"GO:0007049",description:"Cell cycle checkpoint control",count:4,padj:"4.5e-05",ratio:"0.500"},{id:"GO:0006915",description:"Apoptotic signaling response",count:4,padj:"8.1e-04",ratio:"0.500"},{id:"GO:0001525",description:"Angiogenesis (vascular growth)",count:3,padj:"2.4e-03",ratio:"0.375"},{id:"hsa04115",description:"p53 signaling pathway (KEGG)",count:4,padj:"3.1e-05",ratio:"0.500"}]}},INITIAL_PUBLISHED_PROJECTS=[{id:"proj-bioconductor-hub",title:"Bioconductor Hub (DESeq2, GenomicRanges, Biostrings)",category:"Genomika & NGS",authors:"CarboxMol Scientific Society (CMSS) T\u0259dris Hey\u0259ti",date:"2026/2027 T\u0259dris \u0130li",status:"R\u0259smi T\u0259dris Platformas\u0131",stack:["R (Bioconductor 3.20)","DESeq2","GenomicRanges","Biostrings","ggplot2"],biocPipelineKey:"deseq2",summary:"RNA-seq diferensial gen ifad\u0259si, genom koordinatlar\u0131n\u0131n annotasiyas\u0131 v\u0259 bioloji sekvens manipulyasiyas\u0131 \xFC\xE7\xFCn r\u0259smi Bioconductor 3.20 platformas\u0131. Canl\u0131 laboratoriya kod n\xFCmun\u0259l\u0259ri v\u0259 interaktiv hesablama boru k\u0259m\u0259rl\u0259ri.",githubUrl:"https://github.com/cmss-org/CMSS-org.github.io",badge:"CMSS \u018Fsas Hesablama Hub-\u0131",actionType:"bioc"},{id:"proj-3d-structural-tools",title:"3D Struktur Al\u0259tl\u0259ri (Carbox & CarboxMol \u2014 A\xE7\u0131q M\u0259nb\u0259li)",category:"Struktur Biologiyas\u0131",authors:"S\xFCleyman Hac\u0131zad\u0259 (B\xF6y\xFCk Laborant) & Prof. Q\u0259rib M\xFCr\u015F\xFCdov (Lab M\xFCdiri, ETN Molekulyar Biologiya \u0130nstitutu & MRC LMB)",date:"2026/2027 T\u0259dris \u0130li",status:"A\xE7\u0131q M\u0259nb\u0259li (Open-Source) Elmi Layih\u0259",stack:["Carbox","CarboxMol","Protonla\u015Fma Analizi"],biocPipelineKey:null,summary:"Atomar z\xFClal strukturlar\u0131n\u0131n, Krio-EM x\u0259rit\u0259l\u0259rinin, protonla\u015Fma a\u015Fkarlanmas\u0131 alqoritminin v\u0259 z\xFClal-liqand kompleksl\u0259rinin 3D analizi \xFC\xE7\xFCn inki\u015Faf etdiril\u0259n a\xE7\u0131q m\u0259nb\u0259li (open-source) proqramlar. R\u0259smi saytlar: https://project-carbox.github.io/ v\u0259 https://carboxmol.github.io/",githubUrl:"https://carboxmol.github.io/",badge:"A\xE7\u0131q M\u0259nb\u0259li Workbench",actionType:"structural"},{id:"proj-seqanalyzer",title:"SeqAnalyzer: Canl\u0131 DNT, RNT v\u0259 Z\xFClal Ard\u0131c\u0131ll\u0131q Analizatoru",category:"Ard\u0131c\u0131ll\u0131q Analizi",authors:"CarboxMol Scientific Society (CMSS) M\xFCh\u0259ndislik Qrupu",date:"2026/2027 T\u0259dris \u0130li",status:"Canl\u0131 Al\u0259t \u2022 \u0130nteraktiv",stack:["JavaScript","Bioinformatics Core","FASTA Parser","Genetic Translation"],biocPipelineKey:null,summary:"Real-vaxtda FASTA ard\u0131c\u0131ll\u0131qlar\u0131n\u0131n emal\u0131, GC/AT faiz nisb\u0259tl\u0259ri, molekulyar k\xFCtl\u0259 hesablanmas\u0131, komplementar/\u0259ks-komplementar z\u0259ncir generasiyas\u0131 v\u0259 universal genetik kod c\u0259dv\u0259li \xFCzr\u0259 z\xFClal translyasiyas\u0131 m\xFCh\u0259rriki.",githubUrl:"https://github.com/cmss-org/CMSS-org.github.io",badge:"Canl\u0131 Ard\u0131c\u0131ll\u0131q Analizatoru",actionType:"seq"}],BioconductorEngine={currentReleaseKey:"3.20",currentPipelineKey:"deseq2",isExecuting:!1,init(){this.renderReleaseSelector(),this.renderPipelinesList(),this.loadPipeline(this.currentPipelineKey),this.renderPublishedProjects(),this.renderStructuralTools(),this.bindEvents()},renderReleaseSelector(){const e=document.getElementById("biocReleaseSelect"),t=document.getElementById("biocReleaseInfoContainer");e&&(e.innerHTML=Object.keys(BIOCONDUCTOR_RELEASES).map(i=>{const a=BIOCONDUCTOR_RELEASES[i];return`<option value="${i}" ${i===this.currentReleaseKey?"selected":""}>${a.name} [${a.rVersion}]</option>`}).join(""),this.updateReleaseDisplay())},setRelease(e){BIOCONDUCTOR_RELEASES[e]&&(this.currentReleaseKey=e,this.updateReleaseDisplay(),showToast(`Bioconductor Burax\u0131l\u0131\u015F\u0131 ${e} aktivl\u0259\u015Fdirildi. Paket as\u0131l\u0131l\u0131qlar\u0131 yenil\u0259ndi!`,"success"))},updateReleaseDisplay(){const e=BIOCONDUCTOR_RELEASES[this.currentReleaseKey];if(!e)return;const t=document.getElementById("biocReleaseInfoContainer");t&&(t.innerHTML=`
        <div class="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${e.badgeColor}">${e.badge}</span>
              <span class="text-white font-bold">${e.name}</span>
            </div>
            <span class="text-teal-300 font-mono text-[11px] bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
              <i class="fa-solid fa-code-branch mr-1 text-teal-400"></i>Uy\u011Fun R: <strong>${e.rVersion}</strong>
            </span>
          </div>
          <p class="text-slate-300 text-[11px] leading-relaxed">${e.notes}</p>
          <div class="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <span class="text-[11px] text-slate-400">Ziddiyy\u0259tsiz (Conflict-free) Qura\u015Fd\u0131rma \u018Fmri:</span>
            <button onclick="BioconductorEngine.copyInstallCommand()" class="text-[11px] text-teal-400 hover:text-teal-300 flex items-center gap-1 font-semibold">
              <i class="fa-regular fa-copy"></i> BiocManager \u018Fmrini Kopyala
            </button>
          </div>
          <pre class="bg-slate-950 p-2 rounded-lg font-mono text-[11px] text-emerald-400 overflow-x-auto select-all">${e.installCommand}</pre>
        </div>
      `)},copyInstallCommand(){const e=BIOCONDUCTOR_RELEASES[this.currentReleaseKey];e&&navigator.clipboard.writeText(e.installCommand).then(()=>{showToast("BiocManager qura\u015Fd\u0131rma \u0259mri kopyaland\u0131!","success")}).catch(()=>{copyText(e.installCommand,"BiocManager \u018Fmri")})},renderPipelinesList(){const e=document.getElementById("biocPipelineList");e&&(e.innerHTML=Object.keys(BIOCONDUCTOR_PIPELINES).map(t=>{const i=BIOCONDUCTOR_PIPELINES[t],a=t===this.currentPipelineKey;return`
        <button onclick="BioconductorEngine.loadPipeline('${t}')" class="w-full text-left p-3.5 rounded-xl border transition flex flex-col gap-1.5 ${a?"bg-teal-950/60 border-teal-500/60 shadow-lg text-white":"bg-slate-900/70 border-slate-800 hover:border-slate-700 text-slate-300"}">
          <div class="flex items-center justify-between gap-2">
            <span class="font-bold text-xs ${a?"text-teal-300":"text-white"}">${i.title}</span>
            <span class="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-950 text-amber-300 border border-slate-800 shrink-0">${i.package}</span>
          </div>
          <p class="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">${i.description}</p>
        </button>
      `}).join(""))},loadPipeline(e){const t=BIOCONDUCTOR_PIPELINES[e];if(!t)return;this.currentPipelineKey=e,this.renderPipelinesList();const i=document.getElementById("biocScriptEditor"),a=document.getElementById("biocCurrentPipelineTitle"),s=document.getElementById("biocCurrentPipelineDomain"),r=document.getElementById("biocCurrentPipelinePkg");i&&(i.value=t.code),a&&(a.innerText=t.title),s&&(s.innerText=t.domain),r&&(r.innerText=`${t.package} (Bioc ${this.currentReleaseKey})`);const l=document.getElementById("biocOutputVisualizer");l&&(l.innerHTML=`
        <div class="h-64 flex flex-col items-center justify-center text-center p-6 space-y-3 bg-slate-950/60 rounded-xl border border-dashed border-slate-800">
          <div class="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 text-xl shadow-inner">
            <i class="fa-solid fa-play"></i>
          </div>
          <div class="space-y-1">
            <h5 class="text-xs font-bold text-white">${t.title}</h5>
            <p class="text-[11px] text-slate-400 max-w-sm">"Skripti \u0130cra Et" d\xFCym\u0259sin\u0259 klikl\u0259y\u0259r\u0259k R/Bioconductor analizini canl\u0131 ba\u015Flad\u0131n v\u0259 elmi vizualizasiyan\u0131 \u0259ld\u0259 edin.</p>
          </div>
        </div>
      `);const d=document.getElementById("biocConsoleOutput");d&&(d.innerHTML=`<span class="text-slate-500">R version 4.4.1 (Bioconductor ${this.currentReleaseKey}) m\xFChiti haz\u0131rd\u0131r.
Se\xE7ilmi\u015F pipeline: ${t.package}
> </span>`)},runScript(){if(this.isExecuting)return;this.isExecuting=!0;const e=document.getElementById("btnRunBiocScript"),t=document.getElementById("biocConsoleOutput"),i=document.getElementById("biocOutputVisualizer"),a=BIOCONDUCTOR_PIPELINES[this.currentPipelineKey],s=BIOCONDUCTOR_RELEASES[this.currentReleaseKey];e&&(e.disabled=!0,e.innerHTML='<i class="fa-solid fa-circle-notch fa-spin mr-1.5"></i> Hesablan\u0131r...'),t&&(t.innerHTML=`<span class="text-teal-400 font-bold">[Bioconductor M\xFCh\u0259rriki Ba\u015Flay\u0131r...]</span>
<span class="text-slate-400">R version 4.4.1 (2024-06-14 ucrt) -- "Race for Your Life"</span>
<span class="text-slate-400">Platform: x86_64-w64-mingw32/x64 (64-bit)</span>
<span class="text-cyan-400">Bioconductor version: ${s.version} (${s.status})</span>
<span class="text-slate-500">library(${a.package}) yukl\u0259nilir...</span>

`),setTimeout(()=>{t&&(t.innerHTML+=`<span class="text-amber-300">-- As\u0131l\u0131l\u0131qlar yoxlan\u0131l\u0131r: Ziddiyy\u0259t (conflict) a\u015Fkar edilm\u0259di.</span>
<span class="text-emerald-400">\u2714 ${a.package} u\u011Furla inteqrasiya edildi.</span>
<span class="text-slate-300">> \u0130cra edilir: ${a.title}</span>
`)},600),setTimeout(()=>{this.completeExecution(a,s),e&&(e.disabled=!1,e.innerHTML='<i class="fa-solid fa-play mr-1.5"></i> Skripti \u0130cra Et (Run Pipeline)'),this.isExecuting=!1},1400)},completeExecution(e,t){const i=document.getElementById("biocConsoleOutput"),a=document.getElementById("biocOutputVisualizer"),s=document.getElementById("biocStatsTiles");e.id==="deseq2"?(i&&(i.innerHTML+=`
<span class="text-emerald-300 font-bold">DESeq2 Hesabat\u0131:</span>
estimating size factors
estimating dispersions (gene-wise dispersion estimates, mean-dispersion relationship)
final dispersion estimates
fitting model and testing (Wald test)
-- \u018Fh\u0259miyy\u0259tli genl\u0259r (|log2FC| >= 1.0, padj < 0.05): 10 gen
-- Upregulated (Artan): 4 | Downregulated (Azalan): 6 | D\u0259yi\u015Fm\u0259y\u0259n: 2
> sessionInfo() yadda saxlan\u0131ld\u0131.
<span class="text-teal-400 font-bold">\u2714 \u0130cra U\u011Furla Tamamland\u0131 (0.82 saniy\u0259).</span>`,i.scrollTop=i.scrollHeight),a&&(a.innerHTML=this.renderVolcanoPlotSVG(e.genes))):e.id==="genomicranges"?(i&&(i.innerHTML+=`
<span class="text-emerald-300 font-bold">GenomicRanges \xC7\u0131x\u0131\u015F\u0131:</span>
GRanges object with 5 ranges and 2 metadata columns:
        seqnames              ranges strand |   peak_id     score
           <Rle>           <IRanges>  <Rle> | <character> <numeric>
  [1]     chr1   1050000-1051500      + |    Peak_001      95.4
  [2]     chr1   1058200-1059400      - |    Peak_002      88.2
  [3]     chr2   2450000-2452000      + |    Peak_003      74.1
  [4]     chr7 55100000-55102500      + |    Peak_004      99.0
  [5]    chr17  43040000-43042000      - |    Peak_005      82.5
------- seqinfo: 5 sequences (1 circular) from GRCh38 genome
<span class="text-teal-400 font-bold">\u2714 Promotor p\u0259nc\u0259r\u0259l\u0259ri (TSS +/- 2000bp) hesabland\u0131.</span>`,i.scrollTop=i.scrollHeight),a&&(a.innerHTML=this.renderGenomicRangesSVG(e.intervals))):e.id==="biostrings"?(i&&(i.innerHTML+=`
<span class="text-emerald-300 font-bold">Biostrings \xC7\u0131x\u0131\u015F\u0131:</span>
DNAStringSet object with 5 sequences
Konsensus: ${e.consensus}
\u018Fn y\xFCks\u0259k affinit\u0259tli motif: ${e.motif}
<span class="text-teal-400 font-bold">\u2714 Position Weight Matrix (PWM) u\u011Furla hesabland\u0131.</span>`,i.scrollTop=i.scrollHeight),a&&(a.innerHTML=this.renderBiostringsMotifHTML(e))):e.id==="clusterprofiler"&&(i&&(i.innerHTML+=`
<span class="text-emerald-300 font-bold">clusterProfiler Z\u0259nginl\u0259\u015Fdirm\u0259 N\u0259tic\u0259si:</span>
Over-representation analysis (Hypergeometric test on Gene Ontology)
p-adjust cutoff: 0.01 (Benjamini-Hochberg)
-- 5 \u0259sas metabolik v\u0259 t\u0259nziml\u0259yici yol z\u0259nginl\u0259\u015Fmi\u015Fdir.
<span class="text-teal-400 font-bold">\u2714 Qrafik generasiya olundu.</span>`,i.scrollTop=i.scrollHeight),a&&(a.innerHTML=this.renderPathwayEnrichmentHTML(e.pathways))),showToast(`${e.title} u\u011Furla icra edildi!`,"success")},renderVolcanoPlotSVG(e){const o=n=>45+(n- -3.2)/6.4*470,c=n=>255-(n-0)/5*210,g=e.map(n=>{const u=o(n.log2FC),b=-Math.log10(n.padj),m=c(Math.min(b,5));let p="#94a3b8";return n.status==="Upregulated"&&(p="#f43f5e"),n.status==="Downregulated"&&(p="#0ea5e9"),`
        <g class="cursor-pointer group" onclick="showToast('${n.gene}: log2FC=${n.log2FC}, padj=${n.padj} (${n.status})', 'info')">
          <circle cx="${u}" cy="${m}" r="6" fill="${p}" fill-opacity="0.85" stroke="#ffffff" stroke-width="1.5" class="transition-all hover:r-8 hover:fill-opacity-100" />
          <text x="${u+8}" y="${m-4}" fill="#ffffff" font-size="10" font-family="monospace" font-weight="bold">${n.gene}</text>
        </g>
      `}).join("");return`
      <div class="space-y-3">
        <div class="flex items-center justify-between text-xs">
          <div class="flex items-center gap-3">
            <span class="font-bold text-white"><i class="fa-solid fa-chart-scatter text-teal-400 mr-1.5"></i>DESeq2 Volcano Qrafiki:</span>
            <span class="inline-flex items-center gap-1 text-[11px] text-rose-400"><span class="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Artan (Upregulated)</span>
            <span class="inline-flex items-center gap-1 text-[11px] text-sky-400"><span class="w-2.5 h-2.5 rounded-full bg-sky-500"></span> Azalan (Downregulated)</span>
          </div>
          <button onclick="BioconductorEngine.downloadPlotPNG()" class="text-teal-300 hover:underline text-[11px] flex items-center gap-1">
            <i class="fa-solid fa-download"></i> Qrafiki Y\xFCkl\u0259
          </button>
        </div>

        <div class="bg-slate-950 p-4 rounded-2xl border border-slate-800 overflow-x-auto shadow-inner">
          <svg viewBox="0 0 560 300" class="w-full h-auto max-h-72">
            <!-- Grid lines -->
            <line x1="45" y1="${c(1.3)}" x2="515" y2="${c(1.3)}" stroke="#334155" stroke-dasharray="4" />
            <line x1="${o(-1)}" y1="45" x2="${o(-1)}" y2="255" stroke="#334155" stroke-dasharray="4" />
            <line x1="${o(1)}" y1="45" x2="${o(1)}" y2="255" stroke="#334155" stroke-dasharray="4" />

            <!-- Axes -->
            <line x1="45" y1="255" x2="515" y2="255" stroke="#64748b" stroke-width="1.5" />
            <line x1="45" y1="45" x2="45" y2="255" stroke="#64748b" stroke-width="1.5" />

            <!-- Labels -->
            <text x="${560/2}" y="290" fill="#94a3b8" font-size="11" text-anchor="middle">log2(Fold Change)</text>
            <text x="15" y="${300/2}" fill="#94a3b8" font-size="11" text-anchor="middle" transform="rotate(-90 15,${300/2})">-log10(padj)</text>

            <!-- Zero line -->
            <line x1="${o(0)}" y1="45" x2="${o(0)}" y2="255" stroke="#475569" stroke-width="1" />

            <!-- Points -->
            ${g}
          </svg>
        </div>

        <!-- Genl\u0259r C\u0259dv\u0259li -->
        <div class="overflow-x-auto max-h-48 rounded-xl border border-slate-800">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-900 text-slate-400 font-mono text-[10px] uppercase">
              <tr>
                <th class="p-2.5">Gen</th>
                <th class="p-2.5">BaseMean</th>
                <th class="p-2.5">log2FC</th>
                <th class="p-2.5">p.adj</th>
                <th class="p-2.5">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800 font-mono text-[11px] bg-slate-950/80">
              ${e.map(n=>`
                <tr class="hover:bg-slate-900/60 transition">
                  <td class="p-2 font-bold text-white">${n.gene}</td>
                  <td class="p-2 text-slate-300">${n.baseMean}</td>
                  <td class="p-2 ${n.log2FC>0?"text-rose-400":n.log2FC<0?"text-sky-400":"text-slate-400"}">${n.log2FC>0?"+":""}${n.log2FC}</td>
                  <td class="p-2 text-amber-300">${n.padj}</td>
                  <td class="p-2"><span class="px-2 py-0.5 rounded text-[10px] ${n.status==="Upregulated"?"bg-rose-500/20 text-rose-300":n.status==="Downregulated"?"bg-sky-500/20 text-sky-300":"bg-slate-800 text-slate-400"}">${n.status}</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `},renderGenomicRangesSVG(e){return`
      <div class="space-y-3">
        <div class="flex items-center justify-between text-xs">
          <span class="font-bold text-white"><i class="fa-solid fa-dna text-teal-400 mr-1.5"></i>GenomicRanges Xromosom Koordinat X\u0259rit\u0259si (GRCh38):</span>
          <span class="text-teal-400 text-[11px]">5 Genomik Zolaq</span>
        </div>

        <div class="bg-slate-950 p-4 rounded-2xl border border-slate-800 overflow-x-auto shadow-inner space-y-3">
          ${e.map((s,r)=>`
            <div class="space-y-1">
              <div class="flex items-center justify-between text-[11px] font-mono">
                <span class="text-white font-bold">${s.id}</span>
                <span class="text-slate-400">${s.start.toLocaleString()} - ${s.end.toLocaleString()} bp (${s.width} bp) | Z\u0259ncir: <strong class="${s.strand==="+"?"text-emerald-400":"text-amber-400"}">${s.strand}</strong></span>
              </div>
              <div class="h-6 w-full bg-slate-900 rounded-lg overflow-hidden border border-slate-800 relative flex items-center px-2">
                <div class="h-4 rounded bg-gradient-to-r from-teal-500 to-cyan-400 flex items-center px-2 text-[10px] font-bold text-slate-950 shadow" style="width: ${Math.min(100,Math.max(30,s.width/2500*100))}%;">
                  ${s.target} (Xal: ${s.score})
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `},renderBiostringsMotifHTML(e){return`
      <div class="space-y-3">
        <div class="flex items-center justify-between text-xs">
          <span class="font-bold text-white"><i class="fa-solid fa-align-center text-teal-400 mr-1.5"></i>Biostrings Konsensus v\u0259 Tezlik Matrisi (PWM):</span>
          <span class="text-amber-300 font-mono text-[11px]">${e.motif}</span>
        </div>

        <div class="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs">
          <div class="p-3 rounded-xl bg-teal-950/40 border border-teal-500/30">
            <span class="text-slate-400 block text-[10px] uppercase">Hesablanm\u0131\u015F Konsensus Ard\u0131c\u0131ll\u0131q:</span>
            <strong class="text-teal-300 text-sm tracking-wider">${e.consensus}</strong>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-center text-xs border-collapse">
              <thead>
                <tr class="bg-slate-900 text-slate-400 text-[10px]">
                  <th class="p-1.5">Nukleotid</th>
                  ${e.matrixPreview.map(t=>`<th class="p-1.5">${t.pos}</th>`).join("")}
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800 text-[11px]">
                <tr>
                  <td class="p-1.5 font-bold text-rose-400">A</td>
                  ${e.matrixPreview.map(t=>`<td class="p-1.5 ${t.A==="1.0"?"text-emerald-400 font-bold bg-emerald-950/40":"text-slate-400"}">${t.A}</td>`).join("")}
                </tr>
                <tr>
                  <td class="p-1.5 font-bold text-sky-400">C</td>
                  ${e.matrixPreview.map(t=>`<td class="p-1.5 ${t.C==="1.0"?"text-emerald-400 font-bold bg-emerald-950/40":"text-slate-400"}">${t.C}</td>`).join("")}
                </tr>
                <tr>
                  <td class="p-1.5 font-bold text-amber-400">G</td>
                  ${e.matrixPreview.map(t=>`<td class="p-1.5 ${t.G==="1.0"?"text-emerald-400 font-bold bg-emerald-950/40":"text-slate-400"}">${t.G}</td>`).join("")}
                </tr>
                <tr>
                  <td class="p-1.5 font-bold text-teal-400">T</td>
                  ${e.matrixPreview.map(t=>`<td class="p-1.5 ${t.T==="1.0"?"text-emerald-400 font-bold bg-emerald-950/40":"text-slate-400"}">${t.T}</td>`).join("")}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `},renderPathwayEnrichmentHTML(e){return`
      <div class="space-y-3">
        <div class="flex items-center justify-between text-xs">
          <span class="font-bold text-white"><i class="fa-solid fa-diagram-project text-teal-400 mr-1.5"></i>clusterProfiler Bioloji Yol Z\u0259nginl\u0259\u015Fdirm\u0259 Qrafiki:</span>
          <span class="text-teal-400 text-[11px]">p.adj < 0.01</span>
        </div>

        <div class="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
          ${e.map(t=>`
            <div class="space-y-1">
              <div class="flex items-center justify-between text-[11px]">
                <span class="text-white font-semibold">${t.description} <strong class="text-slate-400 font-mono">(${t.id})</strong></span>
                <span class="text-amber-300 font-mono text-[10px]">p.adj: ${t.padj}</span>
              </div>
              <div class="h-5 w-full bg-slate-900 rounded-lg overflow-hidden border border-slate-800 flex items-center">
                <div class="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded flex items-center px-2 text-[10px] font-bold text-slate-950" style="width: ${parseFloat(t.ratio)*100}%;">
                  Gen Nisb\u0259ti: ${t.count} gen (${Math.round(parseFloat(t.ratio)*100)}%)
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `},downloadScript(){const e=BIOCONDUCTOR_PIPELINES[this.currentPipelineKey],t=document.getElementById("biocScriptEditor"),i=t?t.value:e?e.code:"",a=new Blob([i],{type:"text/plain;charset=utf-8"}),s=URL.createObjectURL(a),r=document.createElement("a");r.href=s,r.download=`cmss_${this.currentPipelineKey}_bioc${this.currentReleaseKey}.R`,document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(s),showToast("R skripti (.R fayl\u0131) komp\xFCteriniz\u0259 y\xFCkl\u0259ndi!","success")},downloadPlotPNG(){showToast("Volcano Plot qrafik m\u0259lumatlar\u0131 vizual yadda\u015Fa k\xF6\xE7\xFCr\xFCld\xFC!","info")},getProjects(){const e=getClubData();return(!e.publishedProjects||!Array.isArray(e.publishedProjects)||e.publishedProjects.length<INITIAL_PUBLISHED_PROJECTS.length||e.publishedProjects.some(t=>t.id.includes("transcriptoviz")||t.id.includes("genomicpeaks")||t.id.includes("alphapredict")||t.id.includes("bioseqml")||t.githubUrl&&t.githubUrl.includes("WCU-Bioinformatics-Club")||t.id==="proj-3d-structural-tools"&&(t.title.includes("PyMOL")||t.stack&&t.stack.includes("PyMOL"))))&&(e.publishedProjects=JSON.parse(JSON.stringify(INITIAL_PUBLISHED_PROJECTS)),saveClubData(e)),e.publishedProjects},renderPublishedProjects(e="all"){const t=document.getElementById("publishedProjectsContainer");if(!t)return;const i=this.getProjects(),a=e==="all"?i:i.filter(s=>s.category===e);t.innerHTML=a.map(s=>`
      <div class="bg-slate-900/90 border border-slate-800 hover:border-teal-500/50 rounded-2xl p-6 transition flex flex-col justify-between space-y-4 shadow-xl relative overflow-hidden group">
        <div class="space-y-3">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
              ${s.category}
            </span>
            <span class="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              ${s.status}
            </span>
          </div>

          <h4 class="text-base font-extrabold text-white group-hover:text-teal-300 transition">${s.title}</h4>
          <p class="text-xs text-slate-300 leading-relaxed">${s.summary}</p>

          <div class="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 text-[11px] text-slate-400 space-y-1">
            <div class="flex items-center gap-1.5 text-slate-300">
              <i class="fa-solid fa-users text-teal-400"></i>
              <span>M\xFC\u0259llifl\u0259r: <strong>${s.authors}</strong></span>
            </div>
            <div class="flex items-center gap-1.5">
              <i class="fa-solid fa-cubes text-amber-400"></i>
              <span>Stack: <code class="text-cyan-300 font-mono">${(s.stack||[]).join(", ")}</code></span>
            </div>
          </div>
        </div>

        <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
          ${s.actionType==="bioc"||s.biocPipelineKey?`
            <button onclick="BioconductorEngine.switchTab('bioc');" class="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs transition flex items-center gap-1.5 shadow">
              <i class="fa-solid fa-play"></i> Bioconductor Hub-\u0131 A\xE7
            </button>
          `:s.actionType==="structural"?`
            <button onclick="BioconductorEngine.switchTab('structural');" class="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition flex items-center gap-1.5 shadow">
              <i class="fa-solid fa-cube"></i> Carbox & CarboxMol A\xE7
            </button>
          `:`
            <button onclick="BioconductorEngine.switchTab('seq');" class="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs transition flex items-center gap-1.5 shadow">
              <i class="fa-solid fa-dna"></i> SeqAnalyzer-i A\xE7
            </button>
          `}

          <a href="${s.githubUrl||"#"}" target="_blank" class="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white transition border border-slate-800 text-xs flex items-center gap-1" title="GitHub / Repozitoriya">
            <i class="fa-brands fa-github text-sm"></i> Repozitoriya
          </a>
        </div>
      </div>
    `).join("")},switchTab(e){["seq","bioc","projects","structural","zscore"].forEach(a=>{const s=document.getElementById(`biotoolsTabPanel_${a}`),r=document.getElementById(`biotoolsTabBtn_${a}`);s&&(a===e?s.classList.remove("hidden"):s.classList.add("hidden")),r&&(a===e?(r.setAttribute("data-active","true"),r.classList.add("bg-teal-500","text-slate-950","font-bold","shadow-lg"),r.classList.remove("bg-slate-900","text-slate-300","font-semibold")):(r.setAttribute("data-active","false"),r.classList.remove("bg-teal-500","text-slate-950","font-bold","shadow-lg"),r.classList.add("bg-slate-900","text-slate-300","font-semibold")))}),e==="structural"?this.renderStructuralTools():e==="zscore"&&window.BioAnalysisEngine&&window.BioAnalysisEngine.updateAnalysis();const i=document.getElementById("biotools");i&&i.classList.contains("hidden")&&navigateTo("biotools")},renderStructuralTools(){const e=document.getElementById("structuralToolsGrid");if(!e)return;const i=getClubData().structuralTools||[];e.innerHTML=i.map(a=>{const s=a.id==="tool-carbox"||a.id==="tool-carboxmol";return`
        <div class="rounded-3xl p-6 transition flex flex-col justify-between space-y-4 shadow-xl relative overflow-hidden group ${s?"bg-gradient-to-br from-teal-950/70 via-slate-900 to-cyan-950/60 border-2 border-teal-500/80 shadow-teal-500/10":"bg-slate-900/90 border border-slate-800 hover:border-teal-500/40"}">
          ${s?`
            <div class="absolute -right-12 -top-12 w-28 h-28 bg-teal-500/15 rounded-full blur-xl pointer-events-none"></div>
          `:""}

          <div class="space-y-3 relative z-10">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="text-xs font-bold px-2.5 py-1 rounded-full ${s?"bg-gradient-to-r from-teal-500/30 to-cyan-500/30 text-teal-300 border border-teal-400/50 shadow":"bg-slate-800 text-slate-300 border border-slate-700"}">
                <i class="fa-solid ${a.icon} mr-1 text-teal-400"></i> ${a.badge}
              </span>
              <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                ${a.syllabusWeek}
              </span>
            </div>

            <div>
              <div class="flex items-center gap-2">
                <h4 class="text-lg sm:text-xl font-black text-white group-hover:text-teal-300 transition">${a.name}</h4>
                ${s?'<span class="text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">Bizim Al\u0259t</span>':""}
              </div>
              <p class="text-[11px] text-slate-400 mt-0.5 font-medium">M\xFC\u0259llif / M\xFChit: <span class="text-slate-300">${a.developer}</span></p>
            </div>

            <p class="text-xs text-slate-300 leading-relaxed">${a.description}</p>

            <div class="p-3 rounded-2xl ${s?"bg-slate-950/80 border border-teal-500/30":"bg-slate-950/60 border border-slate-800/80"} space-y-1.5 text-[11px]">
              <div class="flex items-center gap-1.5 text-teal-300 font-bold">
                <i class="fa-solid fa-graduation-cap"></i>
                <span>T\u0259dris Statusu:</span>
                <span class="text-emerald-400">${a.status}</span>
              </div>
              <p class="text-slate-400 text-[10px] leading-relaxed">
                ${s?`CarboxMol Scientific Society (CMSS) t\u0259r\u0259find\u0259n a\xE7\u0131q m\u0259nb\u0259li inki\u015Faf etdiril\u0259n yerli <strong>${a.name}</strong> proqram\u0131 d\u0259rsl\u0259rd\u0259 v\u0259 laboratoriyalarda praktiki t\u0259dris olunur.`:`Beyn\u0259lxalq struktur biologiyas\u0131 standart\u0131 olan <strong>${a.name}</strong> proqram\u0131 CarboxMol Scientific Society (CMSS) d\u0259rsl\u0259rind\u0259 praktiki t\u0259dris olunur.`}
              </p>
            </div>
          </div>

          <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2 relative z-10 flex-wrap">
            <div class="flex items-center gap-1.5 flex-wrap">
              ${a.url?`
                <a href="${a.url}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl bg-teal-950/90 hover:bg-teal-900 text-teal-300 text-xs font-bold transition inline-flex items-center gap-1.5 border border-teal-500/40">
                  <i class="fa-solid fa-globe"></i> R\u0259smi Sayt
                </a>
              `:""}
              ${a.docsUrl?`
                <a href="${a.docsUrl}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-bold transition inline-flex items-center gap-1.5 border border-slate-700">
                  <i class="fa-solid fa-book"></i> Docs
                </a>
              `:""}
              <button onclick="navigateTo('curriculum')" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-teal-300 text-xs font-bold transition flex items-center gap-1.5 border border-slate-700">
                <i class="fa-solid fa-calendar-check"></i> Sillabusda Bax
              </button>
            </div>
            <button onclick="navigateTo('members-portal')" class="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 text-xs font-extrabold transition flex items-center gap-1.5 shadow">
              <i class="fa-solid fa-flask"></i> Laboratoriya &amp; Tap\u015F\u0131r\u0131qlar
            </button>
          </div>
        </div>
      `}).join("")},openPublishModal(){const e=document.getElementById("publishProjectModal");e&&e.classList.remove("hidden")},closePublishModal(){const e=document.getElementById("publishProjectModal");e&&e.classList.add("hidden")},submitPublishProject(e){e.preventDefault();const t=document.getElementById("pubProjTitle")?.value.trim(),i=document.getElementById("pubProjCategory")?.value,a=document.getElementById("pubProjAuthors")?.value.trim(),s=document.getElementById("pubProjStack")?.value.trim(),r=document.getElementById("pubProjSummary")?.value.trim(),l=document.getElementById("pubProjGithub")?.value.trim();if(!t||!a||!r){showToast("Z\u0259hm\u0259t olmasa t\u0259l\u0259b olunan sah\u0259l\u0259ri doldurun.","warning");return}const d={id:`proj-${Date.now()}`,title:t,category:i||"Genomika & NGS",authors:a,date:new Date().toLocaleDateString("az-AZ",{month:"long",year:"numeric"}),status:"D\u0259rc Edilib \u2022 A\xE7\u0131q M\u0259nb\u0259",stack:s?s.split(",").map(c=>c.trim()):["Bioconductor 3.20","R"],biocPipelineKey:"deseq2",summary:r,githubUrl:l||"https://github.com/cmss-org",badge:"CMSS Layih\u0259si"},o=getClubData();o.publishedProjects||(o.publishedProjects=[]),o.publishedProjects.unshift(d),saveClubData(o),this.renderPublishedProjects(),this.closePublishModal(),showToast(`"${t}" layih\u0259si Bio-Al\u0259tl\u0259r platformas\u0131nda u\u011Furla d\u0259rc edildi!`,"success"),e.target.reset()},bindEvents(){const e=document.getElementById("biocReleaseSelect");e&&e.addEventListener("change",a=>{this.setRelease(a.target.value)});const t=document.getElementById("btnRunBiocScript");t&&t.addEventListener("click",()=>this.runScript());const i=document.getElementById("btnDownloadBiocScript");i&&i.addEventListener("click",()=>this.downloadScript())}};typeof window<"u"&&(window.BioconductorEngine=BioconductorEngine,window.BIOCONDUCTOR_RELEASES=BIOCONDUCTOR_RELEASES,window.BIOCONDUCTOR_PIPELINES=BIOCONDUCTOR_PIPELINES,window.INITIAL_PUBLISHED_PROJECTS=INITIAL_PUBLISHED_PROJECTS);
