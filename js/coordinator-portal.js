(function(e){"use strict";function l(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const M={getActive(){return typeof e.getActiveCoordinator=="function"?e.getActiveCoordinator():null},renderDashboard(){const n=this.getActive(),t=document.getElementById("coordinatorPortalLockedNotice"),a=document.getElementById("coordinatorActiveDashboard");if(!n){t&&t.classList.remove("hidden"),a&&a.classList.add("hidden");return}t&&t.classList.add("hidden"),a&&a.classList.remove("hidden");const r=n.track==="media",o=r?"border-purple-500/45":"border-teal-500/45",d=r?"from-purple-950/50 via-slate-900/95 to-slate-900/95":"from-teal-950/50 via-slate-900/95 to-slate-900/95",s=r?"bg-purple-500/20 text-purple-200 border-purple-500/40":"bg-teal-500/20 text-teal-200 border-teal-500/40",u=r?"fa-bullhorn text-purple-300":"fa-microscope text-teal-300",p=document.getElementById("coordinatorHeroCard");p&&(p.className=`glass-panel p-6 sm:p-8 rounded-3xl border ${o} bg-gradient-to-br ${d} shadow-2xl space-y-6`);const m=document.getElementById("coordinatorTrackBadge");m&&(m.className=`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-extrabold uppercase tracking-wider ${s}`,m.innerHTML=`<i class="fa-solid ${u}"></i> <span>${l(n.trackTitle)}</span>`);const x=(v,w)=>{const E=document.getElementById(v);E&&(E.innerText=w)};x("coordinatorDisplayName",n.fullName||"CMSS Koordinatoru"),x("coordinatorDisplayUsername","@"+(n.username||"koordinator")),x("coordinatorDisplayMeta",`${n.affiliation||"CarboxMol Scientific Society (CMSS)"} \u2022 ${n.roleLabel}`);const c=document.getElementById("coordinatorAvatarImg");c&&(c.src=n.photo||"assets/images/cmss_logo.png");const b=e.CMSS&&e.CMSS.store&&typeof e.CMSS.store.getCanonicalCollections=="function"?e.CMSS.store.getCanonicalCollections():null,i=typeof e.getClubData=="function"?e.getClubData():{},f=b?b.counts.activeMembersCount:(i.members||[]).length,k=b?b.counts.teachersTotal:(i.teachers||[]).length,C=(i.meetings||[]).filter(v=>v&&v.status==="live").length,g=(i.meetingRequests||[]).filter(v=>v&&v.status==="pending").length;x("coordMetricMembers",String(f)),x("coordMetricTeachers",String(k)),x("coordMetricLiveClasses",String(C)),x("coordMetricPendingReqs",String(g));const y=document.getElementById("coordOrganizerTitle"),h=document.getElementById("coordOrganizerSubtitle"),S=document.getElementById("coordEventType");y&&h&&(r?(y.innerText="Manual T\u0259lim, T\u0259dbir v\u0259 Media Elan\u0131 T\u0259\u015Fkili",h.innerText="Media Koordinatoru olaraq yeni t\u0259lim, seminar, orientasiya v\u0259 ya elmi media elan\u0131n\u0131 manual \u0259lav\u0259 edin \u2014 d\u0259rhal c\u0259miyy\u0259tin T\u0259dbirl\u0259r v\u0259 Elanlar b\xF6lm\u0259sind\u0259 d\u0259rc olunsun."):(y.innerText="Manual Elmi T\u0259lim, Seminar v\u0259 Laboratoriya D\u0259rsi T\u0259\u015Fkili",h.innerText="Elm Koordinatoru olaraq iki-trekli sillabus (Biologiya/Kimya & \u0130T), Journal Club v\u0259 praktiki bioinformatika t\u0259liml\u0259rini manual yarad\u0131n v\u0259 c\u0259dv\u0259l\u0259 \u0259lav\u0259 edin.")),S&&(S.value=r?"Media & T\u0259lim Elan\u0131":"Elmi T\u0259lim & Seminar");const T=document.getElementById("coordinatorTrackWorkspaceBody");T&&(r?T.innerHTML=`
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div class="p-4 rounded-2xl bg-slate-950/75 border border-purple-500/30 space-y-2">
                <div class="flex items-center gap-2 text-purple-300 font-extrabold">
                  <i class="fa-solid fa-video"></i> Canl\u0131 T\u0259lim & Yay\u0131m Koordinasiyas\u0131
                </div>
                <p class="text-slate-300 leading-relaxed">
                  BioMeet otaqlar\u0131n\u0131 manual a\xE7\u0131n, dinamik sessiya linkini payla\u015F\u0131n, d\u0259rsl\u0259rin t\u0259limat v\u0259 qeydiyyat ax\u0131n\u0131n\u0131 idar\u0259 edin.
                </p>
              </div>
              <div class="p-4 rounded-2xl bg-slate-950/75 border border-purple-500/30 space-y-2">
                <div class="flex items-center gap-2 text-purple-300 font-extrabold">
                  <i class="fa-solid fa-bullhorn"></i> T\u0259dbir, Afi\u015Fa v\u0259 Sosial Media
                </div>
                <p class="text-slate-300 leading-relaxed">
                  LinkedIn, Instagram v\u0259 r\u0259smi kanallarda t\u0259lim afi\u015Falar\u0131, elmi x\u0259b\u0259rl\u0259r v\u0259 t\u0259r\u0259fda\u015F qurumlarla kommunikasiyan\u0131 apar\u0131n.
                </p>
              </div>
              <div class="p-4 rounded-2xl bg-slate-950/75 border border-purple-500/30 space-y-2">
                <div class="flex items-center gap-2 text-purple-300 font-extrabold">
                  <i class="fa-solid fa-handshake-angle"></i> \u0130nstitut & S\u0259naye \u018Fm\u0259kda\u015Fl\u0131\u011F\u0131
                </div>
                <p class="text-slate-300 leading-relaxed">
                  Universitet, institut, t\u0259\u015Fkilat v\u0259 s\u0259naye n\xFCmay\u0259nd\u0259l\u0259rini ara\u015Fd\u0131r\u0131b c\u0259miyy\u0259t\u0259 inteqrasiya ax\u0131n\u0131n\u0131 d\u0259st\u0259kl\u0259yin (H\u0259ft\u0259i\xE7i 1 saat + Bazar 19:00 g\xF6r\xFC\u015F\xFC).
                </p>
              </div>
            </div>
          `:T.innerHTML=`
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div class="p-4 rounded-2xl bg-slate-950/75 border border-teal-500/30 space-y-2">
                <div class="flex items-center gap-2 text-teal-300 font-extrabold">
                  <i class="fa-solid fa-chalkboard-user"></i> Manual T\u0259lim & D\u0259rs A\xE7\u0131l\u0131\u015F\u0131
                </div>
                <p class="text-slate-300 leading-relaxed">
                  BioMeet \xFCz\u0259rind\u0259n praktiki bioinformatika, keminformatika, struktur biologiyas\u0131 v\u0259 Journal Club d\u0259rsl\u0259rini birba\u015Fa a\xE7\u0131n v\u0259 idar\u0259 edin.
                </p>
              </div>
              <div class="p-4 rounded-2xl bg-slate-950/75 border border-teal-500/30 space-y-2">
                <div class="flex items-center gap-2 text-teal-300 font-extrabold">
                  <i class="fa-solid fa-code-branch"></i> \u0130ki-Trekli Sillabus Ara\u015Fd\u0131rmas\u0131
                </div>
                <p class="text-slate-300 leading-relaxed">
                  Biologiya/Kimya & M\xFC\u0259lliml\u0259r v\u0259 \u0130T/Proqramla\u015Fd\u0131rma istiqam\u0259tl\u0259ri \xFCzr\u0259 sillabusun t\u0259kmill\u0259\u015Fdirilm\u0259si v\u0259 m\xFC\u0259llim c\u0259lbi prosesini apar\u0131n.
                </p>
              </div>
              <div class="p-4 rounded-2xl bg-slate-950/75 border border-teal-500/30 space-y-2">
                <div class="flex items-center gap-2 text-teal-300 font-extrabold">
                  <i class="fa-solid fa-user-check"></i> T\u0259l\u0259b\u0259 D\u0259rs \u0130caz\u0259l\u0259rin\u0259 N\u0259zar\u0259t
                </div>
                <p class="text-slate-300 leading-relaxed">
                  \xDCzvl\u0259rin BioMeet-d\u0259 yeni d\u0259rs/m\xFCzakir\u0259 a\xE7maq \xFC\xE7\xFCn g\xF6nd\u0259rdiyi icaz\u0259 m\xFCraci\u0259tl\u0259rini yoxlay\u0131b t\u0259sdiql\u0259yin v\u0259 ya y\xF6nl\u0259ndirin (Bazar 19:00 g\xF6r\xFC\u015F\xFC).
                </p>
              </div>
            </div>
          `),e.BioMeetEngine&&typeof e.BioMeetEngine.renderPortalMeetings=="function"&&e.BioMeetEngine.renderPortalMeetings("coordinator"),e.BioMeetEngine&&typeof e.BioMeetEngine.renderMeetingRequestsForPortal=="function"&&e.BioMeetEngine.renderMeetingRequestsForPortal("coordinatorMeetingRequestsContainer","coordinator"),this.renderSk08OpsSuite(),this.renderManualTrainingsList()},submitManualTraining(n){n&&n.preventDefault();const t=this.getActive();if(!t){typeof e.showToast=="function"&&e.showToast("\u018Fvv\u0259lc\u0259 Koordinator panelin\u0259 daxil olun.","warning");return}const a=(document.getElementById("coordEventTitle")?.value||"").trim(),r=(document.getElementById("coordEventType")?.value||"").trim()||(t.track==="media"?"Media & T\u0259lim Elan\u0131":"Elmi T\u0259lim & Seminar"),o=(document.getElementById("coordEventDate")?.value||"").trim(),d=(document.getElementById("coordEventTime")?.value||"").trim()||"19:00",s=(document.getElementById("coordEventLocation")?.value||"").trim()||"BioMeet Onlayn Studiya",u=(document.getElementById("coordEventSpeaker")?.value||"").trim()||`${t.fullName} (${t.roleLabel})`,p=(document.getElementById("coordEventDesc")?.value||"").trim(),m=!!document.getElementById("coordEventCreateBioMeet")?.checked,x=(document.getElementById("coordEventRoomId")?.value||"general-lecture").trim();if(!a||!o){typeof e.showToast=="function"&&e.showToast("T\u0259limin ad\u0131n\u0131 v\u0259 tarixini daxil edin.","warning");return}const c=typeof e.getClubData=="function"?e.getClubData():{};c.events=Array.isArray(c.events)?c.events:[];const b={id:`ev-coord-${Date.now()}`,title:a,type:r,date:o,time:d,location:s,speaker:u,description:p||`${t.roleLabel} t\u0259r\u0259find\u0259n t\u0259\u015Fkil edilmi\u015F r\u0259smi CMSS t\u0259limi.`,status:"upcoming",badge:t.track==="media"?"Media Koordinatoru \u2022 T\u0259lim":"Elm Koordinatoru \u2022 T\u0259lim",organizedBy:t.fullName,organizedByRole:t.roleLabel,organizedByTrack:t.track,createdAt:new Date().toISOString()};c.events.unshift(b),c.teacherAnnouncements=Array.isArray(c.teacherAnnouncements)?c.teacherAnnouncements:[];const i={id:`ann-coord-${Date.now()}`,title:`[${t.roleLabel}] ${a}`,content:`${p||"Yeni t\u0259lim / d\u0259rs elan olundu."} \u2022 Tarix: ${o} (${d}) \u2022 M\u0259kan: ${s} \u2022 Spiker: ${u}`,author:t.fullName,authorRole:t.roleLabel,category:t.track==="media"?"Media & T\u0259dbir":"Elmi T\u0259lim",date:new Date().toISOString().slice(0,10),createdAt:Date.now()};c.teacherAnnouncements.unshift(i);let f=null;if(m&&e.BioMeetEngine){const C=Array.isArray(e.BIOMEET_ROOMS)?e.BIOMEET_ROOMS:[],g=C.find(h=>h.id===x)||C[0]||{id:"general-lecture",name:"\xDCmumi Elmi M\xFChazir\u0259 Zal\u0131"},y=e.BioMeetEngine.links?e.BioMeetEngine.links.mintFreshSession(g.id,`coordinator:${t.username}`):{sessionId:`cmss-${Date.now().toString(36)}`};f={id:`meet_coord_${Date.now()}`,title:a,room:g.name,roomId:g.id,sessionId:y.sessionId,meetingCode:y.sessionId,hostName:u,hostRole:t.roleLabel,hostOwnerKey:`coordinator:${String(t.username||"").toLowerCase()}`,hostBadge:t.track==="media"?"\u{1F4E2} Media Koordinatoru":"\u{1F52C} Elm Koordinatoru",hostBadgeColor:t.track==="media"?"bg-purple-500/20 text-purple-300 border-purple-500/40":"bg-teal-500/20 text-teal-300 border-teal-500/40",date:o,startTime:d,durationMinutes:60,status:"scheduled",attendeesCount:1,maxAttendees:100,agenda:p||`${t.roleLabel} t\u0259r\u0259find\u0259n planla\u015Fd\u0131r\u0131lm\u0131\u015F r\u0259smi CMSS t\u0259limi.`,allowStudentMic:!0,isRecorded:!0,meetingType:r},c.meetings=Array.isArray(c.meetings)?c.meetings:[],c.meetings.unshift(f)}typeof e.saveClubData=="function"&&e.saveClubData(c),typeof e.initEventsView=="function"&&e.initEventsView(),e.BioMeetEngine&&typeof e.BioMeetEngine.renderMeetings=="function"&&(e.BioMeetEngine.renderMeetings(),e.BioMeetEngine.renderPortalMeetings("coordinator")),typeof e.publishCloudSyncEvent=="function"&&e.publishCloudSyncEvent({eventId:`evt-coord-ev-${Date.now()}`,action:"COORDINATOR_EVENT_CREATED",event:b,announcement:i,meeting:f,actorName:t.fullName,actorRole:t.roleLabel,timestamp:Date.now()});const k=document.getElementById("coordManualTrainingForm");k&&k.reset(),this.renderManualTrainingsList(),typeof e.showToast=="function"&&e.showToast(`\u2705 "${a}" t\u0259limi u\u011Furla yarad\u0131ld\u0131${m?" v\u0259 BioMeet c\u0259dv\u0259lin\u0259 \u0259lav\u0259 olundu":""}!`,"success")},deleteManualTraining(n){if(!this.getActive()||!n||!confirm("Bu t\u0259lim elan\u0131n\u0131 siyah\u0131dan silm\u0259k ist\u0259diyiniz\u0259 \u0259minsiniz?"))return;const a=typeof e.getClubData=="function"?e.getClubData():{};a.events=(a.events||[]).filter(r=>r&&r.id!==n),typeof e.saveClubData=="function"&&e.saveClubData(a),typeof e.initEventsView=="function"&&e.initEventsView(),this.renderManualTrainingsList(),typeof e.showToast=="function"&&e.showToast("T\u0259lim qeydi silindi.","info")},renderManualTrainingsList(){const n=document.getElementById("coordManualTrainingsList");if(!n)return;const a=((typeof e.getClubData=="function"?e.getClubData():{}).events||[]).filter(r=>r&&r.id);if(a.length===0){n.innerHTML=`
          <div class="p-6 text-center rounded-2xl bg-slate-950/70 border border-dashed border-slate-800 text-xs text-slate-400">
            H\u0259l\u0259 manual \u0259lav\u0259 edilmi\u015F t\u0259lim yoxdur. Yuxar\u0131dak\u0131 formadan ilk t\u0259liminizi t\u0259\u015Fkil ed\u0259 bil\u0259rsiniz.
          </div>
        `;return}n.innerHTML=a.slice(0,12).map(r=>{const o=String(r.id||"").startsWith("ev-coord-");return`
          <div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-teal-500/40 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="space-y-1 min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/15 text-teal-300 border border-teal-500/35">${l(r.type||"T\u0259lim")}</span>
                <span class="text-[11px] font-mono text-amber-300">${l(r.date||"")}${r.time?" \u2022 "+l(r.time):""}</span>
                ${r.organizedBy?`<span class="text-[10px] text-slate-400">T\u0259\u015Fkilat\xE7\u0131: ${l(r.organizedBy)}</span>`:""}
              </div>
              <h5 class="text-sm font-extrabold text-white truncate">${l(r.title)}</h5>
              <p class="text-[11px] text-slate-400 line-clamp-2">${l(r.description||"")}</p>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[10px] text-slate-300 font-semibold">${l(r.location||"BioMeet")}</span>
              ${o?`
                <button onclick="CoordinatorPortal.deleteManualTraining('${l(r.id)}')"
                  class="p-2 rounded-lg bg-rose-950/70 hover:bg-rose-900 text-rose-300 border border-rose-500/30 text-xs transition" title="Sil">
                  <i class="fa-solid fa-trash-can"></i>
                </button>
              `:""}
            </div>
          </div>
        `}).join("")},_defaultPartners(){return[{id:"ptr-wcu",name:"Q\u0259rbi Kaspi Universiteti (WCU)",category:"Universitet",contact:"T\u0259bi\u0259t Elml\u0259ri Kafedras\u0131 / TGT",focus:"\u0130lk T\u0259m\u0259l Universitet T\u0259r\u0259fda\u015F\u0131 \u2022 Auditoriya & Laboratoriya D\u0259st\u0259yi",status:"Aktiv T\u0259r\u0259fda\u015F",addedBy:"CMSS R\u0259hb\u0259rliyi"},{id:"ptr-imb",name:"AR ETN Molekulyar Biologiya \u0130nstitutu",category:"Elmi-T\u0259dqiqat \u0130nstitutu",contact:"Hesablama Struktur Biologiyas\u0131 Lab (Prof. Q. M\xFCr\u015F\xFCdov)",focus:"Carbox & CarboxMol t\u0259dqiqatlar\u0131, birg\u0259 elmi m\u0259qal\u0259 v\u0259 mentorluq",status:"Aktiv T\u0259r\u0259fda\u015F",addedBy:"CMSS R\u0259hb\u0259rliyi"},{id:"ptr-mrc-lmb",name:"MRC Laboratory of Molecular Biology (Kembric, UK)",category:"Beyn\u0259lxalq \u0130nstitut",contact:"Prof. Q\u0259rib M\xFCr\u015F\xFCdov (Qrup R\u0259hb\u0259ri)",focus:"Beyn\u0259lxalq qonaq m\xFChazir\u0259l\u0259ri v\u0259 kristalloqrafiya metodologiyas\u0131",status:"Aktiv T\u0259r\u0259fda\u015F",addedBy:"CMSS R\u0259hb\u0259rliyi"},{id:"ptr-cu-anschutz",name:"University of Colorado Anschutz Medical Campus (AB\u015E)",category:"Beyn\u0259lxalq \u0130nstitut",contact:"Elbay \u018Fliyev, MSc (Senior Data Scientist)",focus:"Biotibbi data elmi, genomika seminarlar\u0131 v\u0259 m\u0259qal\u0259 mentorlu\u011Fu",status:"Aktiv T\u0259r\u0259fda\u015F",addedBy:"CMSS R\u0259hb\u0259rliyi"}]},getPartnersList(){const n=typeof e.getClubData=="function"?e.getClubData():{},a=[...Array.isArray(n.partnerPipeline)?n.partnerPipeline:[]];return this._defaultPartners().forEach(r=>{a.some(o=>o&&o.id===r.id)||a.push(r)}),a},getJournalClubList(){if(e.TwoTrackCurriculumEngine&&typeof e.TwoTrackCurriculumEngine.getJournalClubSessions=="function")return e.TwoTrackCurriculumEngine.getJournalClubSessions();const n=typeof e.getClubData=="function"?e.getClubData():{};return Array.isArray(n.journalClubSessions)?n.journalClubSessions:[]},renderSk08OpsSuite(){const n=document.getElementById("coordinatorSk08OpsSuite");if(!n)return;if(!this.getActive()){n.innerHTML="";return}const a=typeof e.getClubData=="function"?e.getClubData():{},r=e.CMSS&&e.CMSS.store&&typeof e.CMSS.store.getCanonicalCollections=="function"?e.CMSS.store.getCanonicalCollections():null,o=r?r.activeMembers:a.members||[],d=o.filter(i=>i&&i.track==="trek_a").length,s=o.filter(i=>i&&i.track==="trek_b").length,u=Array.isArray(a.tasks)?a.tasks:[],p=u.reduce((i,f)=>i+(Array.isArray(f&&f.submissions)?f.submissions.length:0),0),m=Array.isArray(a.coordinatorHandoffs)?a.coordinatorHandoffs:[],x=this.getJournalClubList(),c=this.getPartnersList(),b=c.filter(i=>i&&i.status==="Aktiv T\u0259r\u0259fda\u015F").length;n.innerHTML=`
        <!-- 1. SK-08 Live Monthly KPI Strip -->
        <div class="glass-panel p-5 sm:p-6 rounded-3xl border border-indigo-500/35 bg-gradient-to-br from-indigo-950/25 via-slate-950/90 to-slate-900/95 space-y-4 shadow-xl">
          <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-indigo-300 flex items-center gap-1.5">
                <i class="fa-solid fa-gauge-high text-indigo-400"></i> CMSS-2026/SK-08 \u2022 \xD6l\xE7\xFCl\u0259 Bil\u0259n U\u011Fur G\xF6st\u0259ricil\u0259ri (KPI)
              </span>
              <h3 class="text-base sm:text-xl font-extrabold text-white mt-0.5">Koordinatorlar \u0130dar\u0259etm\u0259 Paneli (H\u0259ft\u0259i\xE7i 1 Saat + Bazar 19:00)</h3>
            </div>
            <span class="px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/35 text-[11px] font-extrabold">
              <i class="fa-solid fa-clock mr-1"></i> R\u0259smi G\xF6r\xFC\u015F: H\u0259r Bazar 19:00
            </span>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
            <div class="p-3.5 rounded-2xl bg-slate-950/85 border border-slate-800 space-y-1">
              <span class="text-[10px] text-slate-400 font-bold block">\u0130ki-Trekli Yerl\u0259\u015Fdirm\u0259</span>
              <div class="text-sm font-black text-white font-mono">
                <span class="text-emerald-400">A: ${d}</span> / <span class="text-cyan-400">B: ${s}</span>
              </div>
              <span class="text-[10px] text-slate-500 block">C\u0259mi ${o.length} aktiv \xFCzv</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-950/85 border border-slate-800 space-y-1">
              <span class="text-[10px] text-slate-400 font-bold block">Tap\u015F\u0131r\u0131q T\u0259hvili (\u226575%)</span>
              <div class="text-sm font-black text-teal-300 font-mono">${p} h\u0259ll / ${u.length} tap\u015F\u0131r\u0131q</div>
              <span class="text-[10px] text-slate-500 block">0\u2013100 f\u0259rdi qiym\u0259tl\u0259ndirm\u0259</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-950/85 border border-slate-800 space-y-1">
              <span class="text-[10px] text-slate-400 font-bold block">Journal Club (\u22651/ay)</span>
              <div class="text-sm font-black text-purple-300 font-mono">${x.length} sessiya</div>
              <span class="text-[10px] text-slate-500 block">Trek A + Trek B t\u0259qdimat\u0131</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-950/85 border border-slate-800 space-y-1">
              <span class="text-[10px] text-slate-400 font-bold block">48s Elm \u2192 Media Z\u0259nciri</span>
              <div class="text-sm font-black text-amber-300 font-mono">${m.length} paket</div>
              <span class="text-[10px] text-slate-500 block">Afi\u015Fa \u2192 24s/1s \u2192 48s Recap</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-950/85 border border-slate-800 space-y-1">
              <span class="text-[10px] text-slate-400 font-bold block">T\u0259r\u0259fda\u015F &amp; S\u0259naye CRM</span>
              <div class="text-sm font-black text-emerald-300 font-mono">${c.length} qurum</div>
              <span class="text-[10px] text-slate-500 block">${b} aktiv t\u0259r\u0259fda\u015F</span>
            </div>
          </div>
        </div>

        <!-- 2. 48-Hour Elm -> Media Handoff Chain -->
        <div class="glass-panel p-5 sm:p-6 rounded-3xl border border-teal-500/35 space-y-5 shadow-xl">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-teal-400">SK-08 Prinsip #2 \u2022 Elm \u2194 Media M\u0259lumat Z\u0259nciri</span>
              <h3 class="text-base sm:text-xl font-extrabold text-white mt-0.5">48-Saatl\u0131q D\u0259rs &amp; T\u0259dbir \xD6t\xFCrm\u0259 Paketi</h3>
              <p class="text-xs text-slate-400 mt-0.5">Elmi Koordinator d\u0259rsd\u0259n \u0259n az\u0131 48 saat \u0259vv\u0259l t\u0259sdiql\u0259nmi\u015F m\xF6vzu, spiker titulu v\u0259 materiallar\u0131 bura \u0259lav\u0259 edir \u2192 Media Koordinatoru afi\u015Fa, 24s/1s xat\u0131rlatma v\u0259 48s recap m\u0259rh\u0259l\u0259l\u0259rini qeyd edir.</p>
            </div>
          </div>

          <form onsubmit="CoordinatorPortal.submitHandoffPacket(event)" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 text-xs">
            <input id="hoTitle" type="text" required placeholder="D\u0259rs / T\u0259dbir m\xF6vzusu *"
              class="lg:col-span-2 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-teal-400" />
            <select id="hoTrack" class="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-teal-400">
              <option value="Ortaq">Ortaq D\u0259rs</option>
              <option value="Trek A (Bio/Kimya)">Trek A (Bio/Kimya)</option>
              <option value="Trek B (\u0130T/CS)">Trek B (\u0130T/CS)</option>
              <option value="Molecular Docking (12h)">Molecular Docking</option>
              <option value="Journal Club">Journal Club</option>
            </select>
            <input id="hoSpeaker" type="text" required placeholder="Spiker &amp; Elmi Titul *"
              class="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-teal-400" />
            <input id="hoDateTime" type="text" required placeholder="Tarix &amp; Saat (m\u0259s: 14.12 21:00) *"
              class="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-teal-400" />
            <button type="submit"
              class="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 font-extrabold transition flex items-center justify-center gap-1.5">
              <i class="fa-solid fa-paper-plane"></i> Paketi \xD6t\xFCr
            </button>
          </form>

          <div class="space-y-2.5 text-xs">
            ${m.length===0?`
              <div class="p-4 rounded-2xl bg-slate-950/70 border border-dashed border-slate-800 text-slate-400 text-center">
                H\u0259l\u0259 48-saatl\u0131q \xF6t\xFCrm\u0259 paketi yoxdur. Yuxar\u0131dak\u0131 formadan ilk d\u0259rs m\u0259lumat paketini Media Koordinatoruna \xF6t\xFCr\xFCn.
              </div>
            `:m.slice(0,10).map(i=>`
              <div class="p-4 rounded-2xl bg-slate-950/85 border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div class="space-y-1 min-w-0">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/15 text-teal-300 border border-teal-500/35">${l(i.track||"Ortaq")}</span>
                    <span class="text-[11px] font-mono text-amber-300">${l(i.dateTime||"")}</span>
                    <span class="text-[10px] text-slate-400">Spiker: <strong class="text-slate-200">${l(i.speaker||"")}</strong></span>
                  </div>
                  <div class="text-sm font-extrabold text-white">${l(i.title||"")}</div>
                  <div class="text-[10px] text-slate-500">\xD6t\xFCr\u0259n: ${l(i.createdBy||"Koordinator")}</div>
                </div>
                <div class="flex items-center gap-2 flex-wrap shrink-0">
                  <button type="button" onclick="CoordinatorPortal.toggleHandoffStep('${l(i.id)}', 'posterDone')"
                    class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition ${i.posterDone?"bg-emerald-500/20 text-emerald-300 border-emerald-500/45":"bg-slate-900 text-slate-400 border-slate-700 hover:text-white"}">
                    <i class="fa-solid ${i.posterDone?"fa-check-circle":"fa-circle"} mr-1"></i> Afi\u015Fa &amp; Elan
                  </button>
                  <button type="button" onclick="CoordinatorPortal.toggleHandoffStep('${l(i.id)}', 'reminderDone')"
                    class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition ${i.reminderDone?"bg-emerald-500/20 text-emerald-300 border-emerald-500/45":"bg-slate-900 text-slate-400 border-slate-700 hover:text-white"}">
                    <i class="fa-solid ${i.reminderDone?"fa-check-circle":"fa-circle"} mr-1"></i> 24s / 1s Xat\u0131rlatma
                  </button>
                  <button type="button" onclick="CoordinatorPortal.toggleHandoffStep('${l(i.id)}', 'recapDone')"
                    class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition ${i.recapDone?"bg-purple-500/20 text-purple-200 border-purple-500/45":"bg-slate-900 text-slate-400 border-slate-700 hover:text-white"}">
                    <i class="fa-solid ${i.recapDone?"fa-check-circle":"fa-circle"} mr-1"></i> 48s Recap
                  </button>
                  <button type="button" onclick="CoordinatorPortal.deleteHandoff('${l(i.id)}')"
                    class="p-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-500/30 transition" title="Sil">
                    <i class="fa-solid fa-trash-can text-[11px]"></i>
                  </button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- 3. Monthly Journal Club + Institutional Partners & Industry CRM -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <!-- Left: Monthly Journal Club Manager -->
          <div class="lg:col-span-5 glass-panel p-5 sm:p-6 rounded-3xl border border-purple-500/35 space-y-4 shadow-xl">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-purple-300">Ayl\u0131q KPI \u2022 \u22651 Journal Club / Ay</span>
              <h3 class="text-base font-extrabold text-white mt-0.5">Journal Club Sessiyas\u0131 \u018Flav\u0259 Et</h3>
              <p class="text-[11px] text-slate-400 mt-0.5">\u018Flav\u0259 edil\u0259n sessiyalar birba\u015Fa sayt\u0131n Sillabus \u2192 Ayl\u0131q Journal Club b\xF6lm\u0259sind\u0259 d\u0259rc olunur.</p>
            </div>
            <form onsubmit="CoordinatorPortal.submitJournalClub(event)" class="space-y-2.5 text-xs">
              <input id="jcTitle" type="text" required placeholder="M\u0259qal\u0259 ba\u015Fl\u0131\u011F\u0131 / M\xF6vzu *"
                class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-purple-400" />
              <div class="grid grid-cols-2 gap-2">
                <input id="jcJournal" type="text" placeholder="Jurnal (Nature, JCIM...)"
                  class="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-purple-400" />
                <input id="jcDate" type="date" required
                  class="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-purple-400" />
              </div>
              <div class="grid grid-cols-2 gap-2">
                <input id="jcTrekA" type="text" placeholder="Trek A (Bioloji \u015F\u0259rh)"
                  class="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-purple-400" />
                <input id="jcTrekB" type="text" placeholder="Trek B (Metod / Kod)"
                  class="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-purple-400" />
              </div>
              <input id="jcUrl" type="url" placeholder="M\u0259qal\u0259 DOI / URL linki (ist\u0259y\u0259 ba\u011Fl\u0131)"
                class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-purple-400" />
              <button type="submit"
                class="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-fuchsia-500 hover:from-purple-400 hover:to-fuchsia-400 text-white font-extrabold transition">
                <i class="fa-solid fa-book-open-reader mr-1.5"></i> Journal Club \u018Flav\u0259 Et
              </button>
            </form>
            <div class="space-y-2 max-h-60 overflow-y-auto pr-1 text-[11px]">
              ${x.map(i=>`
                <div class="p-2.5 rounded-xl bg-slate-950/85 border border-slate-800 flex items-center justify-between gap-2">
                  <div class="min-w-0">
                    <div class="font-bold text-white truncate">${l(i.title)}</div>
                    <div class="text-[10px] text-purple-300 font-mono">${l(i.date)} \u2022 ${l(i.journal||"Jurnal")}</div>
                  </div>
                  <span class="px-2 py-0.5 rounded bg-purple-500/15 text-purple-200 border border-purple-500/30 text-[10px] font-bold shrink-0">${l(i.status||"Planla\u015Fd\u0131r\u0131l\u0131b")}</span>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Right: Partners, LinkedIn Speakers & Industry CRM -->
          <div class="lg:col-span-7 glass-panel p-5 sm:p-6 rounded-3xl border border-amber-500/35 space-y-4 shadow-xl">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span class="text-[10px] font-extrabold uppercase tracking-widest text-amber-300">SK-08 Tap\u015F\u0131r\u0131q #2 &amp; #3 \u2022 \u0130nstitusional Miras</span>
                <h3 class="text-base font-extrabold text-white mt-0.5">\u0130nstitut, Universitet, LinkedIn Alim &amp; S\u0259naye CRM</h3>
              </div>
              <button type="button" onclick="CoordinatorPortal.exportPartnersCsv()"
                class="px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border border-amber-500/40 text-[11px] font-bold transition">
                <i class="fa-solid fa-file-csv mr-1"></i> CSV \u0130xrac (Bazar 19:00)
              </button>
            </div>

            <form onsubmit="CoordinatorPortal.submitPartnerEntry(event)" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 text-xs">
              <input id="ptrName" type="text" required placeholder="Qurum / Alim / \u015Eirk\u0259t ad\u0131 *"
                class="lg:col-span-2 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-400" />
              <select id="ptrCategory" class="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-400">
                <option value="Universitet">Universitet</option>
                <option value="Elmi-T\u0259dqiqat \u0130nstitutu">Elmi-T\u0259dqiqat \u0130nstitutu</option>
                <option value="LinkedIn M\xFC\u0259llim / Alim">LinkedIn M\xFC\u0259llim / Alim</option>
                <option value="Biotexnologiya / S\u0259naye">Biotexnologiya / S\u0259naye</option>
                <option value="QHT / Elm Platformas\u0131">QHT / Elm Platformas\u0131</option>
              </select>
              <input id="ptrContact" type="text" placeholder="\u018Flaq\u0259 / LinkedIn URL"
                class="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-400" />
              <button type="submit"
                class="px-3 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-teal-500 hover:from-amber-400 hover:to-teal-400 text-slate-950 font-extrabold transition">
                + \u018Flav\u0259 Et
              </button>
              <input id="ptrFocus" type="text" placeholder="\u018Fm\u0259kda\u015Fl\u0131q istiqam\u0259ti (m\u0259s: 2-trekli m\xFC\u0259llim, hakaton sponsoru, staj...)"
                class="sm:col-span-2 lg:col-span-5 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-400" />
            </form>

            <div class="space-y-2 max-h-72 overflow-y-auto pr-1 text-xs">
              ${c.map(i=>`
                <div class="p-3 rounded-2xl bg-slate-950/85 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div class="min-w-0 space-y-0.5">
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-700 text-[10px] font-bold text-cyan-300">${l(i.category||"T\u0259r\u0259fda\u015F")}</span>
                      <strong class="text-white truncate">${l(i.name)}</strong>
                    </div>
                    <div class="text-[11px] text-slate-300">${l(i.focus||"")}</div>
                    <div class="text-[10px] text-slate-500">${l(i.contact||"")}</div>
                  </div>
                  <div class="flex items-center gap-2 shrink-0">
                    <select onchange="CoordinatorPortal.updatePartnerStatus('${l(i.id)}', this.value)"
                      class="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-[11px] font-bold text-amber-200 focus:outline-none">
                      ${["Ara\u015Fd\u0131r\u0131l\u0131r","\u018Flaq\u0259 Qurulub","M\xFCzakir\u0259","Aktiv T\u0259r\u0259fda\u015F"].map(f=>`
                        <option value="${f}" ${i.status===f?"selected":""}>${f}</option>
                      `).join("")}
                    </select>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      `},submitHandoffPacket(n){n&&n.preventDefault();const t=this.getActive();if(!t)return;const a=(document.getElementById("hoTitle")?.value||"").trim(),r=(document.getElementById("hoTrack")?.value||"Ortaq").trim(),o=(document.getElementById("hoSpeaker")?.value||"").trim(),d=(document.getElementById("hoDateTime")?.value||"").trim();if(!a||!o||!d)return;const s=typeof e.getClubData=="function"?e.getClubData():{};s.coordinatorHandoffs=Array.isArray(s.coordinatorHandoffs)?s.coordinatorHandoffs:[];const u={id:`ho-${Date.now()}`,title:a,track:r,speaker:o,dateTime:d,posterDone:!1,reminderDone:!1,recapDone:!1,createdBy:`${t.fullName} (${t.roleLabel})`,createdAt:new Date().toISOString()};s.coordinatorHandoffs.unshift(u),typeof e.saveClubData=="function"&&e.saveClubData(s),typeof e.publishCloudSyncEvent=="function"&&e.publishCloudSyncEvent({eventId:`evt-ho-${Date.now()}`,action:"COORD_HANDOFF_UPDATED",handoff:u,actorName:t.fullName,timestamp:Date.now()}),this.renderSk08OpsSuite(),typeof e.showToast=="function"&&e.showToast("\u2705 48-saatl\u0131q m\u0259lumat paketi Media Koordinatoruna \xF6t\xFCr\xFCld\xFC!","success")},toggleHandoffStep(n,t){const a=typeof e.getClubData=="function"?e.getClubData():{};a.coordinatorHandoffs=Array.isArray(a.coordinatorHandoffs)?a.coordinatorHandoffs:[];const r=a.coordinatorHandoffs.find(o=>o&&o.id===n);r&&(r[t]=!r[t],r.updatedAt=new Date().toISOString(),typeof e.saveClubData=="function"&&e.saveClubData(a),typeof e.publishCloudSyncEvent=="function"&&e.publishCloudSyncEvent({eventId:`evt-ho-upd-${Date.now()}`,action:"COORD_HANDOFF_UPDATED",handoff:r,timestamp:Date.now()}),this.renderSk08OpsSuite())},deleteHandoff(n){const t=typeof e.getClubData=="function"?e.getClubData():{};t.coordinatorHandoffs=(t.coordinatorHandoffs||[]).filter(a=>a&&a.id!==n),typeof e.saveClubData=="function"&&e.saveClubData(t),this.renderSk08OpsSuite()},submitJournalClub(n){n&&n.preventDefault();const t=this.getActive();if(!t)return;const a=(document.getElementById("jcTitle")?.value||"").trim(),r=(document.getElementById("jcJournal")?.value||"Bioinformatics / Nature").trim(),o=(document.getElementById("jcDate")?.value||"").trim(),d=(document.getElementById("jcTrekA")?.value||"Trek A (Biologiya / Kimya)").trim(),s=(document.getElementById("jcTrekB")?.value||"Trek B (\u0130T / Hesablama)").trim(),u=(document.getElementById("jcUrl")?.value||"").trim();if(!a||!o)return;const p=typeof e.getClubData=="function"?e.getClubData():{};p.journalClubSessions=Array.isArray(p.journalClubSessions)?p.journalClubSessions:[];const m={id:`jc-${Date.now()}`,month:o.slice(0,7),date:o,time:"19:30",journal:r,title:a,paperUrl:u,trekAPresenter:d,trekBPresenter:s,status:"Planla\u015Fd\u0131r\u0131l\u0131b",roomId:"journal-club",createdBy:t.fullName};p.journalClubSessions.unshift(m),typeof e.saveClubData=="function"&&e.saveClubData(p),typeof e.publishCloudSyncEvent=="function"&&e.publishCloudSyncEvent({eventId:`evt-jc-${Date.now()}`,action:"JOURNAL_CLUB_UPDATED",session:m,actorName:t.fullName,timestamp:Date.now()}),this.renderSk08OpsSuite(),e.TwoTrackCurriculumEngine&&typeof e.TwoTrackCurriculumEngine.render=="function"&&e.TwoTrackCurriculumEngine.render(),typeof e.showToast=="function"&&e.showToast("\u2705 Ayl\u0131q Journal Club sessiyas\u0131 t\u0259qvim\u0259 \u0259lav\u0259 olundu!","success")},submitPartnerEntry(n){n&&n.preventDefault();const t=this.getActive();if(!t)return;const a=(document.getElementById("ptrName")?.value||"").trim(),r=(document.getElementById("ptrCategory")?.value||"Universitet").trim(),o=(document.getElementById("ptrContact")?.value||"").trim(),d=(document.getElementById("ptrFocus")?.value||"").trim();if(!a)return;const s=typeof e.getClubData=="function"?e.getClubData():{};s.partnerPipeline=Array.isArray(s.partnerPipeline)?s.partnerPipeline:[];const u={id:`ptr-${Date.now()}`,name:a,category:r,contact:o,focus:d||"Elmi \u0259m\u0259kda\u015Fl\u0131q / seminar / m\xFC\u0259llim c\u0259lbi",status:"Ara\u015Fd\u0131r\u0131l\u0131r",addedBy:t.fullName,createdAt:new Date().toISOString()};s.partnerPipeline.unshift(u),typeof e.saveClubData=="function"&&e.saveClubData(s),typeof e.publishCloudSyncEvent=="function"&&e.publishCloudSyncEvent({eventId:`evt-ptr-${Date.now()}`,action:"PARTNER_CRM_UPDATED",partner:u,actorName:t.fullName,timestamp:Date.now()}),this.renderSk08OpsSuite(),typeof e.showToast=="function"&&e.showToast(`\u2705 "${a}" t\u0259r\u0259fda\u015F CRM siyah\u0131s\u0131na \u0259lav\u0259 edildi!`,"success")},updatePartnerStatus(n,t){const a=typeof e.getClubData=="function"?e.getClubData():{};a.partnerPipeline=Array.isArray(a.partnerPipeline)?a.partnerPipeline:[];let r=a.partnerPipeline.find(o=>o&&o.id===n);if(r)r.status=t;else{const o=this._defaultPartners().find(d=>d.id===n);if(!o)return;r={...o,status:t},a.partnerPipeline.unshift(r)}r.updatedAt=new Date().toISOString(),typeof e.saveClubData=="function"&&e.saveClubData(a),typeof e.publishCloudSyncEvent=="function"&&e.publishCloudSyncEvent({eventId:`evt-ptr-st-${Date.now()}`,action:"PARTNER_CRM_UPDATED",partner:r,timestamp:Date.now()}),this.renderSk08OpsSuite()},exportPartnersCsv(){const n=this.getPartnersList(),t=s=>`"${String(s||"").replace(/"/g,'""')}"`,a=[["Qurum/Alim","Kateqoriya","Status","\u018Flaq\u0259/LinkedIn","\u018Fm\u0259kda\u015Fl\u0131q \u0130stiqam\u0259ti","\u018Flav\u0259 Ed\u0259n"].map(t).join(","),...n.map(s=>[s.name,s.category,s.status,s.contact,s.focus,s.addedBy].map(t).join(","))],r=new Blob(["\uFEFF"+a.join(`
`)],{type:"text/csv;charset=utf-8;"}),o=URL.createObjectURL(r),d=document.createElement("a");d.href=o,d.download=`CMSS_Terefdas_CRM_${new Date().toISOString().slice(0,10)}.csv`,d.click(),setTimeout(()=>URL.revokeObjectURL(o),1e3)}};e.CoordinatorPortal=M})(typeof window<"u"?window:globalThis);
