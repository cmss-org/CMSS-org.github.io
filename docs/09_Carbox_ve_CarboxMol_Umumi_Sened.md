# CARBOXMOL SCIENTIFIC SOCIETY (CMSS) | CMSS-2026/TS-09
## CARBOX və CARBOXMOL — Ümumi Elmi-Texniki Sənəd

> **Əsas Elmi Missiya (Protokol № 09):** CarboxMol Scientific Society (CMSS) hesablama biologiyası, struktur biologiyası, hesablama kimyası, struktur kimyası, bioinformatika və kemoinformatika üzrə orijinal elmi işlər hədəfləyən, real elmi problemləri həll edən açıq elmi alətlər və tətbiqlər (`tools`, `applications`) hazırlayan və elmi kəşflər etmək məqsədilə yaradılmış elmi cəmiyyətdir.

**Sənəd İndeksi:** `CMSS-2026/TS-09` | **Portal:** https://cmss-org.github.io/ | **Status:** Rəsmi İctimai Sənəd

---

| Parametr | Təfərrüat |
| --- | --- |
| Müəlliflər | Süleyman M. Hacızadə (müəllif və baş tərtibatçı) və Prof. Qərib N. Mürşüdov (elmi rəhbərlik və nəzəri metodologiya) |
| Elmi Müəssisələr | Azərbaycan Respublikası Elm və Təhsil Nazirliyi Molekulyar Biologiya İnstitutu (IMB, Bakı); Qərbi Kaspi Universiteti (WCU, Bakı); MRC Molekulyar Biologiya Laboratoriyası (MRC LMB, Kembric, Böyük Britaniya) |
| Platforma Komponentləri | Carbox (carbox-xtal v0.4.5 — riyazi-statistik skrininq, elektron sıxlığı, pKa/pH, kvant simulyasiya və dəqiqləşdirmə mühərriki) + CarboxMol (carboxmol v0.4.5 — 3D WebGL/PWA Studio, yerli iş stansiyası, bioqeyri-üzvi metal/PLI, CXL və GROMACS MD) |
| Rəsmi Portallar | Carbox: project-carbox.github.io | Docs: project-carbox.readthedocs.io | CarboxMol 3D Studio: carboxmol.github.io | Docs: carboxmol.readthedocs.io |
| Lisenziya və Əlaqə | Mozilla Public License 2.0 (MPL-2.0) | suleyman.hacizade1@gmail.com | Üçdilli sənədləşmə: EN / AZ / HE (RTL) |

### 1. Layihənin Elmi Mahiyyəti və Bioloji Problemin Qoyuluşu

Zülal strukturlarında turş amin turşularının — aspartat (Asp: OD1/OD2) və qlutamat (Glu: OE1/OE2) yan zəncirlərinin sərbəst suda ionlaşma sabiti təxminən pKa ≈ 3.9–4.3-dür. Buna görə fizioloji mühitdə (pH 7.4) hər iki karboksil qrupu mənfi yüklü karboksilat (COO-) halında olmalı və qısa məsafədə bir-birini güclü elektrostatik itələməlidir. Buna baxmayaraq, yüksək ayırdetməli kristalloqrafik PDB strukturlarında iki karboksil oksigeninin d(O...O) ≤ 3.00 Å, bəzən isə ≤ 2.55 Å məsafəyə yaxınlaşması müşahidə edilir.

Carbox və CarboxMol platformasının əsas missiyası bu yaxın kontaktlar arasında həqiqi bioloji fenomenləri (anomal protonlaşma və alçaq baryerli hidrogen rabitələri — LBHB) kristalloqrafik artefaktlardan riyazi, statistik, eksperimental elektron sıxlığı və 3D vizual yoxlama yolu ilə dəqiq ayırmaqdır:

| Kateqoriya | Fiziki-Bioloji Mexanizm / Səbəb | Kəmiyyət Meyarı (Carbox Protokolu) |
| --- | --- | --- |
| 1. Alçaq Baryerli Hidrogen Rabitəsi (LBHB) | Qruplardan biri protonlaşır (COOH...COO-); proton iki oksigen arasında demək olar ki, baryersiz paylaşılır. Fermentativ katalizdə (HIV-1 proteaza, endotiapepsin Asp32–Asp215, BACE1) keçid halını stabilləşdirir. | d(O...O) ≤ 2.55 Å, aşağı dielektrikli nüvə (ε_eff ≈ 2–4, d_su > 3.0 Å), yüksək pKa (≥ 8.0), metal yoxdur, occ = 1.00 |
| 2. Qısa Karboksil H-Rabitəsi (SSHB / Adi) | Mikromühit Born desolvasiyası və elektrostatik cütləşmə səbəbilə bir qrup neytral (ASH/GLH) qalır; asimmetrik iki-çuxurlu potensial üzrə sabit hidrogen rabitəsi formalaşır. | 2.55 < d(O...O) ≤ 3.00 Å, təsdiqlənmiş RSCC ≥ 0.85, normal B-faktor (z ≤ 3.0), pKa > pH |
| 3. Metal Körpü Koordinasiyası | İki mənfi yüklü COO- qrupu arasında proton deyil, kation (Zn2+, Mg2+, Ca2+, Fe2+/3+, Mn2+, Na+, K+ və s.) elektrostatik körpü yaradır. | 70 metal növü üzrə d(O...Metal) ≤ 2.80 Å -> Is_Metal_Coordinated = True (protonlaşma kimi qəbul edilmir) |
| 4. Kristalloqrafik Artefaktlar (Yalançı Müsbət) | Bölünmüş alternativ konformer toqquşmaları, nizamsız səth ilmələrinin qeyri-dəqiq koordinatları, aşağı elektron sıxlığı və ya səhv modelləşdirilmiş su/metal atomları. | occ < 1.00, B-faktor kənarlaşması (z > 3.0), zəif elektron sıxlığı (RSCC < 0.85 və ya Z_CC < -3.0), mənfi mFo-DFc piki |

#### Carbox və CarboxMol: 5-Qatlı Vahid Platforma Arxitekturası

İki layihə bir-birini tamamlayan vahid elmi ekosistem təşkil edir: Carbox hesablama, validasiya və kütləvi məlumat mədənçiliyi (data mining) nüvəsidir; CarboxMol isə həmin nəticələrin 3D real-fəza elektron sıxlığı içərisində vizual yoxlanması, redaktəsi, bioqeyri-üzvi təhlili və molekulyar dinamika simulyasiyası mühitidir.

| Qat | Komponent | Əsas Funksiyalar və Texnologiyalar |
| --- | --- | --- |
| Qat 1 | Carbox Analitik Nüvəsi (carbox/) | PDB/mmCIF və lokal fayl skrininqi (d ≤ 3.00 Å), Tukey-IQR B-faktor statistikası, wwPDB/EDS və Gemmi C++ RSCC/Fisher-Z, PROPKA 3.5+ pKa/pH, 70-metal veto, 1D kvant proton ötürülməsi (Morse potensialı), qraf şəbəkə analizi. |
| Qat 2 | CarboxMol 3D İş Masası (carboxmol/) | C++/OpenGL qrafika mühərriki, modulyar plagin paketləri (atomic, graphics, hbonds, metal_geom, mmcif, rest_server), metal koordinasiya çoxüzlüləri, PLI (duz körpüsü, π–π, kation–π), Ramachandran/rotamer, GROMACS MD. |
| Qat 3 | Dəqiqləşdirmə Körpüsü (carbox/refine/) | REFMAC5 xarici məsafə məhdudiyyətləri (exte dist ... alph 2, Barron adaptiv itkisi), Servalcat (Cryo-EM SPA və atomik ayırdetmə, h_add, Fo-Fc proton omit xəritəsi), Phenix .eff eksportu. |
| Qat 4 | Vahid CLI, CXL və MCP (carbox / carboxmol) | Əmr sətri interfeysləri, .cxl kristalloqrafik makro dili, kəsilməyə davamlı --resume checkpoint sistemi (~/.carbox/checkpoints), JSON-RPC əsaslı MCP avtomatlaşdırma körpüsü. |
| Qat 5 | İnteraktiv WebGL & PWA Studio (webapp/) | Quraşdırmasız brauzer və offline PWA (carboxmol.github.io/studio.html): 100,000+ atom (60 FPS), canlı 2mFo-DFc / mFo-DFc izokonturları, trackpad σ-idarəsi, 3D ölçmələr, EN/AZ/HE (RTL) lokalizasiya. |

### 2. Carbox Analitik Mühərriki (v0.4.5): 6-Mərhələli Validasiya Protokolu

Carbox, Prof. Qərib N. Mürşüdovun makromolekulyar kristalloqrafiya prinsiplərinə uyğun olaraq hər bir strukturu və karboksil cütünü 6 ardıcıl elmi süzgəcdən keçirir:

#### Mərhələ 1 və 2: Yüksək Ayırdetməli Həndəsə, Su İqlimi və Əsas Hal Doluluğu

- Ayırdetmə və məsafə meyarları: Standart skrininq Resolution ≤ 2.00 Å olan strukturlarda d(O...O) ≤ 3.00 Å (LBHB rejimi: ≤ 2.55 Å) kontaktlarını KD-Tree fəza indeksləməsi ilə aşkarlayır; --symmetry bayrağı ilə kristal simmetriya kontaktları da yoxlanılır.
- Əsas hal doluluğu (Occupancy = 1.00): Natamam doluluqlu (occ < 1.00) alternativ konformerlər (altloc A/B toqquşmaları) kənarlaşdırılır ki, eyni anda mövcud olmayan atomlar arasında yalançı qısa kontakt yaranmasın.
- Həlledici təcridi və dielektrik mühit: Ən yaxın kristal su molekuluna məsafə (Closest_Water_A) ölçülür. d_water > 3.00 Å olduqda mikromühit Aşağı Dielektrikli Nüvə (Low Dielectric Core, ε_eff ≈ 2–4), əks halda Həllediciyə Açıq (Solvent-Exposed) kimi təsnif olunur.
#### Mərhələ 3: Tukey IQR ilə Təmizlənmiş Polimer B-Faktor Statistikası

Atomun izotrop istilik parametri (B = 8π2<u2>) yüksək olduqca atomun öz yerində olmama / termal nizamsızlıq ehtimalı artır. Klassik standart kənarlaşma (σ_B) bütün atomlar üzərindən xam hesablandıqda strukturun səthindəki 1–2% nizamsız ilmə və ya PEG/bufer HETATM atomları (B = 140–764 Å2) σ_B-ni 5–10 dəfə şişirdir və real outlier-ləri maskalayır (məs., 6QU8-də xam SD_B = 75.06 -> təmizlənmiş 7.99; 3PO0-də xam 48.17 -> 6.32, nəticədə əvvəl gizlənmiş B2 = 68.23 indi z = +7.15 > 3.0 kimi aşkarlanır).

> **B-Faktor Statistikası Düsturları (carbox/validation/criteria.py & analyze.py)**
> 1. Polimer bazası: Yalnız polimer ağır atomları (amin turşusu və nuklein turşusu; H atomları, su və bufer/liqand HETATM-ləri xaric) seçilir.
> 2. Tukey IQR təmizlənməsi: Q1, Q3, IQR = Q3 − Q1 hesablanır və Struct_Mean_B (B) ilə Struct_SD_B (σ_B) yalnız Q1 − 1.5*IQR ≤ B ≤ Q3 + 1.5*IQR əsas paylanması üzərindən tapılır.
> 3. Standartlaşdırma meyarı: z = (B_0 − B) / σ_B. Əgər max(z_1, z_2) > 3.0 olarsa, kontakt Outlier (z > 3.0) kimi işarələnir.

#### Mərhələ 4: Real-Fəza Elektron Sıxlığı (RSCC), Fisher Z-Çevrilməsi və Universal Lokal Fayl Dəstəyi

Koordinat modeli eksperimental elektron sıxlığı ilə üst-üstə düşməlidir. Carbox hər qalıq üçün müşahidə olunan (ρ_obs, 2mFo−DFc) və hesablanmış (ρ_calc) elektron sıxlıqları arasında Pearson Real-Fəza Korrelyasiya Əmsalını (RSCC) hesablayır. RSCC qiymətləri 1.0 həddinə yaxın kəskin əyri (skewed) paylandığından birbaşa orta/SD tətbiq etmək statistik cəhətdən düzgün deyil; buna görə Fisher Z-çevrilməsi aparılır:

> **RSCC, Fisher Z-Çevrilməsi və Fərq Xəritəsi (carbox/density/map_analyzer.py & zeta_analyzer.py)**
> | Pearson RSCC: CC = cov(ρ_obs, ρ_calc) / (σ(ρ_obs) * σ(ρ_calc)) (etibarlılıq həddi: RSCC ≥ 0.85).
> | Fisher Z-çevrilməsi: z = 0.5 * ln((1 + CC') / (1 − CC')) (CC' = clip(CC, −0.9999, 0.9999)). Struktur üzrə Struct_Mean_FisherZ (z) və Struct_SD_FisherZ (σ_z) hesablanaraq Z_CC = (z − z) / σ_z (hədd: Z_CC ≥ −3.0) yoxlanılır.
> | mFo − DFc Fərq Xəritəsi və 1D Profil: O...O oxu boyunca 1D elektron sıxlığı profili çıxarılır; mənfi fərq piki (< −3.0σ) atomun modeldə artıq/səhv olduğunu, müsbət pik (> +3.0σ) isə yüksək ayırdetmədə paylaşılan proton və ya modelləşdirilməmiş metal ehtimalını göstərir. zeta_analyzer.py əlavə olaraq metal/liqand mövqeləri üçün həlledici maskalı Zeta-score hesablayır.
> | Universal Lokal (Qeyri-PDB) Dəstək: Deposited PDB kodları üçün wwPDB/EDS validasiya XML-ləri avtomatik yüklənir. Yayımlanmamış yerli fayllar üçün isə Carbox .cif, .mmcif, .pdb, .ent, .bcif (.gz) fayllarını yerli .mtz (həm fazalı FWT/PHWT+DELFWT/PHDELWT, həm də fazasız xam FP/I refleksiyaları — Gemmi C++ IT92 DensityCalculatorX ilə avtomatik model-fazalı 2Fo-Fc/Fo-Fc xəritə sintezi), -sf.cif (CifToMtz) və ya .ccp4/.mrc/.map xəritələri ilə birbaşa emal edir və eyni qovluqdakı qonşu .mtz/.ccp4 fayllarını avtomatik aşkarlayır.

#### Mərhələ 5: 70-Metal Veto Filtrlənməsi və PROPKA 3.5+ pKa / pH Termodinamikası

- Metal koordinasiya filtri (metal_coordination.py): 70 müxtəlif metal kationunu (keçid, qələvi-torpaq, qələvi və lantanid ionları) 2.80 Å radiusunda yoxlayır, monodentat, bidentat və körpü (bridging) koordinasiyasını təsnif edir (Nearest_Metal, Nearest_Metal_Dist_A, Is_Metal_Coordinated).
- PROPKA 3.5+ və pH konteksti (pka_analyzer.py): Rəsmi PROPKA 3.5.1 mühərriki (və qeyri-standart/natamam qalıqlarda Carbox Native Fallback) hər iki qalığın lokal pKa dəyərini hesablayır və həm fizioloji pH 7.4, həm də kristallaşma Crystal_pH ilə müqayisə edir. Bu, həqiqi fizioloji protonlaşmanı yalnız turş kristal buferində (pH 4.0–5.0) baş verən protonlaşmadan ayırmağa imkan verir.
> **Henderson–Hasselbalch Termodinamikası və Elmi Sərhəd Standartı**
> | Termodinamik fərq (nisbət deyil!): pKa və pH loqarifmik şkalalar olduğuna görə sərbəst enerji yalnız fərqdən asılıdır: ΔG_prot = −2.303*RT*(pKa − pH) ≈ −1.364*(pKa − pH) kcal/mol (298 K). Hər +1.0 vahid fərq tarazlığı 10 dəfə protonlaşma xeyrinə sürüşdürür.
> | Protonlaşma faizi (Pct): Protonated_Pct = 100 / (1 + 10^(pH − pKa)). pKa − pH fərqi mənfi/aşağı olduqda protonlaşma ehtimalı kəskin düşür; pKa > pH olduqda isə yüksəlir (real basdırılmış karboksillərdə NMR ilə təsdiqlənmiş pKa 8.5–12.0-a çatır, məs. bakteriyorodopsin Asp96 ≈ 11.5–12.0).
> | Real elmi təqdimat qaydası (format_protonated_pct): Termodinamikada T > 0 K olduqda Boltzmann paylanması ciddi olaraq (0, 1) açıq intervalındadır və PROPKA-nın ±0.8–1.0 pKa xətası var. Buna görə Biochemistry, JCTC və Acta Cryst. D standartına uyğun olaraq heç vaxt 100.0 və ya 0.0 yazılmır: ≥ 99.95% üçün >99.9, ≤ 0.05% üçün <0.1 qeyd olunur.
> | PROPKA metal-klaster artefaktı qeydi: Ekranlaşdırılmamış çoxnüvəli metal klasterlərində (məs. 9VY4 lantanid YB/NA klasterində +27.95 və ya 8APZ ZN/FE mərkəzində −18.57) PROPKA 3 xətti cütləşmə ekstrapolyasiyası səbəbilə qeyri-fiziki həddən kənar qiymətlər verə bilir; məhz buna görə metal klasterləri Is_Metal_Coordinated sütunu ilə ayrılır.

#### Mərhələ 6: 1D Kvant Proton Ötürülməsi və REFMAC5 / Servalcat / Phenix Dəqiqləşdirməsi

- Qoşalaşmış Morse Potensialı (simulation/proton_transfer.py): Donor və akseptor oksigenləri boyunca 1D potensial enerji səthini (PES) modelləşdirir; düzünə (forward), əksinə — "əks ağız" (reverse) və ikiistiqamətli (bidirectional) proton ötürülməsinin baryer enerjisini (kcal/mol), tunellənmə ehtimalını və H-rabitəsi rejimini (tək-çuxurlu / LBHB / asimmetrik iki-çuxurlu) hesablayır.
- REFMAC5, Servalcat və Phenix (refine/refinement_engine.py): Standart kristalloqrafik lüğətlər iki karboksil oksigenini bərabər deprotonlaşmış (C–O = 1.25 Å) qəbul etdiyindən real protonlaşmış karboksilin asimmetriyasını pozur. Carbox avtomatik olaraq neytral ASH/GLH (C=O ≈ 1.21 Å, C–OH ≈ 1.31 Å) asimmetrik məhdudiyyətləri, REFMAC5 üçün Barron adaptiv itkili (exte dist ... alph 2) xarici məsafə qaydaları, Servalcat üçün açıq hidrogen (h_add) və Fo-Fc proton omit xəritəsi konfiqurasiyaları və Phenix .eff faylları yaradır.
### 3. Carbox Təmiz 32 Sütunlu CSV Sxemi (OUTPUT_FIELDS) və PDB Skrininq Bazası

Prof. Qərib Mürşüdovun rəyinə uyğun olaraq bütün artıq və təkrarlanan sütunlar (PairType, Category, Delta_B, B_Ratio, Max_Bz, RSCC_Min, RSRZ_Max, Is_Buried, Is_Ultra_Short) aradan qaldırılmış, əvəzində Tukey-təmizlənmiş Struct_SD_B, Fisher-Z göstəriciləri (FisherZ_Res1/2, Struct_Mean_FisherZ, Struct_SD_FisherZ) və yalnız 1-ci sətirdə qeyd olunan pKa_Engine (format_csv_records()) ilə tam 32 sütunlu standart qəbul edilmişdir:

| Qrup | Sütunlar (Cəmi 32) | Elmi Mənası və Hesablanma Qaydası |
| --- | --- | --- |
| Struktur və Həndəsə (7) | PDB, Resolution, Crystal_pH, Occupancy, Res1, Res2, Distance_A | Giriş kodu/fayl adı, ayırdetmə (Å), kristallaşma pH-ı, doluluq (1.00), qalıq-atom identifikatorları (Chain_Seq_Res_Atom) və Evklid d(O...O) məsafəsi (Å). |
| B-Faktor Statistikası (5) | B1_iso, B2_iso, Struct_Mean_B, Struct_SD_B, B_Quality | İki oksigenin izotrop B-faktorları, Tukey-IQR təmizlənmiş polimer orta (B) və standart kənarlaşması (σ_B), z > 3.0 əsasında keyfiyyət hökmü (Good / Acceptable / Outlier). |
| Elektron Sıxlığı və Fisher-Z (7) | RSCC_Res1, RSCC_Res2, FisherZ_Res1, FisherZ_Res2, Struct_Mean_FisherZ, Struct_SD_FisherZ, Density_Status | Hər iki qalıq üçün Pearson RSCC, onların Fisher Z-çevrilməsi (0.5*ln((1+CC')/(1−CC'))), struktur üzrə Fisher-Z orta və SD qiymətləri, yekun sıxlıq statusu (wwPDB/EDS və ya lokal MTZ/CCP4). |
| Su və Metal Konteksti (5) | Closest_Water_A, Environment, Nearest_Metal, Nearest_Metal_Dist_A, Is_Metal_Coordinated | Ən yaxın kristal suya məsafə (Å), dielektrik mühit (Low Dielectric Core vs Solvent-Exposed), ən yaxın metal növü, məsafəsi və ≤ 2.80 Å metal koordinasiya bayrağı. |
| pKa / pH Termodinamikası (8) | pKa_Res1, pKa_Res2, pKa_Max, pKa_Engine, Protonated_Pct_pH74, Protonated_Pct_Crystal_pH, pKa_Assessment, Protonation_Verdict | PROPKA 3.5.1 fərdi və maksimal pKa qiymətləri; mühərrik adı cədvəldə yalnız 1 dəfə (istisna fallback sətirləri xaric) yazılır; pH 7.4 və Crystal_pH üçün >99.9 / <0.1 sərhədli protonlaşma faizi və yekun hökm. |

Hazır PDB Skrininq Verilənləri (d_res ≤ 2.00 Å, d ≤ 3.00 Å, 21,776 PDB strukturu): Desktop-da saxlanılan iki əsas cədvəlin fərqi: carbox_ASP_GLU_only_2A_3A_density_verified.csv (52,615 sətir) yalnız standart zülal yan zəncirləri (Asp–Asp, Glu–Glu, Asp–Glu) arasında olan kontaktları əhatə edir; carbox_ALL_carboxyls_2A_3A_density_verified.csv (53,956 sətir) isə buna əlavə olaraq C-terminal karboksilatlarını və karboksil qrupu daşıyan liqand/kofaktor kontaktlarını (+1,341 cüt) da daxil edir. Hər iki cədvəl tam Tukey-IQR Struct_SD_B (median 6.26 Å2) və elmi >99.9/<0.1 faiz standartına uyğun yenilənmişdir.

### 4. CarboxMol 3D Kristalloqrafiya İş Masası və Studio (v0.4.5)

CarboxMol, Carbox analitik mühərrikinin nəticələrini birbaşa üçölçülü (3D) eksperimental elektron sıxlığı xəritələri daxilində araşdırmaq, atom modellərini real fəzada redaktə etmək, metal koordinasiyasını və zülal–liqand qarşılıqlı təsirlərini analiz etmək, eləcə də GROMACS molekulyar dinamika simulyasiyalarını işə salmaq üçün yaradılmış universal kristalloqrafiya iş masasıdır.

| CarboxMol Alt-Sistemi | Əsas İmkanlar və Texniki Xüsusiyyətlər |
| --- | --- |
| İnteraktiv WebGL Studio & Offline PWA / (carboxmol.github.io/studio.html) | | 100,000+ atomun 60 FPS sürətlə aparat-təminatlı WebGL 3D renderi (Cartoon, Sticks, CPK sferaları, həlledici səthləri). /  | İstənilən PDB kodu daxil edildikdə 2mFo-DFc (mavi) və mFo-DFc (yaşıl/qırmızı) elektron sıxlığı izokonturlarının avtomatik yüklənməsi. /  | Trackpad iki-barmaq şaquli sürüşdürmə və ya mouse çarxı ilə canlı σ-kontur səviyyəsinin tənzimlənməsi (HUD göstəricisi ilə). /  | Seçilmiş qalıq ətrafında real-fəza xəritə kəsilməsi (carving) və WebGL-də ikili CCP4 Mode 0 dekompressiya korreksiyası. /  | İnteraktiv 3D atom seçimi: məsafələr, rabitə bucaqları və dihedral/torsion bucaqlarının kəsik xətlərlə canlı göstərilməsi. /  | macOS, Linux, Windows, iPadOS və Android üçün quraşdırıla bilən offline PWA; tam üçdilli interfeys: İngilis (EN), Azərbaycan (AZ) və İvrit (HE, nativ dir="rtl"). |
| Yerli Masaüstü Mühərrik və HTTP Server / (carboxmol/ & server.py) | | C++/OpenGL qrafika mühərriki və modulyar plagin paketləri (atomic, graphics, hbonds, metal_geom, mmcif, rest_server). /  | İyerarxik yaddaş-optimal məlumat modeli: Structure -> Model -> Chain -> Residue -> Atom (koordinat, B-faktor, occupancy, element). /  | Yerli iş stansiyasında böyük qeyri-PDB koordinat və CCP4/MTZ fayllarını brauzer Studiosuna ötürən müstəqil server.py demonu. |
| Bioqeyri-üzvi Metal Koordinasiyası / (carboxmol/metal/, metal_coord/) | | Keçid və ikivalentli metal ionlarının (Zn2+, Mg2+, Ca2+, Fe2+/3+, Mn2+, Cu2+) 4-qat (tetraedral, kvadrat-planar) və 6-qat (oktaedral) koordinasiya çoxüzlülərinin avtomatik tanınması, həndəsi requlyarizasiyası və yalançı LBHB artefaktlarının süzülməsi. |
| Zülal–Liqand Təsirləri (PLI) və Stereokimya | | Duz körpüləri, π–π stekinq, kation–π və H-rabitəsi şəbəkələrinin kəmiyyət barmaq izi analizi (carboxmol pli). /  | Tam stereokimyəvi validasiya (carboxmol validate): Ramachandran diaqramları, rotamerlər, sterik toqquşmalar (clashscore). /  | pH-həssas protonlaşma redaktəsi (editing.py): Carbox pKa mühərriki ilə seçilmiş pH-da hidrogenlərin avtomatik əlavəsi və real-fəza torsion/rabitə requlyarizasiyası (carboxmol refine). |
| GROMACS Molekulyar Dinamika Paketi | | Topologiya generasiyası, su qutusunda solvasiya, əks-ionlarla neytrallaşdırma, enerjinin minimallaşdırılması, NVT/NPT tarazlaşdırılması və istehsalat MD simulyasiyaları üçün avtomatlaşdırılmış boru xətti. |
| CXL Makro Dili və MCP Agent Körpüsü | | Təkrarolunan kristalloqrafiya iş axınları üçün xüsusi CarboxMol Kristalloqrafik Dili (.cxl) interpretatoru. /  | carboxmol/mcp/ modulu: JSON-RPC əsaslı Model Context Protocol (MCP) körpüsü vasitəsilə xarici alətlər və AI agentləri üçün proqramatik giriş. |

### 5. Modul Strukturu, Quraşdırma, CLI Əmrləri və Python API

#### Carbox Paketinin Əsas Modulları (carbox/)

| Modul | Vəzifəsi |
| --- | --- |
| analysis/ | analyze.py (əsas karboksil kontakt analizatoru), pka_analyzer.py (PROPKA 3.5+ & format_protonated_pct), atomic_validator.py, stereochemistry.py, ligands.py |
| cif/ & pdb/ | parser.py (universal .cif/.pdb/.bcif/.gz oxuyucu), fetch.py (RCSB/PDBe/wwPDB EDS avtomatik endirmə və lokal kəş) |
| density/ | map_analyzer.py (wwPDB XML, lokal .mtz FWT/PHWT və xam FP/I Gemmi C++ DensityCalculatorX, -sf.cif, .ccp4/.mrc, mFo-DFc fərq xəritəsi, 1D profil), zeta_analyzer.py (Zeta-score & Fisher-Z) |
| validation/ | criteria.py (Tukey-IQR polimer B-faktor statistikası və z > 3 auditi), metal_coordination.py (70 metal), protonation_evaluator.py, suspicious_atom.py |
| simulation/ & refine/ | proton_transfer.py (1D qoşalaşmış Morse potensialı, düzünə/əks-ağız/ikiistiqamətli tunellənmə), refinement_engine.py & runner.py (REFMAC5, Servalcat, Phenix) |
| stages/ & pipeline/ | 6 mərhələli validasiya icraçıları (stage1–stage6), screening.py (kütləvi paralel skrininq), cli/checkpoint.py (kəsilməyə davamlı --resume) |
| graph/, plots/, service/ | Qraf-nəzəri H-rabitəsi şəbəkə analizi (builder, centrality, community, cycles, paths), qrafik vizuallaşdırma, REST/xidmət API və eksport modulları |

Quraşdırma və Gündəlik CLI İstifadəsi

> **# 1. Quraşdırma (PyPI və ya GitHub mənbə kodundan)**
> pip install carbox-xtal                                      # Carbox riyazi validasiya mühərriki
> pip install carboxmol                                        # CarboxMol 3D iş masası
> # və ya birbaşa GitHub-dan:
> pip install git+https://github.com/project-carbox/carbox.git
> pip install git+https://github.com/carboxmol/carboxmol.git
> # 2. Carbox CLI — Deposited PDB və yayımlanmamış lokal fayllar
> carbox analyze 8JZ8 -o 8jz8_results.csv                      # RCSB PDB + avtomatik wwPDB/EDS RSCC & Fisher-Z
> carbox analyze my_enzyme.cif --mtz my_enzyme.mtz -o out.csv  # Lokal .cif/.pdb + .mtz (FWT/PHWT və ya xam FP/I)
> carbox analyze my_enzyme.cif -o out.csv                      # Qonşu .mtz / -sf.cif / .ccp4 faylının avtomatik tapılması
> carbox analyze my_enzyme.pdb.gz --map 2fofc.ccp4 --diffmap fofc.ccp4 -o out.csv
> carbox analyze my_enzyme.cif --sf my_enzyme-sf.cif -o out.csv
> carbox analyze ./unpublished_crystals/ -o local_survey.csv   # Bütün qovluğun kütləvi analizi
> carbox analyze --all --resolution 2.0 --max-distance 3.0 --threads 8 --resume -o pdb_survey.csv
> carbox validate -p 4LGN --atom "A:25:OD2" --out-restraints 4lgn_restraints.txt
> carbox refine 8JZ8                                           # REFMAC5 / Servalcat asimmetrik məhdudiyyət dəqiqləşdirməsi
> carbox view 8JZ8                                             # Birbaşa CarboxMol 3D Studio-da açmaq
> # 3. CarboxMol CLI — 3D Studio, Validasiya, Metal, PLI və CXL Makro
> carboxmol 4LGN                                               # 3D WebGL Studio-nu 4LGN strukturu ilə açmaq
> carboxmol validate struktur.cif                              # Ramachandran, rotamer və sterik toqquşma auditi
> carboxmol metal struktur.cif                                 # Bioqeyri-üzvi metal koordinasiya çoxüzlüləri
> carboxmol pli struktur.cif                                   # Duz körpüsü, pi-pi və kation-pi təsirləri
> carboxmol refine struktur.cif                                # Real-fəza həndəsi requlyarizasiya
> carboxmol --script workflow.cxl                              # Təkrarolunan .cxl makro icrası
> python3 server.py                                            # Yerli CarboxMol iş stansiyası serveri

Python API Nümunəsi (Lokal CIF+MTZ Analizi, Təmiz CSV və Kvant Proton Ötürülməsi)

> **import csv**
> from carbox import analyze_structure, OUTPUT_FIELDS, format_csv_records
> from carbox.simulation.proton_transfer import simulate_proton_transfer
> # 1. İstənilən yayımlanmamış .cif/.pdb + .mtz faylını təhlil edib 32 sütunlu CSV yazmaq
> records = analyze_structure("my_enzyme.cif", mtz_path="my_enzyme.mtz")
> with open("results.csv", "w", newline="", encoding="utf-8") as fh:
> writer = csv.DictWriter(fh, fieldnames=OUTPUT_FIELDS, extrasaction="ignore")
> writer.writeheader()
> writer.writerows(format_csv_records(records))  # pKa_Engine yalnız 1-ci sətirdə yazılır
> # 2. 1D qoşalaşmış Morse potensialı ilə proton ötürülməsi (düzünə və əks-ağız)
> res = simulate_proton_transfer(
> coord1=(10.12, 14.50, 22.30), coord2=(10.12, 14.50, 24.75),
> donor_label="Asp25:OD2", acceptor_label="Glu102:OE2", direction="bidirectional"
> )
> print(res.barrier_height_kcal, res.tunneling_probability, res.hbond_regime)

### 6. Rəsmi Resurslar, Müəlliflik və Elmi İstinad

| Resurs | Ünvan (URL) | Məzmun |
| --- | --- | --- |
| Carbox Veb Portalı | https://project-carbox.github.io/ | Layihə icmalı, 4/6 mərhələli metodologiya, CLI sənədləri, Sphinx manualı, sitat məlumatları. |
| Carbox Read the Docs | https://project-carbox.readthedocs.io/en/latest/ | Üçdilli (EN/AZ/HE) tam texniki sənədləşmə, Master Manual və Kristalloqrafik Validasiya Memorandumu. |
| CarboxMol 3D Studio | https://carboxmol.github.io/studio.html | Quraşdırmasız WebGL/PWA 3D kristalloqrafiya iş masası və canlı elektron sıxlığı izokonturları. |
| CarboxMol Read the Docs | https://carboxmol.readthedocs.io/en/latest/ | 3D iş masası, elektron sıxlığı xəritələri, CXL makro dili, GROMACS MD və Python API sənədləri. |
| GitHub Repozitoriyaları | github.com/project-carbox/carbox / github.com/carboxmol/carboxmol | Açıq mənbə kodu (MPL-2.0), avtomatlaşdırılmış test paketi (Carbox: 197 unit test), buraxılış tarixçəsi. |

> **Elmi Məqalələrdə İstinad (Citation) və Müəlliflik Hüququ**
> Hajizadeh, S. M. & Murshudov, G. N. (2026). Carbox & CarboxMol: Macromolecular Coordinate, Electron Density Validation, Anomalous Carboxyl Protonation, and 3D Crystallographic Refinement Platform (v0.4.5). Institute of Molecular Biology (Ministry of Science and Education of the Republic of Azerbaijan) & Western Caspian University, Baku, Azerbaijan; MRC Laboratory of Molecular Biology, Cambridge, UK. License: Mozilla Public License 2.0 (MPL-2.0).

---

**CarboxMol Scientific Society (CMSS) — Kollektiv Koordinatorlar Şurası**  
Təsisçi (Yaradıcı), Koordinator və Sistem İdarəçisi: Süleyman Mehdi oğlu Hacızadə | Elm və Tədris Koordinatorları: Fatimə Piriyeva, Aydan Qasımzadə | Təşkilat və Media Koordinatorları: Məsumə Dumanlı, Cavidan Həsənov  
Portal: https://cmss-org.github.io/ | E-poçt: suleyman.hacizade1@gmail.com | suleyman.hacizade.232bioing@wcu.edu.az
