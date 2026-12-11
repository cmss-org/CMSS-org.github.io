(function(s){"use strict";function f(w){return String(w??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const S=[{id:"q1",domain:"bio",text:"1. Molekulyar biologiyada \xABM\u0259rk\u0259zi Doqma\xBB (Central Dogma) genetik informasiyan\u0131n \u0259sas ax\u0131n\u0131n\u0131 nec\u0259 t\u0259svir edir?",options:["Z\xFClal \u2192 RNT \u2192 DNT","DNT \u2192 RNT \u2192 Z\xFClal","RNT \u2192 Lipid \u2192 DNT","Amin tur\u015Fusu \u2192 Nukleotid \u2192 RNT"],correct:1},{id:"q2",domain:"bio",text:"2. Genetik kodda 1 amin tur\u015Fusu mRNT \xFCz\u0259rind\u0259 ne\xE7\u0259 ard\u0131c\u0131l nukleotidd\u0259n ibar\u0259t kodonla \u015Fifr\u0259l\u0259nir?",options:["1 nukleotid","2 nukleotid","3 nukleotid","4 nukleotid"],correct:2},{id:"q3",domain:"bio",text:"3. Z\xFClallar\u0131n eksperimental 3D atom koordinatlar\u0131n\u0131 (X, Y, Z) saxlayan \u0259sas struktur fayl standartlar\u0131 hans\u0131lard\u0131r?",options:["FASTQ v\u0259 SAM","PDB v\u0259 mmCIF","BED v\u0259 VCF","CSV v\u0259 JSON"],correct:1},{id:"q4",domain:"bio",text:"4. Keminformatikada SMILES (m\u0259s: CC(=O)Oc1ccccc1C(=O)O) n\u0259yi ifad\u0259 edir?",options:["Z\xFClal\u0131n amin tur\u015Fusu ard\u0131c\u0131ll\u0131\u011F\u0131n\u0131","Ki\xE7ik kimy\u0259vi molekulun qurulu\u015Funu standart m\u0259tn s\u0259tri kimi","RNA-Seq ekspressiya matrisini","Filogenetik a\u011Fac\u0131n \u015Fax\u0259 uzunluqlar\u0131n\u0131"],correct:1},{id:"q5",domain:"bio",text:"5. Molekulyar dokinqd\u0259 (AutoDock Vina) iki liqand\u0131n ba\u011Flanma enerjisi \u0394G = -9.4 kcal/mol v\u0259 \u0394G = -5.2 kcal/mol \xE7\u0131x\u0131b. Hans\u0131 daha g\xFCcl\xFC ba\u011Flanma affinliyini g\xF6st\u0259rir?",options:["-5.2 kcal/mol (daha b\xF6y\xFCk r\u0259q\u0259m oldu\u011Fu \xFC\xE7\xFCn)","-9.4 kcal/mol (daha m\u0259nfi \u0394G daha stabil kompleks dem\u0259kdir)","H\u0259r ikisi eyni affinliy\u0259 malikdir","\u0394G yaln\u0131z m\xFCsb\u0259t olduqda ba\u011Flanma ba\u015F verir"],correct:1},{id:"q6",domain:"code",text:"6. Linux / Bash terminal\u0131nda b\xF6y\xFCk bir FASTA fayl\u0131n\u0131n i\xE7ind\u0259n \xAB>\xBB il\u0259 ba\u015Flayan b\xFCt\xFCn ba\u015Fl\u0131q s\u0259tirl\u0259rini s\xFCzm\u0259k \xFC\xE7\xFCn hans\u0131 \u0259mr i\u015Fl\u0259dilir?",options:["mkdir",'grep "^>" file.fasta',"chmod +x","cd .."],correct:1},{id:"q7",domain:"code",text:'7. Python-da seq = "ATGCGCTA" veril\u0259rs\u0259, seq.count("G") + seq.count("C") ifad\u0259sinin n\u0259tic\u0259si n\u0259 olar?',options:["2","4","6","8"],correct:1},{id:"q8",domain:"code",text:"8. Python-da milyonlarla gen ID-si \xFCzr\u0259 O(1) s\xFCr\u0259tli axtar\u0131\u015F v\u0259 a\xE7ar-d\u0259y\u0259r (key-value) saxlamaq \xFC\xE7\xFCn \u0259n uy\u011Fun m\u0259lumat strukturu hans\u0131d\u0131r?",options:["dict (l\xFC\u011F\u0259t / hash map)","sad\u0259 string","int","float"],correct:0},{id:"q9",domain:"code",text:"9. Standart FASTA ard\u0131c\u0131ll\u0131q fayl\u0131nda h\u0259r bir yeni gen/z\xFClal qeydinin ba\u015Fl\u0131q (header) s\u0259tri hans\u0131 simvolla ba\u015Flay\u0131r?",options:["#","@",">","$"],correct:2},{id:"q10",domain:"code",text:"10. Komanda layih\u0259sind\u0259 (Git / GitHub) yeni analiz skriptini \u0259sas (main) kodu pozmadan paralel haz\u0131rlamaq \xFC\xE7\xFCn n\u0259 yarad\u0131l\u0131r?",options:["Yeni branch (budaq)","Yeni zip arxivi","Ekran g\xF6r\xFCnt\xFCs\xFC","PDF fayl\u0131"],correct:0}],y={trek_a:{id:"trek_a",shortLabel:"Trek A",title:"Trek A \u2014 Sah\u0259 \u018Fsaslar\u0131",subtitle:"Biologiya / Kimya / Sah\u0259 M\xFC\u0259lliml\u0259ri Profili",bridgeSummary:"H\u0259ft\u0259 2\u20136: Linux/Bash, Python 3, Biopython, FASTA/FASTQ v\u0259 Ensembl/UniProt.",podRole:"Bioloji sual\u0131n qoyulmas\u0131, eksperimental dizayn v\u0259 n\u0259tic\u0259l\u0259rin elmi \u015F\u0259rhi",roomId:"trek-a-bio",roomName:"Trek A \u2014 Sah\u0259 \u018Fsaslar\u0131 Zal\u0131",badgeCls:"bg-emerald-500/20 text-emerald-300 border-emerald-500/40",icon:"fa-dna"},trek_b:{id:"trek_b",shortLabel:"Trek B",title:"Trek B \u2014 Hesablama \u018Fsaslar\u0131",subtitle:"\u0130T / Komp\xFCter Elml\u0259ri / M\xFCh\u0259ndislik Profili",bridgeSummary:"H\u0259ft\u0259 2\u20136: \u2605 Molekulyar Biologiya, \u2605 Kimya/Keminformatika (RDKit), \u2605 S\xFCr\u0259tl\u0259ndirilmi\u015F Biopython, \u2605 Struktur Biologiyas\u0131.",podRole:"Alqoritm, reproduktiv kod pipeline-\u0131, avtomatla\u015Fd\u0131rma v\u0259 ML/dokinq skriptl\u0259ri",roomId:"trek-b-it",roomName:"Trek B \u2014 Hesablama \u018Fsaslar\u0131 Zal\u0131",badgeCls:"bg-cyan-500/20 text-cyan-300 border-cyan-500/40",icon:"fa-terminal"}};class q{constructor(){this._quizOpen=!1,this._answers={}}getTrackMeta(t){return y[t]||null}getTrackBadgeHtml(t,e=!1){const l=y[t];return l?e?`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${l.badgeCls}"><i class="fa-solid ${l.icon} text-[9px]"></i> ${f(l.shortLabel)}</span>`:`<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${l.badgeCls}"><i class="fa-solid ${l.icon} text-[10px]"></i> ${f(l.title)}</span>`:""}inferAdvisoryTrack(t,e){const l=`${t&&t.faculty||""} ${t&&t.major||""} ${e&&e.major||""}`.toLowerCase(),a=`${e&&e.programmingSkill||t&&t.programmingSkill||""}`.toLowerCase(),i=/(komp[üu]ter|informasiya|\bit\b|proqram|software|data|riyaz|m[üu]h[əe]ndis|cyber|kiber|computer|information)/i.test(l)&&!/bio/.test(l),n=a.includes("orta")||a.includes("y\xFCks\u0259k")||a.includes("ir\u0259li")||a.includes("advanced");return i||n?"trek_b":"trek_a"}getSwitchWindowStatus(t){if(!t||!t.trackAssignedAt)return{canSwitch:!0,daysLeft:14};const e=Date.parse(t.trackAssignedAt);if(!Number.isFinite(e))return{canSwitch:!0,daysLeft:14};const l=(Date.now()-e)/(1e3*60*60*24),a=Math.max(0,Math.ceil(14-l));return{canSwitch:l<=14,daysLeft:a}}computeCertificateMetrics(t){const e=typeof s.getClubData=="function"?s.getClubData():{},l=Array.isArray(e.tasks)?e.tasks:[],a=c=>String(c||"").trim().toLowerCase().replace(/^@/,""),i=a(t&&t.id),n=a(t&&t.username),o=a(t&&t.email),g=a(t&&t.fullName),u=t&&t.track||"",x=l.filter(c=>!c||!(!c.assignedTo||c.assignedTo==="all"||i&&a(c.assignedTo)===i||n&&(a(c.assignedTo)===n||a(c.assignedToUsername)===n)||o&&a(c.assignedTo)===o)?!1:!c.trackScope||c.trackScope==="all"||!u?!0:c.trackScope===u);let d=0,p=[];x.forEach(c=>{const v=(Array.isArray(c.submissions)?c.submissions:[]).find(b=>b&&(i&&b.memberId&&a(b.memberId)===i||n&&b.studentUsername&&a(b.studentUsername)===n||o&&b.studentEmail&&a(b.studentEmail)===o||g&&b.studentName&&a(b.studentName)===g));if(v){d++;const b=Number(v.grade);v.grade!==void 0&&v.grade!==null&&v.grade!==""&&Number.isFinite(b)&&p.push(b)}});const k=x.length,h=k>0?Math.round(d/k*100):0,m=p.length>0?Math.round(p.reduce((c,A)=>c+A,0)/p.length):null,r=Number.isFinite(Number(t&&t.attendancePct))?Math.min(100,Math.max(0,Number(t.attendancePct))):null,T=t&&t.hackathonStatus||"Planla\u015Fd\u0131r\u0131l\u0131b (H\u0259ft\u0259 26\u201328)";return{totalTasks:k,submittedCount:d,submissionPct:h,gradedCount:p.length,avgGrade:m,attendancePct:r,hackathonStatus:T}}openQuiz(){this._quizOpen=!0,this._answers={},this.renderPanel();const t=document.getElementById("cmssDiagnosticQuizBox");t&&t.scrollIntoView({behavior:"smooth",block:"nearest"})}closeQuiz(){this._quizOpen=!1,this.renderPanel()}selectOption(t,e){this._answers[t]=Number(e)}submitQuiz(t){t&&t.preventDefault();const e=S.filter(o=>this._answers[o.id]===void 0);if(e.length>0){typeof s.showToast=="function"&&s.showToast(`Z\u0259hm\u0259t olmasa b\xFCt\xFCn 10 sual\u0131 cavabland\u0131r\u0131n (${e.length} sual bo\u015F qal\u0131b).`,"warning");return}let l=0,a=0;S.forEach(o=>{this._answers[o.id]===o.correct&&(o.domain==="bio"?l++:a++)});const i=a>l?"trek_b":"trek_a",n={bioScore:l,codeScore:a,totalScore:l+a,recommendedTrack:i,completedAt:new Date().toISOString()};this._quizOpen=!1,this.assignTrack(i,n,!0)}assignTrack(t,e=null,l=!1){const a=y[t];if(!a)return;const i=typeof s.getActiveMember=="function"?s.getActiveMember():null;if(!i)return;const n=this.getSwitchWindowStatus(i);if(i.track&&i.track!==t&&!n.canSwitch&&!l){typeof s.showToast=="function"&&s.showToast("\u0130lk 14 g\xFCnl\xFCk s\u0259rb\u0259st trek d\u0259yi\u015Fm\u0259 m\xFCdd\u0259ti bitmi\u015Fdir. D\u0259yi\u015Fiklik \xFC\xE7\xFCn Elm Koordinatoruna v\u0259 ya S\u0259dr\u0259 m\xFCraci\u0259t edin.","warning");return}const o=typeof s.getClubData=="function"?s.getClubData():{};o.members=Array.isArray(o.members)?o.members:[],o.applications=Array.isArray(o.applications)?o.applications:[];const g=new Date().toISOString(),u=r=>String(r||"").trim().toLowerCase().replace(/^@/,""),x=u(i.username),d=u(i.email),p=r=>{r&&(r.track=t,r.trackAssignedAt||(r.trackAssignedAt=g),r.trackUpdatedAt=g,r.lastProfileEditedAt=g,e&&(r.diagnosticResult=e))},k=o.members.findIndex(r=>r&&(r.id===i.id||x&&u(r.username)===x||d&&u(r.email)===d));k!==-1&&p(o.members[k]);const h=o.applications.findIndex(r=>r&&(r.memberId===i.id||x&&u(r.username)===x||d&&u(r.email)===d));h!==-1&&p(o.applications[h]),p(i),typeof s.saveClubData=="function"&&s.saveClubData(o);try{localStorage.setItem("wcu_active_member",JSON.stringify(i))}catch{}s.ClubDatabase&&typeof s.ClubDatabase.provisionMember=="function"&&s.ClubDatabase.provisionMember(i);const m=`evt-track-${Date.now()}-${Math.random().toString(36).slice(2,6)}`;if(typeof s.publishCloudSyncEvent=="function"&&s.publishCloudSyncEvent({eventId:m,action:"MEMBER_TRACK_UPDATED",memberId:i.id,username:i.username,email:i.email,track:t,trackAssignedAt:i.trackAssignedAt,trackUpdatedAt:g,diagnosticResult:i.diagnosticResult||null,actorRole:"member",actorName:i.fullName,actorUsername:i.username,actionLabel:`${a.title} se\xE7ildi`,changedFields:["T\u0259dris Treki"],timestamp:Date.now()}),this.renderPanel(),s.MembersPortal&&(typeof s.MembersPortal.renderMembersDirectory=="function"&&s.MembersPortal.renderMembersDirectory(),typeof s.MembersPortal.renderTasks=="function"&&s.MembersPortal.renderTasks()),typeof s.showToast=="function"){const r=e?` (Biologiya/Kimya: ${e.bioScore}/5 \u2022 Kod/\u0130T: ${e.codeScore}/5)`:"";s.showToast(`\u2705 ${a.title} profilinizd\u0259 t\u0259sdiql\u0259ndi${r}! \u0130lk 14 g\xFCn \u0259rzind\u0259 ist\u0259s\u0259niz dig\u0259r trek\u0259 ke\xE7\u0259 bil\u0259rsiniz.`,"success")}}renderPanel(){const t=document.getElementById("memberTrackAndCertPanel");if(!t)return;const e=typeof s.getActiveMember=="function"?s.getActiveMember():null;if(!e){t.innerHTML="";return}const a=((typeof s.getClubData=="function"?s.getClubData():{}).applications||[]).find(m=>m&&(m.memberId===e.id||m.username&&e.username&&m.username.toLowerCase()===e.username.toLowerCase()))||{},i=e.track||a.track||"",n=y[i]||null,o=this.inferAdvisoryTrack(e,a),g=y[o],u=e.diagnosticResult||a.diagnosticResult||null,x=this.getSwitchWindowStatus(e),d=this.computeCertificateMetrics(e),p=i==="trek_a"?"trek_b":"trek_a",k=y[p],h=this._quizOpen?`
        <form id="cmssDiagnosticQuizBox" onsubmit="TrackDiagnosticEngine.submitQuiz(event)"
          class="mt-5 p-5 sm:p-6 rounded-3xl bg-slate-950/95 border border-teal-500/45 space-y-5 shadow-2xl">
          <div class="flex items-center justify-between gap-3 pb-3 border-b border-slate-800">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider text-teal-400">H\u0259ft\u0259 1 \u2022 ISCB v3.0 Diaqnostik Yerl\u0259\u015Fdirm\u0259</span>
              <h4 class="text-base sm:text-lg font-extrabold text-white mt-0.5">10 Suall\u0131q Ba\u015Flan\u011F\u0131c Profili Testi (5 Biologiya/Kimya + 5 Kod/\u0130T)</h4>
              <p class="text-xs text-slate-400 mt-0.5">Bu imtahan deyil \u2014 m\u0259qs\u0259d 2\u20136-c\u0131 h\u0259ft\u0259l\u0259rd\u0259 sizin \xFC\xE7\xFCn \u0259n faydal\u0131 k\xF6rp\xFC modulunu m\xFC\u0259yy\u0259n etm\u0259kdir.</p>
            </div>
            <button type="button" onclick="TrackDiagnosticEngine.closeQuiz()"
              class="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>

          <div class="space-y-4">
            ${S.map(m=>`
              <div class="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2.5 text-xs">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <strong class="text-white leading-relaxed">${f(m.text)}</strong>
                  <span class="px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${m.domain==="bio"?"bg-emerald-500/15 text-emerald-300 border border-emerald-500/30":"bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"}">${m.domain==="bio"?"Biologiya / Kimya":"Linux / Python / \u0130T"}</span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  ${m.options.map((r,T)=>`
                    <label class="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950/90 border border-slate-800 hover:border-teal-500/45 cursor-pointer transition">
                      <input type="radio" name="diag_${m.id}" value="${T}" onchange="TrackDiagnosticEngine.selectOption('${m.id}', ${T})"
                        class="text-teal-500 focus:ring-teal-500" />
                      <span class="text-slate-200">${f(r)}</span>
                    </label>
                  `).join("")}
                </div>
              </div>
            `).join("")}
          </div>

          <div class="flex items-center justify-end gap-3 pt-2 border-t border-slate-800">
            <button type="button" onclick="TrackDiagnosticEngine.closeQuiz()"
              class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-bold transition">
              L\u0259\u011Fv Et
            </button>
            <button type="submit"
              class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 font-extrabold text-xs shadow-lg transition flex items-center gap-2">
              <i class="fa-solid fa-check-double"></i> Testi Tamamla v\u0259 Trekimi T\u0259sdiql\u0259
            </button>
          </div>
        </form>
      `:"";t.innerHTML=`
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <!-- Left: Track Placement & Diagnostic Card -->
          <div class="lg:col-span-7 glass-panel p-5 sm:p-6 rounded-3xl border ${n?n.id==="trek_a"?"border-emerald-500/40":"border-cyan-500/40":"border-amber-500/40"} bg-gradient-to-br from-slate-900/95 via-slate-950/90 to-slate-900/95 space-y-4 shadow-xl">
            <div class="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-800">
              <div class="space-y-1">
                <span class="text-[10px] font-extrabold uppercase tracking-widest text-teal-400 flex items-center gap-1.5">
                  <i class="fa-solid fa-compass"></i> \u0130ki-Trekli T\u0259dris Profili (\xABK\xF6rp\xFC + Ortaq N\xFCv\u0259\xBB)
                </span>
                <h3 class="text-base sm:text-xl font-extrabold text-white">
                  ${n?f(n.title):"T\u0259dris Trekiniz H\u0259l\u0259 T\u0259sdiql\u0259nm\u0259yib"}
                </h3>
                <p class="text-xs text-slate-300">
                  ${n?f(n.subtitle):"10 suall\u0131q q\u0131sa diaqnostik testd\u0259n ke\xE7\u0259r\u0259k 2\u20136-c\u0131 h\u0259ft\u0259lik t\u0259m\u0259l trekinizi (Trek A v\u0259 ya Trek B) t\u0259sdiql\u0259yin."}
                </p>
              </div>
              <div>
                ${n?this.getTrackBadgeHtml(n.id):'<span class="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-extrabold">Diaqnostika G\xF6zl\u0259yir</span>'}
              </div>
            </div>

            ${n?`
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div class="p-3.5 rounded-2xl bg-slate-950/85 border border-slate-800 space-y-1">
                  <span class="text-[10px] font-bold uppercase text-teal-400 block">2\u20136-c\u0131 H\u0259ft\u0259 K\xF6rp\xFC Plan\u0131n\u0131z</span>
                  <p class="text-slate-300 leading-relaxed">${f(n.bridgeSummary)}</p>
                </div>
                <div class="p-3.5 rounded-2xl bg-slate-950/85 border border-slate-800 space-y-1">
                  <span class="text-[10px] font-bold uppercase text-cyan-400 block">Qar\u0131\u015F\u0131q Komanda (Pod) Rolunuz</span>
                  <p class="text-slate-300 leading-relaxed">${f(n.podRole)}</p>
                </div>
              </div>
              ${u?`
                <div class="flex flex-wrap items-center gap-2 text-[11px] pt-1">
                  <span class="px-2.5 py-1 rounded-lg bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 font-bold">Biologiya / Kimya: ${u.bioScore}/5</span>
                  <span class="px-2.5 py-1 rounded-lg bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 font-bold">Kod / Linux / \u0130T: ${u.codeScore}/5</span>
                  <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 font-mono">\xDCmumi: ${u.totalScore}/10</span>
                </div>
              `:""}
            `:`
              <div class="p-3.5 rounded-2xl bg-amber-950/20 border border-amber-500/30 text-xs text-slate-200 space-y-1.5">
                <div class="font-bold text-amber-300 flex items-center gap-1.5">
                  <i class="fa-solid fa-lightbulb"></i> Qeydiyyat anketiniz\u0259 \u0259sas\u0259n ilkin t\xF6vsiy\u0259: ${f(g.title)}
                </div>
                <p class="text-slate-300 text-[11px]">
                  Qeydiyyat profiliniz toxunulmaz qal\u0131r \u2014 ist\u0259s\u0259niz 3 d\u0259qiq\u0259lik diaqnostik testi ke\xE7\u0259 v\u0259 ya birba\u015Fa \xF6z trekinizi t\u0259sdiql\u0259y\u0259 bil\u0259rsiniz.
                </p>
              </div>
            `}

            <div class="flex flex-wrap items-center gap-2 pt-1">
              <button type="button" onclick="TrackDiagnosticEngine.openQuiz()"
                class="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 shadow transition">
                <i class="fa-solid fa-clipboard-question"></i> ${u?"Diaqnostik Testi Yenid\u0259n Ke\xE7":"10 Suall\u0131q Diaqnostik Testi Ba\u015Flat"}
              </button>
              ${n?x.canSwitch?`
                <button type="button" onclick="TrackDiagnosticEngine.assignTrack('${p}')"
                  class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs transition"
                  title="\u0130lk 14 g\xFCn \u0259rzind\u0259 treki s\u0259rb\u0259st d\u0259yi\u015Fm\u0259k m\xFCmk\xFCnd\xFCr">
                  <i class="fa-solid fa-arrows-rotate mr-1 text-teal-400"></i> ${f(k.shortLabel)}-y\u0259 Ke\xE7 (${x.daysLeft} g\xFCn aktiv)
                </button>
              `:`
                <span class="text-[11px] text-slate-400 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800">
                  14 g\xFCnl\xFCk s\u0259rb\u0259st ke\xE7id bitib (d\u0259yi\u015Fiklik \xFC\xE7\xFCn Elm Koordinatoru / S\u0259dr r\u0259yi)
                </span>
              `:`
                <button type="button" onclick="TrackDiagnosticEngine.assignTrack('trek_a')"
                  class="px-3.5 py-2 rounded-xl bg-emerald-950/70 hover:bg-emerald-900 text-emerald-200 border border-emerald-500/40 font-bold text-xs transition">
                  Trek A Se\xE7 (Bio/Kimya)
                </button>
                <button type="button" onclick="TrackDiagnosticEngine.assignTrack('trek_b')"
                  class="px-3.5 py-2 rounded-xl bg-cyan-950/70 hover:bg-cyan-900 text-cyan-200 border border-cyan-500/40 font-bold text-xs transition">
                  Trek B Se\xE7 (\u0130T/CS)
                </button>
              `}
            </div>
          </div>

          <!-- Right: CMSS Official Certificate Readiness Meter (SK-08) -->
          <div class="lg:col-span-5 glass-panel p-5 sm:p-6 rounded-3xl border border-amber-500/35 bg-gradient-to-br from-amber-950/15 via-slate-950/90 to-slate-900/95 space-y-4 shadow-xl">
            <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div>
                <span class="text-[10px] font-extrabold uppercase tracking-widest text-amber-400 flex items-center gap-1.5">
                  <i class="fa-solid fa-award"></i> CMSS-2026/SK-08 Sertifikat Meyarlar\u0131
                </span>
                <h3 class="text-base sm:text-lg font-extrabold text-white mt-0.5">Sertifikat Haz\u0131rl\u0131q \xD6l\xE7\u0259ri</h3>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/35 text-[10px] font-bold">Vahid Meyar</span>
            </div>

            <div class="space-y-3 text-xs">
              <!-- Criterion 1: Tasks -->
              <div class="p-3 rounded-2xl bg-slate-950/85 border border-slate-800 space-y-1.5">
                <div class="flex items-center justify-between">
                  <span class="font-bold text-slate-200">1. F\u0259rdi Tap\u015F\u0131r\u0131q T\u0259hvili (H\u0259d\u0259f: \u226575%)</span>
                  <span class="font-mono font-extrabold ${d.submissionPct>=75?"text-emerald-400":"text-amber-300"}">${d.submittedCount}/${d.totalTasks} (${d.submissionPct}%)</span>
                </div>
                <div class="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div class="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-400 transition-all duration-500" style="width: ${d.submissionPct}%"></div>
                </div>
                <div class="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Qiym\u0259tl\u0259ndirilmi\u015F orta bal (0\u2013100):</span>
                  <strong class="text-cyan-300 font-mono">${d.avgGrade!==null?d.avgGrade+" / 100":"H\u0259l\u0259 qiym\u0259tl\u0259ndirilm\u0259yib"}</strong>
                </div>
              </div>

              <!-- Criterion 2: Attendance -->
              <div class="p-3 rounded-2xl bg-slate-950/85 border border-slate-800 space-y-1">
                <div class="flex items-center justify-between">
                  <span class="font-bold text-slate-200">2. Canl\u0131 D\u0259rs Davamiyy\u0259ti (H\u0259d\u0259f: \u226565\u201370%)</span>
                  <span class="font-mono font-bold text-teal-300">${d.attendancePct!==null?d.attendancePct+"%":"Ba\u015Flan\u011F\u0131c"}</span>
                </div>
                <p class="text-[11px] text-slate-400">BioMeet Pro canl\u0131 d\u0259rsl\u0259ri + WCU \u0259yani laboratoriya sessiyalar\u0131 \xFCzr\u0259 izl\u0259nir.</p>
              </div>

              <!-- Criterion 3: Hackathon & Poster Defense -->
              <div class="p-3 rounded-2xl bg-slate-950/85 border border-slate-800 space-y-1">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-bold text-slate-200">3. Hakaton & Poster M\xFCdafi\u0259si</span>
                  <span class="px-2 py-0.5 rounded-md bg-purple-500/15 text-purple-300 border border-purple-500/35 text-[10px] font-bold">${f(d.hackathonStatus)}</span>
                </div>
                <p class="text-[11px] text-slate-400">Qar\u0131\u015F\u0131q komanda (3\u20134 Trek A + 1 Trek B) layih\u0259si v\u0259 28-ci h\u0259ft\u0259 elmi s\u0259rgi m\xFCdafi\u0259si.</p>
              </div>
            </div>
          </div>
        </div>
        ${h}
      `}}s.TrackDiagnosticEngine=new q,s.CMSS_TRACK_META=y})(typeof window<"u"?window:globalThis);
