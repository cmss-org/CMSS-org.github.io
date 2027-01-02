(function(o){"use strict";function a(k){return String(k??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const m=[{id:"structural_biology",title:"Struktur Biologiyas\u0131",en:"Structural Biology",icon:"fa-cubes",color:"teal",desc:"Makromolekullar\u0131n 3D qurulu\u015Fu, PDB/mmCIF kristalloqrafiyas\u0131, elektron s\u0131xl\u0131\u011F\u0131, AlphaFold 3, Carbox v\u0259 CarboxMol."},{id:"computational_biology",title:"Hesablama Biologiyas\u0131",en:"Computational Biology",icon:"fa-network-wired",color:"cyan",desc:"Bioloji sisteml\u0259rin riyazi modell\u0259\u015Fdirilm\u0259si, sisteml\u0259r biologiyas\u0131, siqnal \u015F\u0259b\u0259k\u0259l\u0259ri, t\u0259kam\xFCl v\u0259 dinamik simulyasiyalar."},{id:"structural_chemistry",title:"Struktur Kimyas\u0131",en:"Structural Chemistry",icon:"fa-atom",color:"emerald",desc:"Kimy\u0259vi rabit\u0259 h\u0259nd\u0259s\u0259si, stereokimya, hidrogen rabit\u0259l\u0259ri (LBHB), karboksil protonla\u015Fmas\u0131, pKa v\u0259 koordinasiya kimyas\u0131."},{id:"computational_chemistry",title:"Hesablama Kimyas\u0131",en:"Computational Chemistry",icon:"fa-fire-flame-curved",color:"amber",desc:"Kvant kimyas\u0131 giri\u015Fi (HF/DFT, Psi4), potensial enerji s\u0259thl\u0259ri, q\xFCvv\u0259 sah\u0259l\u0259ri, molekulyar dinamika (MD) v\u0259 s\u0259rb\u0259st enerji."},{id:"cheminformatics",title:"Kemoinformatika",en:"Cheminformatics",icon:"fa-flask-vial",color:"indigo",desc:"SMILES/SMARTS, RDKit, ChEMBL, Lipinski Ro5, PAINS filtrl\u0259ri, Tanimoto barmaq izl\u0259ri, ADMET, QSAR v\u0259 struktur-\u0259sasl\u0131 d\u0259rman dizayn\u0131."},{id:"bioinformatics",title:"Bioinformatika",en:"Bioinformatics",icon:"fa-dna",color:"purple",desc:"Ard\u0131c\u0131ll\u0131q hizalamas\u0131, BLAST+, genomika, NGS/VCF variant analizi, RNA-Seq, Bioconductor, filogenetika v\u0259 biotibbi AI/ML."}],p=[{id:"fund_physics",title:"Fundamental Fizika v\u0259 Biofizika",icon:"fa-magnet",format:"Pulsuz Onlayn (BioMeet Pro) v\u0259 Fiziki Seminar",topics:"Klassik mexanika v\u0259 q\xFCvv\u0259 sah\u0259l\u0259ri, statistik termodinamika (Gibbs s\u0259rb\u0259st enerjisi, entropiya), elektrostatika (Kulon v\u0259 dipol qar\u015F\u0131l\u0131ql\u0131 t\u0259sirl\u0259ri), kvant mexanikas\u0131na giri\u015F v\u0259 rentgen difraksiyas\u0131n\u0131n fiziki \u0259saslar\u0131.",bridgeLink:"Struktur biologiyas\u0131, hesablama kimyas\u0131 v\u0259 molekulyar dinamikan\u0131n (MD) riyazi-fiziki t\u0259m\u0259lini yarad\u0131r (MolSSI / LiveCoMS standart\u0131)."},{id:"fund_chemistry",title:"\xDCmumi, \xDCzvi, Fiziki v\u0259 Struktur Kimya",icon:"fa-vial-circle-check",format:"Pulsuz Onlayn (BioMeet Pro) v\u0259 Fiziki Seminar",topics:"Atom v\u0259 molekulyar orbitallar, kovalent v\u0259 qeyri-kovalent qar\u015F\u0131l\u0131ql\u0131 t\u0259sirl\u0259r, funksional qruplar, stereokimya, tur\u015Fu-\u0259sas tarazl\u0131\u011F\u0131 (pKa, protonla\u015Fma hallar\u0131), kimy\u0259vi kinetika v\u0259 biokimy\u0259vi reaksiyalar.",bridgeLink:"Struktur kimyas\u0131, hesablama kimyas\u0131 v\u0259 kemoinformatika (Psi4Education / TeachOpenCADD) modullar\u0131 \xFC\xE7\xFCn birba\u015Fa baza formala\u015Fd\u0131r\u0131r."},{id:"fund_math",title:"Riyaziyyat (X\u0259tti C\u0259br, Analiz v\u0259 Alqoritml\u0259r)",icon:"fa-square-root-variable",format:"Pulsuz Onlayn (BioMeet Pro) v\u0259 Fiziki Seminar",topics:"Vektorlar, matrisl\u0259r, m\u0259xsusi d\u0259y\u0259rl\u0259r (PCA/SVD), 3D f\u0259za \xE7evrilm\u0259l\u0259ri (RMSD/Kabsch), t\xF6r\u0259m\u0259 v\u0259 qradiyent optimalla\u015Fd\u0131rmas\u0131, qraf n\u0259z\u0259riyy\u0259si, dinamik proqramla\u015Fd\u0131rma v\u0259 diskret riyaziyyat.",bridgeLink:"Hesablama biologiyas\u0131, ard\u0131c\u0131ll\u0131q hizalamas\u0131, struktur uy\u011Funla\u015Fd\u0131rmas\u0131 v\u0259 ma\u015F\u0131n \xF6yr\u0259nm\u0259si alqoritml\u0259rini anlamaq \xFC\xE7\xFCn vacibdir."},{id:"fund_biostats",title:"Biostatistika v\u0259 Ehtimal N\u0259z\u0259riyy\u0259si",icon:"fa-chart-column",format:"Pulsuz Onlayn (BioMeet Pro) v\u0259 Fiziki Seminar",topics:"Ehtimal paylanmalar\u0131 (Normal, Puasson, M\u0259nfi Binomial), hipotez testl\u0259ri, p-d\u0259y\u0259ri v\u0259 \xE7oxlu test korreksiyas\u0131 (FDR / Benjamini-Hochberg), Bayes statistikas\u0131, x\u0259tti/logistik reqressiya v\u0259 eksperimental dizayn.",bridgeLink:"ISCB v3.0 \u0259sas kompetensiyas\u0131 olaraq RNA-Seq (DESeq2), klinik kohortlar (TCGA) v\u0259 QSAR validasiyas\u0131n\u0131n \u0259sas\u0131n\u0131 t\u0259\u015Fkil edir."},{id:"fund_molbio",title:"Molekulyar Biologiya v\u0259 Biokimya",icon:"fa-microscope",format:"Pulsuz Onlayn (BioMeet Pro) v\u0259 Fiziki Seminar",topics:"Nuklein tur\u015Fular\u0131n\u0131n qurulu\u015Fu, DNT replikasiyas\u0131, transkripsiya, RNT splaysinqi, translyasiya, z\xFClal qatlanmas\u0131, ferment katalizi, siqnal \xF6t\xFCrm\u0259 yollar\u0131 v\u0259 h\xFCceyr\u0259 metabolizmi.",bridgeLink:"X\xFCsusil\u0259 Trek B (\u0130T/CS) v\u0259 b\xFCt\xFCn yeni ba\u015Flayan \xFCzvl\u0259r\u0259 bioloji suallar\u0131 d\xFCzg\xFCn qoyma\u011F\u0131 v\u0259 n\u0259tic\u0259l\u0259ri \u015F\u0259rh etm\u0259yi \xF6yr\u0259dir."},{id:"fund_genetics",title:"Genetika v\u0259 Genomika \u018Fsaslar\u0131",icon:"fa-dna",format:"Pulsuz Onlayn (BioMeet Pro) v\u0259 Fiziki Seminar",topics:"Mendel v\u0259 populyasiya genetikas\u0131, gen strukturu (ekzon/intron/promotor), n\xF6qt\u0259vi v\u0259 struktur mutasiyalar (SNP, Indel, CNV), epigenetika, x\u0259r\xE7\u0259ng genetikas\u0131 v\u0259 t\u0259kam\xFCl prinsipl\u0259ri.",bridgeLink:"NGS variant analizi (VCF/ClinVar/VEP), filogenetika v\u0259 d\u0259qiq tibb (precision medicine) t\u0259dqiqatlar\u0131na k\xF6rp\xFC qurur."}],c=[{name:"ISCB Competency Framework v3.0",scope:"H\u0259yat elml\u0259ri, biostatistika, data elmi v\u0259 hesablama biologiyas\u0131 kompetensiyalar\u0131"},{name:"TeachOpenCADD (Volkamer Lab)",scope:"ChEMBL API, RDKit, SMILES/SMARTS, Lipinski Ro5, PAINS, dokinq v\u0259 ML/QSAR"},{name:"MolSSI Education",scope:"Linux/Git/Python elmi hesablama, molekulyar mexanika, kvant kimyas\u0131 v\u0259 MD i\u015F ax\u0131nlar\u0131"},{name:"Psi4Education",scope:"Kvant kimyas\u0131 (HF/DFT), molekulyar orbitallar, potensial enerji s\u0259thl\u0259ri v\u0259 qeyri-kovalent t\u0259sirl\u0259r"},{name:"LiveCoMS Best Practices",scope:"Molekulyar dinamika (MD), q\xFCvv\u0259 sah\u0259l\u0259ri, s\u0259rb\u0259st enerji (Delta G) v\u0259 validasiya standartlar\u0131"},{name:"EMBL-EBI Training",scope:"PDB/PDBe/mmCIF, PDB-REDO, CATH/InterPro, AlphaFold/ColabFold v\u0259 struktur bioinformatikas\u0131"}],d=[{week:1,phase:"opening",semester:1,format:"Ortaq (A\xE7\u0131l\u0131\u015F \u2014 Onlayn / Fiziki)",domainTag:"B\xFCt\xFCn 6 Elmi Sah\u0259",title:"B\xF6y\xFCk A\xE7\u0131l\u0131\u015F, 6 Elmi \u0130stiqam\u0259t, Diaqnostik Qiym\u0259tl\u0259ndirm\u0259 v\u0259 Trekl\u0259rin T\u0259sdiqi",trekA:{title:"Trek A (T\u0259bi\u0259t Elml\u0259ri) \u2014 Ekosistem v\u0259 Diaqnostik Test",desc:"Struktur/hesablama biologiyas\u0131, struktur/hesablama kimyas\u0131, kemoinformatika v\u0259 bioinformatika x\u0259rit\u0259si; Google Colab, GitHub hesablar\u0131n\u0131n a\xE7\u0131lmas\u0131, 10 suall\u0131q diaqnostik test v\u0259 Trek A t\u0259sdiqi.",practice:"\xDCzv Kabinetind\u0259 diaqnostik testin tamamlanmas\u0131, elmi m\u0259qal\u0259 oxuma metodologiyas\u0131 il\u0259 tan\u0131\u015Fl\u0131q v\u0259 1 illik f\u0259rdi t\u0259dqiqat h\u0259d\u0259finin t\u0259sdiqi.",isNew:!1},trekB:{title:"Trek B (\u0130T / Hesablama Elml\u0259ri) \u2014 Hesablama Bax\u0131\u015F\u0131 v\u0259 Diaqnostik Test",desc:"Bioloji v\u0259 kimy\u0259vi veril\u0259nl\u0259rin x\xFCsusiyy\u0259tl\u0259ri, a\xE7\u0131q elm al\u0259tl\u0259ri, t\u0259krarlanabilir t\u0259dqiqat (reproducible science), GitHub/Colab m\xFChitinin qurulmas\u0131 v\u0259 Trek B t\u0259sdiqi.",practice:"Diaqnostik testin tamamlanmas\u0131 v\u0259 bioloji/kimy\u0259vi veril\u0259nl\u0259r bazalar\u0131n\u0131n (NCBI, PDB, ChEMBL, UniProt) arxitekturas\u0131n\u0131n x\u0259rit\u0259l\u0259nm\u0259si.",isNew:!1},tools:["Google Colab","GitHub","BioMeet Pro","ISCB v3.0"]},{week:2,phase:"bridge",semester:1,format:"Paralel K\xF6rp\xFC (Trek A / Trek B)",domainTag:"Bioinformatika | Molekulyar Biologiya & Genetika",title:"T\u0259m\u0259l Modul #1 \u2014 Linux, Git & Reproducible Elmi Ax\u0131n / Molekulyar Biologiya v\u0259 Genetika",trekA:{title:"Linux Terminal\u0131, Bash Scripting v\u0259 Git/GitHub (MolSSI)",desc:"\u018Fm\u0259liyyat sisteml\u0259ri, fayl strukturlar\u0131, ax\u0131nlar\u0131n y\xF6nl\u0259ndirilm\u0259si (pipes), versiya n\u0259zar\u0259ti (Git commit/branch) v\u0259 reproduktiv laboratoriya qovluq standartlar\u0131.",practice:"grep, awk, sed, sort, uniq, cut \u0259mrl\u0259ri il\u0259 FASTA v\u0259 kimy\u0259vi CSV fayllar\u0131 \xFCz\u0259rind\u0259 avtomatik s\xFCzg\u0259c yazmaq v\u0259 GitHub-a y\xFCkl\u0259m\u0259k.",isNew:!1},trekB:{title:"Molekulyar Biologiya v\u0259 Genetika \u018Fsaslar\u0131",desc:"DNT, RNT v\u0259 z\xFClal; m\u0259rk\u0259zi dogma; gen strukturu (ekzon/intron/promotor), splaysinq, genetik kod; n\xF6qt\u0259vi v\u0259 struktur mutasiyalar; gen ifad\u0259sinin t\u0259nziml\u0259nm\u0259si.",practice:"Real insan genind\u0259 (NCBI Gene / Ensembl) transkripsiya, splaysinq, translyasiya v\u0259 patogen mutasiyan\u0131n add\u0131m-add\u0131m izl\u0259nm\u0259si.",isNew:!0},tools:["Ubuntu/WSL","Bash","Git / GitHub","NCBI Gene","MolSSI"]},{week:3,phase:"bridge",semester:1,format:"Paralel K\xF6rp\xFC (Trek A / Trek B)",domainTag:"Hesablama Elmi | Fundamental Fizika & Struktur Kimya",title:"T\u0259m\u0259l Modul #2 \u2014 Python 3 & Elmi Hesablamalar / Fundamental Fizika, Fiziki v\u0259 Struktur Kimya",trekA:{title:"Python 3, NumPy/SciPy v\u0259 Elmi Hesablamalara Giri\u015F",desc:"Python sintaksisi, d\u0259yi\u015F\u0259nl\u0259r, d\xF6vrl\u0259r, funksiyalar, siyah\u0131lar, l\xFC\u011F\u0259tl\u0259r; NumPy vektorlar\u0131/matrisl\u0259ri v\u0259 fiziki-kimy\u0259vi \xF6l\xE7m\u0259l\u0259rin proqraml\u0131 emal\u0131 (MolSSI praktikas\u0131).",practice:"DNT ard\u0131c\u0131ll\u0131\u011F\u0131n\u0131n GC faizi, transkripsiya skripti v\u0259 NumPy il\u0259 iki atom aras\u0131ndak\u0131 3D Evklid m\u0259saf\u0259si hesablay\u0131c\u0131s\u0131n\u0131n yaz\u0131lmas\u0131.",isNew:!1},trekB:{title:"Fundamental Fizika, Fiziki v\u0259 Struktur Kimya (Psi4Education / MolSSI)",desc:"Kimy\u0259vi rabit\u0259l\u0259r, funksional qruplar, stereokimya, elektrostatika, hidrogen rabit\u0259l\u0259ri, termodinamika (Gibbs s\u0259rb\u0259st enerjisi Delta G = Delta H - T*Delta S), tur\u015Fu-\u0259sas tarazl\u0131\u011F\u0131 (pKa v\u0259 protonla\u015Fma).",practice:"Amin tur\u015Fular\u0131n\u0131n pH 7.4 ionla\u015Fma hallar\u0131, karboksil qruplar\u0131n\u0131n protonla\u015Fmas\u0131 v\u0259 qeyri-kovalent qar\u015F\u0131l\u0131ql\u0131 t\u0259sir enerjil\u0259rinin hesablanmas\u0131.",isNew:!0},tools:["Python 3","NumPy / SciPy","Psi4Education","Google Colab"]},{week:4,phase:"bridge",semester:1,format:"Paralel K\xF6rp\xFC (Trek A / Trek B)",domainTag:"Bioinformatika | Kemoinformatika (TeachOpenCADD)",title:"T\u0259m\u0259l Modul #3 \u2014 Biopython & Bazalar / Kemoinformatika, SMILES/SMARTS v\u0259 RDKit",trekA:{title:"Biopython Kitabxanas\u0131 v\u0259 Bioloji/Kimy\u0259vi Veril\u0259nl\u0259r Bazalar\u0131",desc:"Bio.Seq v\u0259 Bio.SeqRecord obyektl\u0259ri, komplementar z\u0259ncir, 6 oxuma \xE7\u0259r\xE7iv\u0259sind\u0259 (ORF) translyasiya; NCBI, UniProt, Ensembl v\u0259 ChEMBL bazalar\u0131na proqraml\u0131 giri\u015F.",practice:"Nam\u0259lum DNT fraqmentind\u0259 b\xFCt\xFCn ORF-l\u0259rin tap\u0131lmas\u0131 v\u0259 NCBI Entrez / UniProt API il\u0259 z\xFClal annotasiyalar\u0131n\u0131n \xE7\u0259kilm\u0259si.",isNew:!1},trekB:{title:"Kemoinformatika, SMILES/SMARTS v\u0259 RDKit (TeachOpenCADD)",desc:"Ki\xE7ik molekullar\u0131n komp\xFCter t\u0259sviri (SMILES, SMARTS, InChIKey), RDKit il\u0259 molekulyar qraflar, Lipinski Ro5 qaydas\u0131, PAINS struktur x\u0259b\u0259rdarl\u0131qlar\u0131 v\u0259 ChEMBL bioaktivlik datas\u0131.",practice:"RDKit (Google Colab) v\u0259 CMSS SMILES al\u0259ti il\u0259 ChEMBL-d\u0259n EGFR inhibitorlar\u0131n\u0131n \xE7\u0259kilm\u0259si, Ro5 v\u0259 Tanimoto ox\u015Farl\u0131q analizi.",isNew:!0},tools:["Biopython","RDKit","ChEMBL API","TeachOpenCADD","CMSS SMILES Tool"]},{week:5,phase:"bridge",semester:1,format:"Paralel K\xF6rp\xFC (Trek A / Trek B)",domainTag:"Biostatistika | Riyaziyyat | Bio-Data Pipeline",title:"T\u0259m\u0259l Modul #4 \u2014 FASTA/FASTQ & Biostatistika / S\xFCr\u0259tl\u0259ndirilmi\u015F Biopython & Biostatistika",trekA:{title:"FASTA/FASTQ Emal\u0131, Biostatistika v\u0259 Riyazi \u018Fsaslar (ISCB v3.0)",desc:"Bio.SeqIO il\u0259 b\xF6y\xFCk genom fayllar\u0131n\u0131n ax\u0131nla oxunmas\u0131, FASTQ Phred keyfiyy\u0259t ballar\u0131, ehtimal paylanmalar\u0131, orta/dispersiya, t-test, p-d\u0259y\u0259ri v\u0259 m\u0259lumat t\u0259mizl\u0259m\u0259.",practice:"\xC7oxsayl\u0131 gen ard\u0131c\u0131ll\u0131\u011F\u0131 olan FASTQ/FASTA fayl\u0131n\u0131n s\xFCz\xFClm\u0259si, GC paylanmas\u0131n\u0131n statistik yoxlanmas\u0131 v\u0259 qrafikl\u0259\u015Fdirilm\u0259si.",isNew:!0},trekB:{title:"S\xFCr\u0259tl\u0259ndirilmi\u015F Biopython, Biostatistika v\u0259 Ehtimal Modell\u0259ri (ISCB v3.0)",desc:"M\xF6vcud Python bazas\u0131 \xFCz\u0259rind\u0259 Bio.SeqIO + Phred filtrl\u0259ri, vektorla\u015Fd\u0131r\u0131lm\u0131\u015F m\u0259lumat emal\u0131, biostatistik hipotez testl\u0259ri, FDR korreksiyas\u0131 v\u0259 eksperimental replikat dizayn\u0131.",practice:"Avtomatla\u015Fd\u0131r\u0131lm\u0131\u015F ORF a\u015Fkarlay\u0131c\u0131 + FASTQ Phred keyfiyy\u0259t s\xFCzg\u0259ci v\u0259 statistik x\xFClas\u0259 hesabat\u0131 \xE7\u0131xaran CLI al\u0259tinin haz\u0131rlanmas\u0131.",isNew:!0},tools:["Biopython (Bio.SeqIO)","Pandas / SciPy","FASTQ/FASTA","ISCB v3.0"]},{week:6,phase:"bridge",semester:1,format:"Paralel K\xF6rp\xFC + K\xF6rp\xFC Yoxlamas\u0131",domainTag:"Kemoinformatika | Struktur Biologiyas\u0131 & Struktur Kimyas\u0131",title:"T\u0259m\u0259l Modul #5 \u2014 RDKit & PDB Giri\u015Fi / Struktur Biologiyas\u0131 & Makromolekulyar Koordinatlar",trekA:{title:"RDKit Kemoinformatika, Kimy\u0259vi Bazalar v\u0259 PDB/mmCIF Giri\u015Fi",desc:"T\u0259bi\u0259t elml\u0259ri \xFCzvl\u0259ri \xFC\xE7\xFCn SMILES/RDKit t\u0259tbiqi, PubChem/ChEMBL/RCSB PDB sor\u011Fular\u0131, 3D z\xFClal v\u0259 liqand fayl formatlar\u0131 (PDB, mmCIF, SDF) v\u0259 k\xF6rp\xFC yoxlamas\u0131.",practice:"H\u0259d\u0259f z\xFClal-liqand kompleksinin PDB/SDF fayl\u0131n\u0131n \xE7\u0259kilm\u0259si, RDKit deskriptorlar\u0131n\u0131n hesablanmas\u0131 v\u0259 Python/Bioinformatika mini-yoxlamas\u0131.",isNew:!0},trekB:{title:"Struktur Biologiyas\u0131 v\u0259 Makromolekulyar Koordinatlar (EMBL-EBI)",desc:"Z\xFClallar\u0131n 1-ci, 2-ci, 3-c\xFC v\u0259 4-c\xFC d\u0259r\u0259c\u0259li qurulu\u015Fu, peptid rabit\u0259si, phi/psi torsiya bucaqlar\u0131 (Ramachandran), PDB/mmCIF koordinat strukturu v\u0259 aktiv m\u0259rk\u0259z h\u0259nd\u0259s\u0259si.",practice:"PDB/mmCIF fayl\u0131n\u0131n Python il\u0259 oxunmas\u0131, aktiv m\u0259rk\u0259z qal\u0131qlar\u0131n\u0131n identifikasiyas\u0131 v\u0259 Biologiya/Kimya/Struktur anlay\u0131\u015Flar\u0131 yoxlamas\u0131.",isNew:!0},tools:["RCSB PDB / PDBe","RDKit","UCSF ChimeraX","EMBL-EBI"]},{week:7,phase:"core1",semester:1,format:"Ortaq N\xFCv\u0259 (Qar\u0131\u015F\u0131q Komanda)",domainTag:"Bioinformatika | Riyaziyyat",title:"Ard\u0131c\u0131ll\u0131qlar\u0131n Hizalanmas\u0131 v\u0259 Dinamik Proqramla\u015Fd\u0131rma",trekA:{title:"Trek A Rolu \u2014 Bioloji M\u0259na v\u0259 Matris Se\xE7imi",desc:"Qlobal v\u0259 lokal hizalaman\u0131n bioloji \u0259sasland\u0131r\u0131lmas\u0131, BLOSUM62 / PAM250 t\u0259kam\xFCl matrisl\u0259rinin se\xE7imi v\u0259 konservativ funksional motivl\u0259rin \u015F\u0259rhi."},trekB:{title:"Trek B Rolu \u2014 Dinamik Proqramla\u015Fd\u0131rma \u0130cras\u0131",desc:"Needleman-Wunsch v\u0259 Smith-Waterman dinamik proqramla\u015Fd\u0131rma matrisl\u0259rini Python kodunda qurmaq, zaman/yadda\u015F m\xFCr\u0259kk\u0259bliyini v\u0259 c\u0259rim\u0259 funksiyalar\u0131n\u0131 analiz etm\u0259k."},tools:["Python","EMBOSS Needle/Water","BLOSUM62"]},{week:8,phase:"core1",semester:1,format:"Ortaq N\xFCv\u0259 (Qar\u0131\u015F\u0131q Komanda)",domainTag:"Genetika | Hesablama Biologiyas\u0131",title:"BLAST+, Homologiya, Domen Arxitekturas\u0131 v\u0259 Filogenetik A\u011Faclar",trekA:{title:"Trek A Rolu \u2014 Homoloqluq, InterPro/CATH v\u0259 T\u0259kam\xFCl \u015E\u0259rhi",desc:"E-value, bit-score, ortoloq/paraloq f\u0259rqi, CATH/InterPro domen ail\u0259l\u0259ri, outgroup se\xE7imi v\u0259 bootstrap d\u0259y\u0259rl\u0259rinin bioloji etibarl\u0131l\u0131\u011F\u0131."},trekB:{title:"Trek B Rolu \u2014 Avtomatla\u015Fd\u0131r\u0131lm\u0131\u015F BLAST+ / MSA / IQ-TREE Pipeline",desc:"Lokal BLAST+, HMMER, MAFFT/Clustal Omega il\u0259 \xE7oxlu hizalama (MSA) v\u0259 IQ-TREE il\u0259 reproduktiv filogenetik a\u011Facqurma ax\u0131n\u0131n\u0131n qurulmas\u0131."},tools:["NCBI BLAST+","HMMER / InterPro","MAFFT","IQ-TREE"]},{week:9,phase:"core1",semester:1,format:"Ortaq N\xFCv\u0259 | Elmi M\xFCzakir\u0259",domainTag:"Elmi D\xFC\u015F\xFCnc\u0259 | Journal Club",title:"Journal Club #1: Elmi M\u0259qal\u0259 Oxuma Metodologiyas\u0131, Struktur Biologiyas\u0131 v\u0259 CRISPR",trekA:{title:"Trek A Rolu \u2014 Eksperimental Dizayn, Hipotez v\u0259 Bioloji Sual",desc:"Se\xE7ilmi\u015F beyn\u0259lxalq m\u0259qal\u0259nin hipotezini, kontrol qruplar\u0131n\u0131, eksperimental validasiyas\u0131n\u0131 v\u0259 n\u0259tic\u0259l\u0259rin t\u0259nqidi qiym\u0259tl\u0259ndirilm\u0259sini t\u0259qdim etm\u0259k."},trekB:{title:"Trek B Rolu \u2014 Hesablama Metodu, Alqoritm v\u0259 T\u0259krarlanabilirlik",desc:"M\u0259qal\u0259d\u0259ki alqoritmik metodu, statistik validasiyan\u0131, a\xE7\u0131q m\u0259nb\u0259 kodunun (GitHub/Zenodo) t\u0259krarlanabilirliyini v\u0259 limitl\u0259rini t\u0259hlil etm\u0259k."},tools:["Nature / Bioinformatics","Elmi M\u0259qal\u0259 Auditi"]},{week:10,phase:"core1",semester:1,format:"Ortaq N\xFCv\u0259 (Qar\u0131\u015F\u0131q Komanda)",domainTag:"Struktur Biologiyas\u0131 | Struktur Kimyas\u0131 (EMBL-EBI)",title:"Struktur Biologiyas\u0131, Struktur Kimyas\u0131 v\u0259 Kristalloqrafik Validasiya",trekA:{title:"Trek A Rolu \u2014 Ramachandran, B-Faktor v\u0259 Struktur Kimyas\u0131 \u015E\u0259rhi",desc:"Rentgen kristalloqrafiyas\u0131 v\u0259 Cryo-EM ay\u0131rdetm\u0259si, Ramachandran diaqram\u0131, rabit\u0259 uzunluqlar\u0131/bucaqlar\u0131, PDB-REDO keyfiyy\u0259t validasiyas\u0131 v\u0259 metal-liqand koordinasiyas\u0131."},trekB:{title:"Trek B Rolu \u2014 Bio.PDB / Gemmi H\u0259nd\u0259si Koordinat Skriptl\u0259ri",desc:"Gemmi v\u0259 Bio.PDB il\u0259 mmCIF/PDB koordinatlar\u0131n\u0131n oxunmas\u0131, hidrogen rabit\u0259si m\u0259saf\u0259l\u0259rinin, torsiya bucaqlar\u0131n\u0131n v\u0259 Kabsch RMSD-nin hesablanmas\u0131."},tools:["RCSB PDB / PDBe","PDB-REDO","Gemmi","Bio.PDB"]},{week:11,phase:"core1",semester:1,format:"Ortaq N\xFCv\u0259 | M\xFC\u0259llif M\xFChazir\u0259si",domainTag:"Struktur Biologiyas\u0131 | Struktur Kimyas\u0131",title:"3D Vizualla\u015Fd\u0131rma, Elektron S\u0131xl\u0131\u011F\u0131 v\u0259 Carbox / CarboxMol Laboratoriyas\u0131",trekA:{title:"Trek A Rolu \u2014 Anomal Protonasiya, LBHB v\u0259 Struktur-Funksiya",desc:"Aktiv m\u0259rk\u0259z Asp/Glu karboksil c\xFCtl\u0259ri, q\u0131sa hidrogen rabit\u0259l\u0259ri (LBHB), pKa s\xFCr\xFC\u015Fm\u0259l\u0259ri, 2mFo-DFc / mFo-DFc elektron s\u0131xl\u0131\u011F\u0131 x\u0259rit\u0259l\u0259ri v\u0259 katalitik mexanizml\u0259r."},trekB:{title:"Trek B Rolu \u2014 Koordinat H\u0259nd\u0259s\u0259si v\u0259 CarboxMol CLI/CXL Skriptl\u0259ri",desc:"H\u0259nd\u0259si parametrl\u0259rin \xE7\u0131xar\u0131lmas\u0131 v\u0259 vizualla\u015Fd\u0131rma skriptl\u0259ri. (Qeyd: Carbox v\u0259 CarboxMol birba\u015Fa m\xFC\u0259llifl\u0259r \u2014 S. Hac\u0131zad\u0259 v\u0259 Prof. Q. M\xFCr\u015F\xFCdov t\u0259r\u0259find\u0259n izah olunur.)"},tools:["PyMOL","ChimeraX","Coot","Carbox","CarboxMol"]},{week:12,phase:"core1",semester:1,format:"Ortaq N\xFCv\u0259 (Qar\u0131\u015F\u0131q Komanda)",domainTag:"Hesablama Biologiyas\u0131 | Struktur Biologiyas\u0131",title:"AI Struktur Proqnozu: AlphaFold 3, ESMFold v\u0259 ColabFold",trekA:{title:"Trek A Rolu \u2014 pLDDT, PAE, ipTM v\u0259 Z\xFClal-Liqand Kompleks \u015E\u0259rhi",desc:"pLDDT v\u0259 PAE x\u0259rit\u0259l\u0259rinin, domen s\u0259rh\u0259dl\u0259rinin, nizams\u0131z (disordered) b\xF6lg\u0259l\u0259rin v\u0259 AlphaFold 3 z\xFClal-nuklein tur\u015Fusu/liqand proqnozlar\u0131n\u0131n elmi qiym\u0259tl\u0259ndirilm\u0259si."},trekB:{title:"Trek B Rolu \u2014 ColabFold / ESMFold Pipeline v\u0259 TM-Score Validasiyas\u0131",desc:"ColabFold v\u0259 ESMFold i\u015Fl\u0259tm\u0259k, proqnozla\u015Fd\u0131r\u0131lm\u0131\u015F modeli eksperimental PDB strukturu il\u0259 TM-score, lDDT v\u0259 RMSD skriptl\u0259ri il\u0259 m\xFCqayis\u0259 etm\u0259k."},tools:["AlphaFold 3 / DB","ColabFold","ESMFold","Foldseek"]},{week:13,phase:"core1",semester:1,format:"Ortaq N\xFCv\u0259 (Qar\u0131\u015F\u0131q Komanda \u2014 Yeni Modul)",domainTag:"Hesablama Kimyas\u0131 | Fundamental Fizika (MolSSI / Psi4 / LiveCoMS)",title:"Hesablama Kimyas\u0131, Kvant Mexanikas\u0131 Giri\u015Fi v\u0259 Molekulyar Dinamika (MD)",trekA:{title:"Trek A Rolu \u2014 Kvant Kimyas\u0131, Q\xFCvv\u0259 Sah\u0259l\u0259ri v\u0259 Biofiziki \u015E\u0259rh",desc:"Hartree-Fock v\u0259 DFT anlay\u0131\u015Flar\u0131, molekulyar orbitallar (HOMO/LUMO), potensial enerji s\u0259thl\u0259ri (PES), qeyri-kovalent qar\u015F\u0131l\u0131ql\u0131 t\u0259sirl\u0259r (SAPT), molekulyar mexanika q\xFCvv\u0259 sah\u0259l\u0259ri (Lennard-Jones, elektrostatika) v\u0259 MD trayektoriyalar\u0131n\u0131n biofiziki \u015F\u0259rhi.",isNew:!0},trekB:{title:"Trek B Rolu \u2014 Psi4 Kvant Hesablamas\u0131 v\u0259 OpenMM / MDAnalysis Pipeline",desc:"Psi4 (Python API) il\u0259 ki\xE7ik molekulun h\u0259nd\u0259si optimalla\u015Fd\u0131r\u0131lmas\u0131 v\u0259 qar\u015F\u0131l\u0131ql\u0131 t\u0259sir enerjisi; OpenMM/GROMACS enerji minimizasiyas\u0131, NVT/NPT tarazl\u0131\u011F\u0131 v\u0259 MDAnalysis il\u0259 RMSD/RMSF/H-rabit\u0259 qrafikl\u0259ri.",isNew:!0},tools:["Psi4","OpenMM / GROMACS","MDAnalysis","MolSSI","LiveCoMS"]},{week:14,phase:"core1",semester:1,format:"Ortaq | Semestr Qiym\u0259tl\u0259ndirm\u0259si",domainTag:"B\xFCt\xFCn 6 Elmi Sah\u0259",title:"I Semestr Yekun Qiym\u0259tl\u0259ndirm\u0259si, Bio-Quiz v\u0259 Q\u0131\u015F \u0130ntensiv M\u0259kt\u0259bi Haz\u0131rl\u0131\u011F\u0131",trekA:{title:"Trek A \u2014 F\u0259rdi S\u0259ri\u015Ft\u0259 Yoxlamas\u0131 (0-100 bal) v\u0259 Hipotez Hesabat\u0131",desc:"I semestr \xFCzr\u0259 struktur biologiyas\u0131, struktur/hesablama kimyas\u0131 v\u0259 bioinformatika tap\u015F\u0131r\u0131qlar\u0131n\u0131n yekun qiym\u0259tl\u0259ndirm\u0259si v\u0259 komanda hipotez hesabat\u0131."},trekB:{title:"Trek B \u2014 F\u0259rdi S\u0259ri\u015Ft\u0259 Yoxlamas\u0131 (0-100 bal) v\u0259 GitHub Kod Auditi",desc:"I semestr f\u0259rdi praktiki qiym\u0259tl\u0259ndirm\u0259 (0-100 bal), reproduktiv kod standartlar\u0131n\u0131n v\u0259 komanda repozitoriyas\u0131n\u0131n texniki auditi."},tools:["Bio-Quiz","GitHub","Rosalind.info (Q\u0131\u015F M\u0259kt\u0259bi)"]},{week:15,phase:"core2",semester:2,format:"Ortaq N\xFCv\u0259 (II Semestr)",domainTag:"Biostatistika | Riyaziyyat (ISCB v3.0)",title:"Biostatistika, R / RStudio Ekosistemi v\u0259 Statistik Hipotez Testl\u0259ri",trekA:{title:"Trek A Rolu \u2014 Bioloji/Kimy\u0259vi C\u0259dv\u0259ll\u0259r v\u0259 Statistik Test Se\xE7imi",desc:"Eksperimental \xF6l\xE7m\u0259 c\u0259dv\u0259ll\u0259rinin t\u0259mizl\u0259nm\u0259si, normall\u0131q v\u0259 dispersiya yoxlamalar\u0131, parametrik/qeyri-parametrik testl\u0259r, x\u0259tti modell\u0259r v\u0259 FDR \u015F\u0259rhi."},trekB:{title:"Trek B Rolu \u2014 Python-dan R-\u0259 Ke\xE7id v\u0259 Tidyverse Avtomatla\u015Fd\u0131rmas\u0131",desc:"R-in Python/pandas il\u0259 m\xFCqayis\u0259li arxitekturas\u0131; dplyr/tidyr il\u0259 reproduktiv biostatistik analiz skriptl\u0259ri v\u0259 \xE7oxlu hipotez testl\u0259m\u0259 funksiyalar\u0131."},tools:["R / RStudio","Tidyverse","Biostatistika (ISCB v3.0)"]},{week:16,phase:"core2",semester:2,format:"Ortaq N\xFCv\u0259 (II Semestr)",domainTag:"Biostatistika | Elmi Vizualla\u015Fd\u0131rma",title:"Elmi N\u0259\u015Fr Keyfiyy\u0259tli Vizualla\u015Fd\u0131rma (ggplot2, Matplotlib, Seaborn)",trekA:{title:"Trek A Rolu \u2014 Elmi M\u0259qal\u0259 Fiqur Dizayn\u0131 v\u0259 Statistik Etika",desc:"Jurnal standartl\u0131 qrafikl\u0259rd\u0259 ox, vahid, x\u0259ta \xE7ubuqlar\u0131 (CI/SD), \u0259h\u0259miyy\u0259tlilik g\xF6st\u0259ricil\u0259ri v\u0259 vizual t\u0259hrifsiz elmi mesaj\u0131n qurulmas\u0131."},trekB:{title:"Trek B Rolu \u2014 Grammar of Graphics v\u0259 Vektor \u0130xrac Pipeline-\u0131",desc:"\xC7oxpanelli fiqur \u015Fablonlar\u0131 (patchwork / seaborn), avtomatik 300 DPI PDF/SVG ixrac\u0131 v\u0259 Quarto/RMarkdown reproduktiv hesabat skriptl\u0259ri."},tools:["R ggplot2","patchwork","Matplotlib / Seaborn","Quarto"]},{week:17,phase:"core2",semester:2,format:"Ortaq N\xFCv\u0259 (II Semestr)",domainTag:"Bioinformatika | Genetika",title:"Bioconductor, Genomik Arxitektura v\u0259 Genetik Annotasiya",trekA:{title:"Trek A Rolu \u2014 Gen, Ekzon, Promotor v\u0259 T\u0259nziml\u0259yici Elementl\u0259r",desc:"Genomik koordinat sisteml\u0259ri (GRCh38), GENCODE transkript izoformlar\u0131, ENCODE t\u0259nziml\u0259yici b\xF6lg\u0259l\u0259ri (cCRE) v\u0259 genetik kontekstin izah\u0131."},trekB:{title:"Trek B Rolu \u2014 GenomicRanges v\u0259 SummarizedExperiment",desc:"Bioconductor S4 obyektl\u0259ri, interval k\u0259si\u015Fm\u0259l\u0259ri, Ensembl/GENCODE annotasiya paketl\u0259ri v\u0259 y\xFCks\u0259k-performansl\u0131 genomik sor\u011Fular."},tools:["R Bioconductor","GRanges","GENCODE / Ensembl"]},{week:18,phase:"core2",semester:2,format:"Ortaq N\xFCv\u0259 (II Semestr)",domainTag:"Genetika | Bioinformatika",title:"NGS Keyfiyy\u0259t N\u0259zar\u0259ti v\u0259 Genetik Variant Analizi (VCF / ClinVar / VEP)",trekA:{title:"Trek A Rolu \u2014 Sekvensl\u0259m\u0259 Artefaktlar\u0131 v\u0259 Klinik Variant \u015E\u0259rhi",desc:"Illumina/Nanopore texnologiyalar\u0131, adapter/keyfiyy\u0259t probleml\u0259ri, SNP/Indel mutasiyalar\u0131n\u0131n ClinVar v\u0259 Ensembl VEP \u0259sas\u0131nda patogenlik \u015F\u0259rhi."},trekB:{title:"Trek B Rolu \u2014 FastQC / Trimmomatic / BCFtools Avtomatla\u015Fd\u0131rmas\u0131",desc:"FastQC, Trimmomatic, MultiQC v\u0259 BCFtools/VCF variant a\u015Fkarlanmas\u0131 v\u0259 filtrasiya m\u0259rh\u0259l\u0259l\u0259rinin Bash/Python ax\u0131n\u0131na sal\u0131nmas\u0131."},tools:["FastQC / MultiQC","BCFtools / VCF","ClinVar / VEP"]},{week:19,phase:"core2",semester:2,format:"Ortaq N\xFCv\u0259 (II Semestr)",domainTag:"Bioinformatika | Molekulyar Biologiya",title:"Transkriptomika: RNA-Seq Oxunu\u015Flar\u0131n\u0131n Genoma Uy\u011Funla\u015Fd\u0131r\u0131lmas\u0131 (Mapping)",trekA:{title:"Trek A Rolu \u2014 Eksperimental Dizayn, Replikatlar v\u0259 Batch-Effect",desc:"Bioloji v\u0259 texniki replikat f\u0259rqi, referans genom (GRCh38) se\xE7imi, splays birl\u0259\u015Fm\u0259l\u0259ri v\u0259 t\u0259cr\xFCb\u0259 x\u0259talar\u0131n\u0131n (batch-effect) qiym\u0259tl\u0259ndirilm\u0259si."},trekB:{title:"Trek B Rolu \u2014 HISAT2 / STAR, Samtools v\u0259 FeatureCounts Ax\u0131n\u0131",desc:"Splays-h\u0259ssas hizalama (HISAT2/STAR), BAM indeksasiya (Samtools) v\u0259 FeatureCounts say\u0131m matrisi (count matrix) yaratma skripti."},tools:["HISAT2 / STAR","Samtools","FeatureCounts"]},{week:20,phase:"core2",semester:2,format:"Ortaq N\xFCv\u0259 (II Semestr)",domainTag:"Biostatistika | Hesablama Biologiyas\u0131",title:"Diferensial Gen \u0130fad\u0259si (DESeq2/edgeR), PCA/Volcano/Heatmap v\u0259 TCGA Kohortlar\u0131",trekA:{title:"Trek A Rolu \u2014 Biostatistik S\u0259rh\u0259dl\u0259r v\u0259 Klinik Biomarker \u015E\u0259rhi",desc:"log2FoldChange, adjusted p-value (FDR), PCA/Volcano/Heatmap oxunu\u015Fu v\u0259 TCGA x\u0259r\xE7\u0259ng kohortlar\u0131nda onkogen/supressor genl\u0259rin klinik \u015F\u0259rhi."},trekB:{title:"Trek B Rolu \u2014 DESeq2 / edgeR, EnhancedVolcano v\u0259 TCGAbiolinks Kodu",desc:"M\u0259nfi binomial dispersiya modeli, normalla\u015Fd\u0131rma, TCGA a\xE7\u0131q ekspressiya matrisl\u0259rinin avtomatik emal\u0131 v\u0259 reproduktiv vizual hesabat."},tools:["DESeq2 / edgeR","EnhancedVolcano","pheatmap","TCGA"]},{week:21,phase:"core2",semester:2,format:"Ortaq N\xFCv\u0259 (II Semestr)",domainTag:"Hesablama Biologiyas\u0131 | Riyaziyyat (Qraf N\u0259z\u0259riyy\u0259si)",title:"Funksional Z\u0259nginl\u0259\u015Fdirm\u0259 (GO, KEGG, Reactome) v\u0259 PPI \u015E\u0259b\u0259k\u0259 Analizi",trekA:{title:"Trek A Rolu \u2014 Siqnal Yollar\u0131 v\u0259 Sisteml\u0259r Biologiyas\u0131 \u015E\u0259rhi",desc:"Z\u0259nginl\u0259\u015F\u0259n Gene Ontology (BP/MF/CC), KEGG/Reactome siqnal yollar\u0131 v\u0259 STRING z\xFClal-z\xFClal qar\u015F\u0131l\u0131ql\u0131 t\u0259sir (PPI) m\u0259rk\u0259zl\u0259rinin mexanistik izah\u0131."},trekB:{title:"Trek B Rolu \u2014 clusterProfiler, GSEA v\u0259 \u015E\u0259b\u0259k\u0259 Qraf Alqoritml\u0259ri",desc:"ORA v\u0259 GSEA testl\u0259rinin clusterProfiler il\u0259 icras\u0131; hub-genl\u0259rin v\u0259 klasterl\u0259rin qraf n\u0259z\u0259riyy\u0259si metrikalar\u0131 (degree, betweenness) il\u0259 \xE7\u0131xar\u0131lmas\u0131."},tools:["clusterProfiler","STRING-DB","Reactome / KEGG","NetworkX"]},{week:22,phase:"core2",semester:2,format:"Ortaq N\xFCv\u0259 (Yeni D\u0259rinl\u0259\u015Fdirilmi\u015F Modul)",domainTag:"Kemoinformatika | Struktur Kimyas\u0131 (TeachOpenCADD)",title:"Kemoinformatika v\u0259 Liqand-\u018Fsasl\u0131 D\u0259rman Dizayn\u0131 (LBDD, ADMET, PAINS)",trekA:{title:"Trek A Rolu \u2014 D\u0259rmanab\u0259nz\u0259rlik, Farmakofor v\u0259 Toksiklik \u015E\u0259rhi",desc:"Lipinski Ro5, Veber, CNS MPO, PAINS/Brenk struktur x\u0259b\u0259rdarl\u0131qlar\u0131, ADMET profili, aktivlik u\xE7urumlar\u0131 (activity cliffs) v\u0259 biokimy\u0259vi se\xE7icilik analizi.",isNew:!0},trekB:{title:"Trek B Rolu \u2014 ChEMBL API, Morgan/ECFP4 Barmaq \u0130zl\u0259ri v\u0259 Virtual Skrininq",desc:"TeachOpenCADD i\u015F ax\u0131n\u0131: ChEMBL-d\u0259n bioaktivlik datalar\u0131n\u0131n t\u0259mizl\u0259nm\u0259si, pIC50 \xE7evrilm\u0259si, Morgan/ECFP4 barmaq izl\u0259ri, Tanimoto klasterl\u0259\u015Fm\u0259si v\u0259 alt-struktur (SMARTS) skrininqi.",isNew:!0},tools:["RDKit","ChEMBL API","TeachOpenCADD","PubChem","CMSS SMILES Tool"]},{week:23,phase:"core2",semester:2,format:"Ortaq N\xFCv\u0259 | Elmi M\xFCzakir\u0259",domainTag:"Hesablama Kimyas\u0131 | Kemoinformatika | Journal Club",title:"Journal Club #2: Hesablama Kimyas\u0131, Kemoinformatika v\u0259 D\u0259qiq Onkologiya",trekA:{title:"Trek A Rolu \u2014 Klinik, Biokimy\u0259vi v\u0259 Farmakoloji T\u0259sirin T\u0259qdimat\u0131",desc:"JCIM, Nature Chemical Biology v\u0259 ya Bioinformatics jurnal\u0131ndan se\xE7ilmi\u015F d\u0259rman dizayn\u0131 / onkologiya m\u0259qal\u0259sinin eksperimental v\u0259 mexanistik analizi."},trekB:{title:"Trek B Rolu \u2014 Hesablama Pipeline, Benchmark v\u0259 Statistik Validasiya",desc:"M\u0259qal\u0259d\u0259ki dokinq/MD/QSAR/multi-omics ax\u0131n\u0131n\u0131n, \xE7arpaz yoxlama dizayn\u0131n\u0131n (scaffold split) v\u0259 a\xE7\u0131q m\u0259nb\u0259 kodunun t\u0259nqidi auditi."},tools:["JCIM / Bioinformatics","TCGA / ChEMBL","Elmi M\xFCzakir\u0259"]},{week:24,phase:"core2",semester:2,format:"Ortaq N\xFCv\u0259 + 12 H\u0259ft\u0259lik Paralel Kurs",domainTag:"Struktur & Hesablama Kimyas\u0131 | Kemoinformatika (LiveCoMS)",title:"Struktur \u018Fsasl\u0131 D\u0259rman Dizayn\u0131 (SBDD), Molekulyar Dokinq v\u0259 S\u0259rb\u0259st Enerji",trekA:{title:"Trek A Rolu \u2014 H\u0259d\u0259f Z\xFClal, Protonla\u015Fma, PLIF v\u0259 Delta G \u015E\u0259rhi",desc:"H\u0259d\u0259f z\xFClal/liqand haz\u0131rlanmas\u0131 (pH 7.4 protonla\u015Fma), aktiv m\u0259rk\u0259z qar\u015F\u0131l\u0131ql\u0131 t\u0259sir barmaq izl\u0259ri (PLIF), ba\u011Flanma s\u0259rb\u0259st enerjisi (Delta G) v\u0259 MD validasiya prinsipl\u0259ri (LiveCoMS). Paralel kurs: 12 h\u0259ft\u0259lik Molecular Docking & SBDD (Leyla Budaqova)."},trekB:{title:"Trek B Rolu \u2014 AutoDock Vina/smina Avtomatla\u015Fd\u0131rmas\u0131 v\u0259 K\xFCtl\u0259vi Skrininq",desc:"RDKit/ETKDGv3 3D konformer generasiyas\u0131, AutoDock Vina/smina k\xFCtl\u0259vi dokinq skriptl\u0259ri, 3D qar\u015F\u0131l\u0131ql\u0131 t\u0259sir profili v\u0259 dokinq skorlar\u0131n\u0131n statistik qiym\u0259tl\u0259ndirilm\u0259si."},tools:["AutoDock Vina / smina","RDKit","PyMOL / ChimeraX","CarboxMol","LiveCoMS"]},{week:25,phase:"core2",semester:2,format:"Ortaq N\xFCv\u0259 (II Semestr)",domainTag:"Bioinformatika | Kemoinformatika | Biotibbi AI/ML",title:"Bioinformatika, Kemoinformatika v\u0259 Biotibbd\u0259 Ma\u015F\u0131n \xD6yr\u0259nm\u0259si (QSAR / ML)",trekA:{title:"Trek A Rolu \u2014 Bioloji/Kimy\u0259vi X\xFCsusiyy\u0259tl\u0259r, Data Leakage v\u0259 \u015E\u0259rh",desc:"Biomarker v\u0259 molekulyar deskriptor se\xE7imi, data leakage riskinin qar\u015F\u0131s\u0131n\u0131n al\u0131nmas\u0131, QSAR t\u0259tbiq sah\u0259si (applicability domain) v\u0259 SHAP n\u0259tic\u0259l\u0259rinin elmi izah\u0131."},trekB:{title:"Trek B Rolu \u2014 QSAR, Random Forest/XGBoost, Scaffold Split v\u0259 Dil Modell\u0259ri",desc:"scikit-learn / XGBoost il\u0259 t\u0259snifat v\u0259 reqressiya modell\u0259ri, Bemis-Murcko scaffold split, k-fold \xE7arpaz yoxlama, ROC-AUC/RMSE, SHAP v\u0259 z\xFClal/kimy\u0259vi dil modell\u0259rin\u0259 giri\u015F."},tools:["scikit-learn","XGBoost","SHAP","RDKit / QSAR","Google Colab"]},{week:26,phase:"hackathon",semester:2,format:"Qar\u0131\u015F\u0131q Komandalar (Pod)",domainTag:"B\xFCt\xFCn 6 Elmi Sah\u0259",title:"\u0130lk CMSS Elmi Hakatonu: Start, Qar\u0131\u015F\u0131q Komanda v\u0259 Elmi Hipotez",trekA:{title:"Trek A Rolu \u2014 Elmi Hipotez, Fiziki-Kimy\u0259vi / Bioloji Sual",desc:"H\u0259r qar\u0131\u015F\u0131q pod-da (T\u0259bi\u0259t Elml\u0259ri + \u0130T/Hesablama \xFCzvl\u0259ri) elmi t\u0259dqiqat sual\u0131n\u0131n, h\u0259d\u0259f datasetin (PDB/ChEMBL/TCGA/NCBI) v\u0259 qiym\u0259tl\u0259ndirm\u0259 meyarlar\u0131n\u0131n qoyulmas\u0131."},trekB:{title:"Trek B Rolu \u2014 GitHub Repo, Data T\u0259mizl\u0259m\u0259 v\u0259 Reproduktiv Arxitektura",desc:"Ortaq GitHub repozitoriyas\u0131n\u0131n, reproduktiv notebook/pipeline strukturunun, m\xFChit fayllar\u0131n\u0131n v\u0259 texniki i\u015F b\xF6lg\xFCs\xFCn\xFCn qurulmas\u0131."},tools:["GitHub","Kaggle / ChEMBL / PDB","BioMeet Pro"]},{week:27,phase:"hackathon",semester:2,format:"Qar\u0131\u015F\u0131q Komandalar | Mentorluq",domainTag:"Elmi D\xFC\u015F\xFCnc\u0259 | Kod Auditi",title:"Hakaton: Aktiv Mentorluq, Kod Auditi v\u0259 Elmi Poster Haz\u0131rl\u0131\u011F\u0131",trekA:{title:"Trek A Rolu \u2014 N\u0259tic\u0259l\u0259rin \u018Fd\u0259biyyatla M\xFCqayis\u0259si v\u0259 Poster M\u0259tni",desc:"Al\u0131nm\u0131\u015F n\u0259tic\u0259l\u0259rin beyn\u0259lxalq \u0259d\u0259biyyatla m\xFCqayis\u0259si, elmi posterin v\u0259 g\u0259l\u0259c\u0259k elmi m\u0259qal\u0259 qaralamas\u0131n\u0131n (IMRaD) haz\u0131rlanmas\u0131."},trekB:{title:"Trek B Rolu \u2014 T\u0259krarlanabilir Kod T\u0259hvili v\u0259 Validasiya",desc:"Analiz skriptl\u0259rinin s\u0259n\u0259dl\u0259\u015Fdirilm\u0259si, requirements/README t\u0259hvili, statistik testl\u0259rin yoxlanmas\u0131 v\u0259 mentorlarla kod auditi."},tools:["GitHub","Mentor Saatlar\u0131","CarboxMol Studio"]},{week:28,phase:"hackathon",semester:2,format:"Yekun S\u0259rgi v\u0259 Sertifikat M\xFCdafi\u0259si",domainTag:"Elmi M\u0259qal\u0259 | Sirkulyar Davaml\u0131l\u0131q",title:"\u0130llik Elmi S\u0259rgi, Poster M\xFCdafi\u0259si, M\u0259qal\u0259 Haz\u0131rl\u0131\u011F\u0131 v\u0259 CMSS Sertifikat M\u0259rasimi",trekA:{title:"Trek A Rolu \u2014 Elmi Tap\u0131nt\u0131lar v\u0259 M\u0259qal\u0259 Potensial\u0131n\u0131n M\xFCdafi\u0259si",desc:"Akademik m\xFCnsifl\u0259r (m\xFC\u0259lliml\u0259r v\u0259 qonaq aliml\u0259r) qar\u015F\u0131s\u0131nda elmi n\u0259tic\u0259l\u0259rin m\xFCdafi\u0259si v\u0259 aliml\u0259rl\u0259 birg\u0259 m\u0259qal\u0259 yaz\u0131m\u0131na ke\xE7id."},trekB:{title:"Trek B Rolu \u2014 Metodologiya, Alqoritm v\u0259 A\xE7\u0131q M\u0259nb\u0259 Demo",desc:"Komandan\u0131n hesablama ax\u0131n\u0131n\u0131n, statistik validasiyas\u0131n\u0131n v\u0259 a\xE7\u0131q m\u0259nb\u0259 al\u0259tinin canl\u0131 t\u0259qdimat\u0131."},tools:["Auditoriya / Fiziki S\u0259rgi","BioMeet Pro","R\u0259smi CMSS Sertifikat\u0131"]}],u=[{id:"jc-active-martija-2023",month:"Aktiv Oxunu\u015F #01",date:"2026-2027",time:"BioMeet Journal Club",journal:"Acta Neuropathologica Communications (2023) 11:177 | Open Access CC BY 4.0",title:"EMP3 sustains oncogenic EGFR/CDK2 signaling by restricting receptor degradation in glioblastoma (Martija et al., DKFZ Heidelberg)",pdfUrl:"docs/papers/Martija_et_al_2023_EMP3_EGFR_CDK2_Glioblastoma.pdf",paperUrl:"https://doi.org/10.1186/s40478-023-01673-z",summaryId:"paper_martija_2023_emp3",trekAPresenter:"Trek A (EGFR/CDK2 Biologiyas\u0131, Endozomal Da\u015F\u0131nma & GBM)",trekBPresenter:"Trek B (BioID2, Fosfoproteomika, TCGA RPPA & Dokinq)",status:"Aktiv Oxunu\u015F",roomId:"journal-club"},{id:"jc-active-rossmann-1962",month:"Aktiv Oxunu\u015F #02",date:"2026-2027",time:"BioMeet Journal Club",journal:"Acta Crystallographica (1962) 15, 24-31 | MRC Unit for Molecular Biology, Cambridge",title:"The Detection of Sub-Units Within the Crystallographic Asymmetric Unit (M. G. Rossmann & D. M. Blow)",pdfUrl:"docs/papers/Rossmann_Blow_1962_Detection_of_SubUnits_Rotation_Function.pdf",paperUrl:"https://doi.org/10.1107/S0365110X62000067",summaryId:"paper_rossmann_blow_1962",trekAPresenter:"Trek A (Z\xFClal Alt-Vahidl\u0259ri, Hemoqlobin & Simmetriya)",trekBPresenter:"Trek B (Patterson F\u0131rlanma Funksiyas\u0131 R, Matrisl\u0259r & Furye)",status:"Aktiv Oxunu\u015F",roomId:"journal-club"}];class b{constructor(){this.activeView="all",this._initialized=!1}getJournalClubSessions(){const i=typeof o.getClubData=="function"?o.getClubData():{},n=[...Array.isArray(i.journalClubSessions)?i.journalClubSessions:[]];return u.forEach(l=>{n.some(r=>r&&r.id===l.id)||n.push(l)}),n.sort((l,r)=>String(l.date||"").localeCompare(String(r.date||"")))}setView(i){this.activeView=i||"all",this.render()}init(){this._initialized=!0,this.render()}render(){const i=document.getElementById("curriculumContainer");if(!i)return;const n=`
        <div class="glass-panel p-5 sm:p-6 rounded-3xl border border-teal-500/40 bg-gradient-to-br from-slate-900/95 via-teal-950/25 to-slate-900/95 space-y-5 shadow-xl">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div class="space-y-1.5">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  Redaksiya 4.0 | D\xFCnya T\u0259cr\xFCb\u0259sin\u0259 Uy\u011Fun \u0130ki-Trekli Model
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/35">
                  100% \xD6d\u0259ni\u015Fsiz | Onlayn (BioMeet Pro) & Fiziki
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/35">
                  Qay\u0131bs\u0131z v\u0259 K\xF6n\xFCll\xFC (Protokol No. 03)
                </span>
              </div>
              <h3 class="text-lg sm:text-2xl font-extrabold text-white">
                \u0130ki-Trekli Sillabus (Redaksiya 4.0): 6 \u018Fsas Elmi \u0130stiqam\u0259t v\u0259 6 Fundamental F\u0259nn
              </h3>
              <p class="text-xs text-slate-300 max-w-4xl leading-relaxed">
                <strong>Struktur biologiyas\u0131, hesablama biologiyas\u0131, struktur kimyas\u0131, hesablama kimyas\u0131, kemoinformatika v\u0259 bioinformatika</strong> sah\u0259l\u0259ri \xFCzr\u0259 beyn\u0259lxalq standartlara (<strong>ISCB v3.0, TeachOpenCADD, MolSSI, Psi4Education, LiveCoMS, EMBL-EBI</strong>) uy\u011Fun yenil\u0259nmi\u015F proqram. Paralel olaraq <strong>fundamental fizika, kimya, riyaziyyat, biostatistika, molekulyar biologiya v\u0259 genetika</strong> f\u0259nl\u0259rind\u0259n tam \xF6d\u0259ni\u015Fsiz onlayn v\u0259 fiziki seminarlar t\u0259\u015Fkil olunur.
              </p>
            </div>
            <div class="flex items-center gap-2 flex-wrap shrink-0">
              <button onclick="navigateTo('members-portal')"
                class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 font-extrabold text-xs flex items-center gap-2 shadow-lg transition">
                <i class="fa-solid fa-compass"></i> Trek Diaqnostik Testini Ke\xE7
              </button>
              <button onclick="navigateTo('biomeet')"
                class="px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-teal-300 border border-teal-500/40 font-bold text-xs flex items-center gap-1.5 transition">
                <i class="fa-solid fa-video"></i> Paralel BioMeet Zallar\u0131
              </button>
            </div>
          </div>

          <!-- Two Track Summary Cards -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div class="p-4 rounded-2xl bg-emerald-950/25 border border-emerald-500/35 space-y-2">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <span class="font-extrabold text-emerald-300 flex items-center gap-2 text-sm">
                  <i class="fa-solid fa-dna"></i> TREK A \u2014 T\u0259bi\u0259t Elml\u0259ri \u0130stiqam\u0259ti
                </span>
                <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-500/40 text-[10px] font-bold">Fizika / Kimya / Biologiya / Riyaziyyat / Tibb</span>
              </div>
              <p class="text-slate-300 leading-relaxed">
                <strong>H\u0259ft\u0259 2-6 k\xF6rp\xFCs\xFC:</strong> Linux/Bash v\u0259 Git (MolSSI), Python 3 + NumPy/SciPy, Biopython, FASTA/FASTQ v\u0259 biostatistika, RDKit kemoinformatika v\u0259 NCBI/Ensembl/UniProt/ChEMBL/PDB bazalar\u0131.
              </p>
              <p class="text-emerald-200/90 text-[11px]">
                <strong>Ortaq m\u0259rh\u0259l\u0259 rolu:</strong> Elmi sual\u0131n qoyulmas\u0131, fiziki-kimy\u0259vi/bioloji mexanizm analizi, eksperimental dizayn v\u0259 n\u0259tic\u0259l\u0259rin elmi \u015F\u0259rhi.
              </p>
            </div>

            <div class="p-4 rounded-2xl bg-cyan-950/25 border border-cyan-500/35 space-y-2">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <span class="font-extrabold text-cyan-300 flex items-center gap-2 text-sm">
                  <i class="fa-solid fa-terminal"></i> TREK B \u2014 \u0130T v\u0259 Hesablama Elml\u0259ri \u0130stiqam\u0259ti
                </span>
                <span class="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-200 border border-cyan-500/40 text-[10px] font-bold">\u0130T / Komp\xFCter Elml\u0259ri / Data Science</span>
              </div>
              <p class="text-slate-300 leading-relaxed">
                <strong>H\u0259ft\u0259 2-6 k\xF6rp\xFCs\xFC:</strong> Molekulyar biologiya v\u0259 genetika, fundamental fizika, fiziki v\u0259 struktur kimya (Psi4Education), kemoinformatika (RDKit/TeachOpenCADD), biostatistika (ISCB v3.0) v\u0259 struktur biologiyas\u0131 (PDB/EMBL-EBI).
              </p>
              <p class="text-cyan-200/90 text-[11px]">
                <strong>Ortaq m\u0259rh\u0259l\u0259 rolu:</strong> Alqoritm dizayn\u0131, reproduktiv hesablama pipeline-\u0131, molekulyar simulyasiya, QSAR/ML v\u0259 avtomatla\u015Fd\u0131rma.
              </p>
            </div>
          </div>

          <!-- Interactive Filter Tabs -->
          <div class="flex items-center gap-2 flex-wrap pt-1" role="tablist" aria-label="Sillabus trek filtrl\u0259ri">
            ${[{id:"all",label:"B\xFCt\xFCn 28 H\u0259ft\u0259",icon:"fa-layer-group",count:"28"},{id:"fundamentals",label:"Fundamental F\u0259nl\u0259r & Seminarlar",icon:"fa-atom",count:"6+6"},{id:"bridge",label:"Paralel K\xF6rp\xFC (H\u0259ft\u0259 2-6)",icon:"fa-code-branch",count:"5"},{id:"trek_a",label:"Trek A - T\u0259bi\u0259t Elml\u0259ri",icon:"fa-dna",count:"Bio/Kim/Fiz/Riy"},{id:"trek_b",label:"Trek B - \u0130T / Hesablama",icon:"fa-terminal",count:"\u0130T/CS/DS"},{id:"core",label:"Ortaq N\xFCv\u0259 & Hakaton (7-28)",icon:"fa-people-group",count:"22"},{id:"journal_club",label:"Ayl\u0131q Journal Club",icon:"fa-book-open-reader",count:String(this.getJournalClubSessions().length)}].map(s=>{const e=this.activeView===s.id;return`
                <button type="button" role="tab" aria-selected="${e}"
                  onclick="TwoTrackCurriculumEngine.setView('${s.id}')"
                  class="px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition cursor-pointer ${e?"bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 shadow-md shadow-teal-500/20":"bg-slate-950/80 text-slate-300 border border-slate-800 hover:border-teal-500/40 hover:text-white"}">
                  <i class="fa-solid ${s.icon}"></i>
                  <span>${a(s.label)}</span>
                  <span class="px-1.5 py-0.5 rounded-md text-[10px] font-mono ${e?"bg-slate-950/20 text-slate-950":"bg-slate-800 text-slate-400"}">${a(s.count)}</span>
                </button>
              `}).join("")}
          </div>
        </div>
      `;let l="";this.activeView==="journal_club"?l=this._renderJournalClubView():this.activeView==="fundamentals"?l=this._renderFundamentalsView():l=(this.activeView==="all"?this._renderCompactScopeStrip():"")+this._renderWeeksView();const r=`
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 text-xs">
          <div class="glass-panel p-5 rounded-3xl border border-indigo-500/35 bg-gradient-to-br from-indigo-950/30 to-slate-950/90 space-y-2.5">
            <div class="flex items-center gap-2 text-indigo-300 font-extrabold text-sm">
              <i class="fa-solid fa-snowflake"></i> Q\u0131\u015F \u0130ntensiv M\u0259kt\u0259bi v\u0259 Pulsuz A\xE7\u0131q Seminarlar (Yanvar \u2014 3 G\xFCn, 3 Saat)
            </div>
            <p class="text-slate-300 leading-relaxed">
              H\u0259r iki trekin ortaq intensiv d\xFC\u015F\u0259rg\u0259si: <strong>fundamental fizika, kimya, riyaziyyat, biostatistika, molekulyar biologiya v\u0259 genetika</strong> \xFCzr\u0259 \xF6d\u0259ni\u015Fsiz seminarlar, <strong>Rosalind.info</strong> alqoritm sessiyalar\u0131, <strong>Git / GitHub PR</strong> ax\u0131n\u0131 v\u0259 fiziki laboratoriya t\u0259cr\xFCb\u0259si.
            </p>
            <div class="flex items-center gap-2 flex-wrap pt-1 text-[11px]">
              <span class="px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-200 border border-indigo-500/30 font-semibold">Fundamental F\u0259nl\u0259r Seminar\u0131</span>
              <span class="px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-200 border border-indigo-500/30 font-semibold">Rosalind.info & Git PR</span>
              <span class="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-200 border border-amber-500/30 font-semibold">Paralel Kurs: 12 H\u0259ft\u0259lik Molecular Docking (Leyla Budaqova)</span>
            </div>
          </div>

          <div class="glass-panel p-5 rounded-3xl border border-amber-500/35 bg-gradient-to-br from-amber-950/20 to-slate-950/90 space-y-2.5">
            <div class="flex items-center gap-2 text-amber-300 font-extrabold text-sm">
              <i class="fa-solid fa-award"></i> Vahid CMSS Sertifikat v\u0259 K\xF6n\xFCll\xFC \u0130\u015Ftirak Qaydas\u0131 (Protokol No. 03)
            </div>
            <ul class="space-y-1.5 text-slate-300 leading-relaxed">
              <li><i class="fa-solid fa-check text-emerald-400 mr-1.5"></i> <strong>100% \xD6d\u0259ni\u015Fsiz v\u0259 Qay\u0131bs\u0131z \u0130\u015Ftirak:</strong> M\u0259cburi davamiyy\u0259t, qay\u0131b v\u0259 ya c\u0259rim\u0259 yoxdur; onlayn (BioMeet Pro) v\u0259 fiziki d\u0259rsl\u0259rin materiallar\u0131 b\xFCt\xFCn \xFCzvl\u0259r \xFC\xE7\xFCn a\xE7\u0131q saxlan\u0131l\u0131r.</li>
              <li><i class="fa-solid fa-check text-emerald-400 mr-1.5"></i> <strong>F\u0259rdi Qiym\u0259tl\u0259ndirm\u0259 (0-100 bal):</strong> \xDCzv Kabinetind\u0259 praktiki tap\u015F\u0131r\u0131qlar\u0131n az\u0131 75%-nin u\u011Furla t\u0259hvili (c\xFCt i\u015Fi f\u0259rdi bal\u0131 \u0259v\u0259z etmir).</li>
              <li><i class="fa-solid fa-check text-emerald-400 mr-1.5"></i> <strong>Layih\u0259, Poster v\u0259 Elmi M\u0259qal\u0259 Potensial\u0131:</strong> 26-28-ci h\u0259ft\u0259l\u0259rd\u0259 qar\u0131\u015F\u0131q komanda (Trek A + Trek B) layih\u0259sinin m\xFCdafi\u0259si.</li>
            </ul>
          </div>
        </div>
      `;i.innerHTML=n+l+r}_renderCompactScopeStrip(){return`
        <div class="glass-panel p-5 sm:p-6 rounded-3xl border border-cyan-500/35 bg-gradient-to-r from-slate-950 via-slate-900/95 to-teal-950/30 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider text-cyan-400">Protokol No. 07 | Elmi \u018Fhat\u0259 v\u0259 D\xFCnya Standartlar\u0131</span>
              <h3 class="text-base sm:text-lg font-extrabold text-white mt-0.5">6 \u018Fsas Elmi \u0130stiqam\u0259t + 6 Fundamental F\u0259nn \xFCzr\u0259 Pulsuz T\u0259liml\u0259r</h3>
            </div>
            <button type="button" onclick="TwoTrackCurriculumEngine.setView('fundamentals')"
              class="px-3.5 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 text-xs font-bold transition shrink-0">
              <i class="fa-solid fa-atom mr-1"></i> Fundamental Seminarlar\u0131 Detall\u0131 G\xF6r
            </button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            ${m.map(i=>`
              <div class="p-3.5 rounded-2xl bg-slate-950/85 border border-slate-800 hover:border-teal-500/40 transition space-y-1">
                <div class="flex items-center gap-2 font-extrabold text-white">
                  <i class="fa-solid ${i.icon} text-teal-400"></i>
                  <span>${a(i.title)}</span>
                  <span class="text-[10px] font-mono text-slate-400 font-normal">(${a(i.en)})</span>
                </div>
                <p class="text-[11px] text-slate-300 leading-relaxed">${a(i.desc)}</p>
              </div>
            `).join("")}
          </div>
          <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80 text-[11px]">
            <span class="font-bold text-amber-300 uppercase tracking-wider text-[10px]">Pulsuz Fundamental Seminarlar (Onlayn & Fiziki):</span>
            <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 font-semibold">Fundamental Fizika</span>
            <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 font-semibold">Kimya</span>
            <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 font-semibold">Riyaziyyat</span>
            <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 font-semibold">Biostatistika</span>
            <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 font-semibold">Molekulyar Biologiya</span>
            <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 font-semibold">Genetika</span>
          </div>
        </div>
      `}_renderFundamentalsView(){return`
        <div class="space-y-6">
          <!-- 6 Core Scientific Domains -->
          <div class="glass-panel p-6 sm:p-8 rounded-3xl border border-teal-500/40 bg-slate-950/90 space-y-5">
            <div class="pb-4 border-b border-slate-800">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/40">
                CMSS Elmi Fokus | 6 \u018Fsas \u0130stiqam\u0259t
              </span>
              <h3 class="text-lg sm:text-2xl font-extrabold text-white mt-1.5">C\u0259miyy\u0259timizin 6 \u018Fsas Elmi T\u0259dqiqat v\u0259 T\u0259dris Sah\u0259si</h3>
              <p class="text-xs text-slate-300 mt-1 leading-relaxed">
                CarboxMol Scientific Society (CMSS) t\u0259l\u0259b\u0259l\u0259r, m\u0259zunlar, orta m\u0259kt\u0259b \u015Fagirdl\u0259ri v\u0259 m\xFCst\u0259qil \xF6yr\u0259n\u0259nl\u0259r \xFC\xE7\xFCn a\u015Fa\u011F\u0131dak\u0131 6 \u0259sas elmi istiqam\u0259t \xFCzr\u0259 tam \xF6d\u0259ni\u015Fsiz onlayn v\u0259 fiziki d\u0259rsl\u0259r, seminarlar v\u0259 t\u0259dqiqat layih\u0259l\u0259ri t\u0259\u015Fkil edir.
              </p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              ${m.map((i,t)=>`
                <article class="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-teal-500/45 transition space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <span class="w-9 h-9 rounded-xl bg-teal-500/15 border border-teal-500/35 text-teal-300 flex items-center justify-center text-base">
                      <i class="fa-solid ${i.icon}"></i>
                    </span>
                    <span class="text-[10px] font-mono text-slate-400">0${t+1} | ${a(i.en)}</span>
                  </div>
                  <h4 class="text-sm font-extrabold text-white">${a(i.title)}</h4>
                  <p class="text-slate-300 leading-relaxed">${a(i.desc)}</p>
                </article>
              `).join("")}
            </div>
          </div>

          <!-- 6 Fundamental Science Pillars -->
          <div class="glass-panel p-6 sm:p-8 rounded-3xl border border-amber-500/40 bg-slate-950/90 space-y-5">
            <div class="pb-4 border-b border-slate-800">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40">
                100% Pulsuz A\xE7\u0131q D\u0259rsl\u0259r | Onlayn (BioMeet Pro) v\u0259 Fiziki Seminarlar
              </span>
              <h3 class="text-lg sm:text-2xl font-extrabold text-white mt-1.5">6 Fundamental Elm F\u0259nni \xFCzr\u0259 T\u0259m\u0259l Haz\u0131rl\u0131q Seminarlar\u0131</h3>
              <p class="text-xs text-slate-300 mt-1 leading-relaxed">
                M\xFCasir hesablama v\u0259 struktur elml\u0259rind\u0259 d\u0259rin elmi d\xFC\u015F\xFCnc\u0259 (scientific thinking) formala\u015Fd\u0131rmaq \xFC\xE7\xFCn fundamental t\u0259m\u0259l f\u0259nl\u0259r \xFCzr\u0259 paralel, qay\u0131bs\u0131z v\u0259 tam \xF6d\u0259ni\u015Fsiz seminarlar silsil\u0259si ke\xE7irilir.
              </p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              ${p.map(i=>`
                <article class="p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/45 transition space-y-2.5">
                  <div class="flex items-center justify-between gap-2 flex-wrap">
                    <h4 class="text-sm font-extrabold text-white flex items-center gap-2">
                      <i class="fa-solid ${i.icon} text-amber-400"></i> ${a(i.title)}
                    </h4>
                    <span class="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 text-[10px] font-bold">
                      ${a(i.format)}
                    </span>
                  </div>
                  <p class="text-slate-300 leading-relaxed"><strong>\u018Fsas M\xF6vzular:</strong> ${a(i.topics)}</p>
                  <p class="text-[11px] text-cyan-200/90 pt-1.5 border-t border-slate-800"><strong>Sillabusla \u018Flaq\u0259si:</strong> ${a(i.bridgeLink)}</p>
                </article>
              `).join("")}
            </div>
          </div>

          <!-- Global Curriculum Benchmarks -->
          <div class="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/40 bg-slate-950/90 space-y-4">
            <div class="pb-3 border-b border-slate-800">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                D\xFCnya T\u0259cr\xFCb\u0259si v\u0259 Beyn\u0259lxalq Referanslar
              </span>
              <h3 class="text-base sm:text-xl font-extrabold text-white mt-1.5">Redaksiya 4.0 Sillabusunun \u018Fsasland\u0131\u011F\u0131 6 Beyn\u0259lxalq T\u0259dris Standart\u0131</h3>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              ${c.map(i=>`
                <div class="p-3.5 rounded-2xl bg-slate-900/85 border border-slate-800 space-y-1">
                  <strong class="text-cyan-300 block">${a(i.name)}</strong>
                  <p class="text-slate-300 text-[11px] leading-relaxed">${a(i.scope)}</p>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      `}_renderWeeksView(){let i=d;this.activeView==="bridge"?i=d.filter(r=>r.phase==="bridge"):this.activeView==="core"&&(i=d.filter(r=>r.phase==="core1"||r.phase==="core2"||r.phase==="hackathon"));const t=this.activeView==="trek_a",n=this.activeView==="trek_b";return[{key:"opening",title:"A\xE7\u0131l\u0131\u015F, 6 Elmi Sah\u0259 v\u0259 Diaqnostik Yerl\u0259\u015Fdirm\u0259 (H\u0259ft\u0259 1)",badge:"Ortaq Start",border:"border-teal-500/35"},{key:"bridge",title:"T\u0259m\u0259l K\xF6rp\xFC M\u0259rh\u0259l\u0259si (H\u0259ft\u0259 2-6) \u2014 Paralel Zallar: Trek A / Trek B",badge:"5 H\u0259ft\u0259 Paralel | MolSSI + TeachOpenCADD + Psi4 + ISCB v3.0",border:"border-amber-500/40"},{key:"core1",title:"I Semestr Ortaq N\xFCv\u0259 (H\u0259ft\u0259 7-14) \u2014 Struktur & Hesablama Biologiyas\u0131 v\u0259 Kimyas\u0131",badge:"Alignment | PDB/CarboxMol | AlphaFold 3 | Kvant & MD",border:"border-cyan-500/35"},{key:"core2",title:"II Semestr T\u0259tbiqi Biostatistika, Omics, Kemoinformatika & AI/ML (H\u0259ft\u0259 15-25)",badge:"R/Biostatistika | NGS/TCGA | Kemoinformatika | SBDD | QSAR/ML",border:"border-emerald-500/35"},{key:"hackathon",title:"\u0130lk CMSS Elmi Hakatonu, M\u0259qal\u0259 Haz\u0131rl\u0131\u011F\u0131 & \u0130llik S\u0259rgi (H\u0259ft\u0259 26-28)",badge:"Qar\u0131\u015F\u0131q Komandalar v\u0259 M\xFCdafi\u0259",border:"border-purple-500/35"}].map(r=>{const s=i.filter(e=>e.phase===r.key);return s.length===0?"":`
          <div class="bg-slate-900/65 border ${r.border} rounded-3xl p-5 sm:p-7 space-y-5">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
              <div>
                <span class="text-[10px] font-extrabold uppercase tracking-wider text-teal-300 bg-teal-950/70 px-3 py-1 rounded-full border border-teal-700/50">
                  ${a(r.badge)}
                </span>
                <h3 class="text-lg sm:text-xl font-extrabold text-white mt-2">${a(r.title)}</h3>
              </div>
              <span class="text-xs text-slate-400 font-mono">${s.length} h\u0259ft\u0259</span>
            </div>

            <div class="grid grid-cols-1 gap-4">
              ${s.map(e=>{const v=e.phase==="bridge",x=t||n?"grid-cols-1":"grid-cols-1 md:grid-cols-2";return`
                  <article class="p-4 sm:p-5 rounded-2xl bg-slate-950/85 border border-slate-800 hover:border-teal-500/45 transition space-y-3.5">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <div class="flex items-center gap-2.5 flex-wrap">
                        <span class="px-2.5 py-1 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/40 font-mono font-extrabold text-xs">
                          H\u0259ft\u0259 ${String(e.week).padStart(2,"0")}
                        </span>
                        <h4 class="text-sm sm:text-base font-extrabold text-white">${a(e.title)}</h4>
                      </div>
                      <div class="flex items-center gap-1.5 flex-wrap">
                        ${e.domainTag?`<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/35">${a(e.domainTag)}</span>`:""}
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${v?"bg-amber-500/15 text-amber-300 border border-amber-500/35":"bg-slate-800 text-slate-300 border border-slate-700"}">
                          ${a(e.format)}
                        </span>
                      </div>
                    </div>

                    <div class="grid ${x} gap-3 text-xs">
                      ${n?"":`
                        <div class="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/25 space-y-1.5">
                          <div class="flex items-center justify-between gap-2 flex-wrap">
                            <span class="font-extrabold text-emerald-300 flex items-center gap-1.5">
                              <i class="fa-solid fa-dna text-[11px]"></i> ${a(e.trekA.title)}
                            </span>
                            ${e.trekA.isNew?'<span class="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-extrabold">YEN\u0130 MODUL</span>':""}
                          </div>
                          <p class="text-slate-300 leading-relaxed">${a(e.trekA.desc)}</p>
                          ${e.trekA.practice?`<p class="text-[11px] text-emerald-200/85 pt-1 border-t border-emerald-500/15"><strong>Praktika:</strong> ${a(e.trekA.practice)}</p>`:""}
                        </div>
                      `}

                      ${t?"":`
                        <div class="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/25 space-y-1.5">
                          <div class="flex items-center justify-between gap-2 flex-wrap">
                            <span class="font-extrabold text-cyan-300 flex items-center gap-1.5">
                              <i class="fa-solid fa-terminal text-[11px]"></i> ${a(e.trekB.title)}
                            </span>
                            ${e.trekB.isNew?'<span class="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-extrabold">YEN\u0130 MODUL</span>':""}
                          </div>
                          <p class="text-slate-300 leading-relaxed">${a(e.trekB.desc)}</p>
                          ${e.trekB.practice?`<p class="text-[11px] text-cyan-200/85 pt-1 border-t border-cyan-500/15"><strong>Praktika:</strong> ${a(e.trekB.practice)}</p>`:""}
                        </div>
                      `}
                    </div>

                    <div class="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-slate-900">
                      <div class="flex items-center gap-1.5 flex-wrap">
                        <span class="text-[10px] text-slate-500 uppercase font-bold mr-1">Al\u0259tl\u0259r:</span>
                        ${(e.tools||[]).map(f=>`<span class="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300">${a(f)}</span>`).join("")}
                      </div>
                      ${e.week===4||e.week===22||e.week===24?`
                        <button type="button" onclick="navigateTo('biotools')"
                          class="text-[11px] font-bold text-amber-300 hover:text-amber-200 flex items-center gap-1 transition">
                          <i class="fa-solid fa-flask"></i> SMILES / Kemoinformatika Al\u0259tini A\xE7
                        </button>
                      `:""}
                    </div>
                  </article>
                `}).join("")}
            </div>
          </div>
        `}).join("")}_renderJournalClubView(){return`
        <div class="glass-panel p-6 sm:p-8 rounded-3xl border border-purple-500/40 bg-gradient-to-br from-purple-950/25 via-slate-950/90 to-slate-950/90 space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
            <div>
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-purple-500/20 text-purple-200 border border-purple-500/40">
                CMSS-2026/SK-08 KPI | Ayda \u0259n az\u0131 1 Elmi M\xFCzakir\u0259
              </span>
              <h3 class="text-lg sm:text-2xl font-extrabold text-white mt-1.5">CMSS Journal Club \u2014 Hal-haz\u0131rda Oxunan Elmi M\u0259qal\u0259l\u0259r</h3>
              <p class="text-xs text-slate-300 mt-1">
                Haz\u0131rda CMSS \xFCzvl\u0259ri olaraq elmi m\u0259qal\u0259 oxunu\u015Fu proqram\u0131m\u0131z \xE7\u0259r\xE7iv\u0259sind\u0259 h\u0259l\u0259lik bu 2 \u0259sas elmi m\u0259qal\u0259 \xFCz\u0259rind\u0259 birg\u0259 oxunu\u015F v\u0259 t\u0259hlil apar\u0131r\u0131q (Trek A T\u0259bi\u0259t Elml\u0259ri \u015F\u0259rhi + Trek B \u0130T/Hesablama metodu). Tam PDF-l\u0259ri birba\u015Fa buradan a\xE7\u0131b oxuya bil\u0259rsiniz.
              </p>
            </div>
            <button type="button" onclick="navigateTo('biomeet')"
              class="px-4 py-2.5 rounded-xl bg-purple-600/30 hover:bg-purple-600/45 text-purple-200 border border-purple-400/40 text-xs font-bold flex items-center gap-2 shrink-0 transition">
              <i class="fa-solid fa-video"></i> Journal Club Ota\u011F\u0131na Ke\xE7
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            ${this.getJournalClubSessions().map(t=>`
              <article class="p-4 rounded-2xl bg-slate-950/85 border border-purple-500/25 hover:border-purple-400/50 transition flex flex-col justify-between space-y-3">
                <div class="space-y-2">
                  <div class="flex items-center justify-between gap-2 flex-wrap">
                    <span class="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-200 border border-purple-500/35 text-[10px] font-extrabold">
                      ${a(t.month||t.date)}
                    </span>
                    <span class="text-[11px] font-mono text-amber-300">${a(t.date)} ${t.time?"| "+a(t.time):""}</span>
                  </div>
                  <div class="text-[10px] font-bold uppercase tracking-wider text-cyan-400">${a(t.journal||"Elmi Jurnal")}</div>
                  <h4 class="text-sm font-extrabold text-white leading-snug">${a(t.title)}</h4>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11px]">
                    <div class="p-2 rounded-lg bg-emerald-950/30 border border-emerald-500/20 text-emerald-200">
                      <span class="text-[9px] uppercase font-bold text-emerald-400 block">Trek A (T\u0259bi\u0259t Elml\u0259ri \u015E\u0259rhi)</span>
                      ${a(t.trekAPresenter||"T\u0259yin edilir")}
                    </div>
                    <div class="p-2 rounded-lg bg-cyan-950/30 border border-cyan-500/20 text-cyan-200">
                      <span class="text-[9px] uppercase font-bold text-cyan-400 block">Trek B (Hesablama Metodu)</span>
                      ${a(t.trekBPresenter||"T\u0259yin edilir")}
                    </div>
                  </div>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-900">
                  <span class="px-2 py-0.5 rounded-md text-[10px] font-bold ${t.status==="Ke\xE7irilib"||t.status==="Aktiv Oxunu\u015F"?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/35":"bg-amber-500/15 text-amber-300 border border-amber-500/35"}">${a(t.status||"Aktiv Oxunu\u015F")}</span>
                  <div class="flex items-center gap-2 flex-wrap">
                    ${t.pdfUrl?`
                      <a href="${a(t.pdfUrl)}" target="_blank" rel="noopener noreferrer"
                        class="px-2.5 py-1 rounded-lg bg-rose-950/70 hover:bg-rose-900 text-rose-200 border border-rose-800/80 font-bold text-[11px] flex items-center gap-1 transition">
                        <i class="fa-solid fa-file-pdf text-rose-400"></i> PDF-i A\xE7
                      </a>
                    `:""}
                    ${t.summaryId?`
                      <button type="button" onclick="openReadingPaperSummary('${a(t.summaryId)}')"
                        class="px-2.5 py-1 rounded-lg bg-teal-600/20 hover:bg-teal-600/35 text-teal-200 border border-teal-500/40 font-bold text-[11px] flex items-center gap-1 transition">
                        <i class="fa-solid fa-eye"></i> \u0130cmal
                      </button>
                    `:""}
                    ${t.paperUrl?`
                      <a href="${a(t.paperUrl)}" target="_blank" rel="noopener noreferrer"
                        class="text-purple-300 hover:text-purple-200 font-bold text-[11px] flex items-center gap-1">
                        DOI <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                      </a>
                    `:""}
                  </div>
                </div>
              </article>
            `).join("")}
          </div>
        </div>
      `}}const y=new b;o.TwoTrackCurriculumEngine=y,o.CMSS_TWO_TRACK_WEEKS=d,o.CMSS_DEFAULT_JOURNAL_CLUBS=u,o.CMSS_CORE_DOMAINS=m,o.CMSS_FUNDAMENTAL_SEMINARS=p,o.CMSS_GLOBAL_BENCHMARKS=c})(typeof window<"u"?window:globalThis);
