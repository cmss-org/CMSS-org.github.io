(function(e){"use strict";function l(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const M={getActive(){return typeof e.getActiveCoordinator=="function"?e.getActiveCoordinator():null},renderDashboard(){const i=this.getActive(),a=document.getElementById("coordinatorPortalLockedNotice"),t=document.getElementById("coordinatorActiveDashboard");if(!i){a&&a.classList.remove("hidden"),t&&t.classList.add("hidden");return}a&&a.classList.add("hidden"),t&&t.classList.remove("hidden");const r=i.track==="media",o=i.track==="operations",c=o?"border-cyan-500/45":r?"border-purple-500/45":"border-teal-500/45",n=o?"from-cyan-950/50 via-slate-900/95 to-indigo-950/50":r?"from-purple-950/50 via-slate-900/95 to-slate-900/95":"from-teal-950/50 via-slate-900/95 to-slate-900/95",p=o?"bg-cyan-500/20 text-cyan-200 border-cyan-500/40":r?"bg-purple-500/20 text-purple-200 border-purple-500/40":"bg-teal-500/20 text-teal-200 border-teal-500/40",s=o?"fa-diagram-project text-cyan-300":r?"fa-bullhorn text-purple-300":"fa-microscope text-teal-300",f=document.getElementById("coordinatorHeroCard");f&&(f.className=`glass-panel p-6 sm:p-8 rounded-3xl border ${c} bg-gradient-to-br ${n} shadow-2xl space-y-6`);const x=document.getElementById("coordinatorTrackBadge");x&&(x.className=`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-extrabold uppercase tracking-wider ${p}`,x.innerHTML=`<i class="fa-solid ${s}"></i> <span>${l(i.trackTitle)}</span>`);const u=(g,E)=>{const D=document.getElementById(g);D&&(D.innerText=E)};u("coordinatorDisplayName",i.fullName||"CMSS Koordinatoru"),u("coordinatorDisplayUsername","@"+(i.username||"koordinator")),u("coordinatorDisplayMeta",`${i.affiliation||"CarboxMol Scientific Society (CMSS)"} | ${i.roleLabel}`);const v=document.getElementById("coordinatorAvatarImg");v&&(v.src=i.photo||"assets/images/cmss_logo.png");const m=e.CMSS&&e.CMSS.store&&typeof e.CMSS.store.getCanonicalCollections=="function"?e.CMSS.store.getCanonicalCollections():null,b=typeof e.getClubData=="function"?e.getClubData():{},d=m?m.counts.activeMembersCount:(b.members||[]).length,y=m?m.counts.teachersTotal:(b.teachers||[]).length,h=(b.meetings||[]).filter(g=>g&&g.status==="live").length,k=(b.meetingRequests||[]).filter(g=>g&&g.status==="pending").length;u("coordMetricMembers",String(d)),u("coordMetricTeachers",String(y)),u("coordMetricLiveClasses",String(h)),u("coordMetricPendingReqs",String(k));const C=document.getElementById("coordOrganizerTitle"),S=document.getElementById("coordOrganizerSubtitle"),T=document.getElementById("coordEventType");C&&S&&(r?(C.innerText="Manual T\u0259lim, T\u0259dbir v\u0259 Media Elan\u0131 T\u0259\u015Fkili",S.innerText="Media Koordinatoru olaraq yeni t\u0259lim, seminar, orientasiya v\u0259 ya elmi media elan\u0131n\u0131 manual \u0259lav\u0259 edin \u2014 d\u0259rhal c\u0259miyy\u0259tin T\u0259dbirl\u0259r v\u0259 Elanlar b\xF6lm\u0259sind\u0259 d\u0259rc olunsun."):(C.innerText="Manual Elmi T\u0259lim, Seminar v\u0259 Laboratoriya D\u0259rsi T\u0259\u015Fkili",S.innerText="Elm Koordinatoru olaraq iki-trekli sillabus (Biologiya/Kimya & \u0130T), Journal Club v\u0259 praktiki bioinformatika t\u0259liml\u0259rini manual yarad\u0131n v\u0259 c\u0259dv\u0259l\u0259 \u0259lav\u0259 edin.")),T&&(T.value=r?"Media & T\u0259lim Elan\u0131":"Elmi T\u0259lim & Seminar");const w=document.getElementById("coordinatorTrackWorkspaceBody");w&&(r?w.innerHTML=`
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
          `:w.innerHTML=`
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
          `),e.BioMeetEngine&&typeof e.BioMeetEngine.renderPortalMeetings=="function"&&e.BioMeetEngine.renderPortalMeetings("coordinator"),e.BioMeetEngine&&typeof e.BioMeetEngine.renderMeetingRequestsForPortal=="function"&&e.BioMeetEngine.renderMeetingRequestsForPortal("coordinatorMeetingRequestsContainer","coordinator"),this.renderSk08OpsSuite(),this.renderManualTrainingsList(),this.renderCouncilDecisions()},renderCouncilDecisions(){const i=document.getElementById("coordinatorCouncilDecisionsPanel");if(!i)return;const a=this.getActive(),t=typeof e.getClubData=="function"?e.getClubData():{},r=typeof e.getCoordinatorRoster=="function"?e.getCoordinatorRoster():[],o=Array.isArray(t.councilDecisions)?t.councilDecisions:[],c=a?String(a.username||"").toLowerCase():"";i.innerHTML=`
        <div class="glass-panel p-5 sm:p-6 rounded-3xl border border-teal-500/35 bg-gradient-to-br from-slate-900/95 via-slate-950/95 to-teal-950/30 space-y-5 shadow-xl">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/15 border border-teal-500/35 text-teal-300 text-[10px] font-extrabold uppercase tracking-wider">
                <i class="fa-solid fa-scale-balanced"></i> Kollektiv Q\u0259rarverm\u0259 M\u0259rk\u0259zi (${r.length} Koordinator)
              </span>
              <h3 class="text-base sm:text-lg font-extrabold text-white mt-1.5">Koordinatorlar \u015Euras\u0131 \u2014 M\xFCzakir\u0259, D\u0259y\u0259rl\u0259ndirm\u0259 v\u0259 Konsensus</h3>
              <p class="text-xs text-slate-400 mt-0.5">H\u0259r bir q\u0259rar b\xFCt\xFCn koordinatorlar\u0131n (${r.map(n=>l(n.fullName)).join(", ")}) m\xFCzakir\u0259si v\u0259 birg\u0259 raz\u0131l\u0131\u011F\u0131 il\u0259 t\u0259sdiql\u0259nir.</p>
            </div>
          </div>

          <form onsubmit="CoordinatorPortal.submitCouncilProposal(event)" class="grid grid-cols-1 md:grid-cols-12 gap-3 p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
            <input id="councilPropTitle" type="text" required placeholder="Yeni q\u0259rar / t\u0259klif m\xF6vzusu..." class="md:col-span-4 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:border-teal-400 outline-none" />
            <input id="councilPropSummary" type="text" required placeholder="M\xFCzakir\u0259 \xFC\xE7\xFCn \u0259sasland\u0131rma v\u0259 detallar..." class="md:col-span-6 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:border-teal-400 outline-none" />
            <button type="submit" class="md:col-span-2 px-3 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-xs transition">
              T\u0259klif \u018Flav\u0259 Et
            </button>
          </form>

          <div class="space-y-3">
            ${o.length===0?'<p class="text-xs text-slate-400">H\u0259l\u0259lik qeyd\u0259 al\u0131nm\u0131\u015F \u015Fura q\u0259rar\u0131 yoxdur.</p>':o.map(n=>{const p=n.votes||{},s=r.filter(v=>p[String(v.username||"").toLowerCase()]==="Raz\u0131yam").length,f=r.length>0&&s===r.length,x=f?"T\u0259sdiql\u0259ndi (Kollektiv Konsensus)":n.status||"M\xFCzakir\u0259 v\u0259 D\u0259y\u0259rl\u0259ndirm\u0259d\u0259",u=f?"bg-emerald-500/20 text-emerald-300 border-emerald-500/40":"bg-amber-500/15 text-amber-300 border-amber-500/40";return`
                <div class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-3">
                  <div class="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 class="text-sm font-extrabold text-white">${l(n.title)}</h4>
                      <p class="text-xs text-slate-300 mt-1">${l(n.summary)}</p>
                      <div class="text-[11px] text-slate-500 mt-1">T\u0259klif ed\u0259n: ${l(n.proposedBy||"Koordinator")} | Tarix: ${l(n.createdAt||"")}</div>
                    </div>
                    <span class="px-2.5 py-1 rounded-full border text-[10px] font-extrabold ${u}">${l(x)} (${s}/${r.length})</span>
                  </div>
                  <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80 text-[11px]">
                    ${r.map(v=>{const m=String(v.username||"").toLowerCase(),b=p[m]||"G\xF6zl\u0259yir";return`<span class="px-2 py-0.5 rounded-lg border ${b==="Raz\u0131yam"?"border-emerald-500/40 text-emerald-300 bg-emerald-950/40":b==="D\u0259yi\u015Fiklik"?"border-amber-500/40 text-amber-300 bg-amber-950/40":"border-slate-700 text-slate-400 bg-slate-900"}">${l(v.fullName)}: <strong>${l(b)}</strong></span>`}).join("")}
                  </div>
                  ${c?`
                    <div class="flex flex-wrap items-center gap-2 pt-1">
                      <button type="button" onclick="CoordinatorPortal.voteCouncilDecision('${l(n.id)}', 'Raz\u0131yam')" class="px-2.5 py-1 rounded-lg bg-emerald-600/25 hover:bg-emerald-600/40 border border-emerald-500/40 text-emerald-200 text-[11px] font-bold transition">Raz\u0131yam</button>
                      <button type="button" onclick="CoordinatorPortal.voteCouncilDecision('${l(n.id)}', 'M\xFCzakir\u0259d\u0259')" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-[11px] font-bold transition">M\xFCzakir\u0259d\u0259</button>
                      <button type="button" onclick="CoordinatorPortal.voteCouncilDecision('${l(n.id)}', 'D\u0259yi\u015Fiklik')" class="px-2.5 py-1 rounded-lg bg-amber-600/20 hover:bg-amber-600/35 border border-amber-500/40 text-amber-200 text-[11px] font-bold transition">D\u0259yi\u015Fiklik T\u0259klif Edir\u0259m</button>
                    </div>
                  `:""}
                </div>
              `}).join("")}
          </div>
        </div>
      `},submitCouncilProposal(i){i&&i.preventDefault();const a=this.getActive();if(!a)return;const t=(document.getElementById("councilPropTitle")?.value||"").trim(),r=(document.getElementById("councilPropSummary")?.value||"").trim();if(!t||!r)return;const o=typeof e.getClubData=="function"?e.getClubData():{};o.councilDecisions=Array.isArray(o.councilDecisions)?o.councilDecisions:[];const c=String(a.username||"").toLowerCase(),n={id:"dec-"+Date.now(),title:t,summary:r,proposedBy:a.fullName,status:"M\xFCzakir\u0259 v\u0259 D\u0259y\u0259rl\u0259ndirm\u0259d\u0259",createdAt:new Date().toISOString().slice(0,10),updatedAt:new Date().toISOString(),votes:{[c]:"Raz\u0131yam"},notes:[]};o.councilDecisions.unshift(n),typeof e.saveClubData=="function"&&e.saveClubData(o),typeof e.publishCloudSyncEventAsync=="function"&&e.publishCloudSyncEventAsync({eventId:"evt-cdec-"+Date.now(),action:"COUNCIL_DECISION_UPDATED",decision:n,timestamp:Date.now()}).catch(()=>{});const p=document.getElementById("councilPropTitle"),s=document.getElementById("councilPropSummary");p&&(p.value=""),s&&(s.value=""),this.renderCouncilDecisions(),typeof e.showToast=="function"&&e.showToast("Yeni kollektiv q\u0259rar t\u0259klifi Koordinatorlar \u015Euras\u0131na \u0259lav\u0259 olundu.","success")},voteCouncilDecision(i,a){const t=this.getActive();if(!t)return;const r=typeof e.getClubData=="function"?e.getClubData():{},o=(r.councilDecisions||[]).find(s=>s&&s.id===i);if(!o)return;const c=String(t.username||"").toLowerCase();o.votes=o.votes||{},o.votes[c]=a,o.updatedAt=new Date().toISOString();const n=typeof e.getCoordinatorRoster=="function"?e.getCoordinatorRoster():[],p=n.length>0&&n.every(s=>o.votes[String(s.username||"").toLowerCase()]==="Raz\u0131yam");o.status=p?"T\u0259sdiql\u0259ndi (Kollektiv Konsensus)":"M\xFCzakir\u0259 v\u0259 D\u0259y\u0259rl\u0259ndirm\u0259d\u0259",typeof e.saveClubData=="function"&&e.saveClubData(r),typeof e.publishCloudSyncEventAsync=="function"&&e.publishCloudSyncEventAsync({eventId:"evt-cvote-"+Date.now(),action:"COUNCIL_DECISION_UPDATED",decision:o,timestamp:Date.now()}).catch(()=>{}),this.renderCouncilDecisions(),typeof e.showToast=="function"&&e.showToast(`R\u0259yiniz qeyd\u0259 al\u0131nd\u0131: ${a}.`,"success")},submitManualTraining(i){i&&i.preventDefault();const a=this.getActive();if(!a){typeof e.showToast=="function"&&e.showToast("\u018Fvv\u0259lc\u0259 Koordinator panelin\u0259 daxil olun.","warning");return}const t=(document.getElementById("coordEventTitle")?.value||"").trim(),r=(document.getElementById("coordEventType")?.value||"").trim()||(a.track==="media"?"Media & T\u0259lim Elan\u0131":"Elmi T\u0259lim & Seminar"),o=(document.getElementById("coordEventDate")?.value||"").trim(),c=(document.getElementById("coordEventTime")?.value||"").trim()||"19:00",n=(document.getElementById("coordEventLocation")?.value||"").trim()||"BioMeet Onlayn Studiya",p=(document.getElementById("coordEventSpeaker")?.value||"").trim()||`${a.fullName} (${a.roleLabel})`,s=(document.getElementById("coordEventDesc")?.value||"").trim(),f=!!document.getElementById("coordEventCreateBioMeet")?.checked,x=(document.getElementById("coordEventRoomId")?.value||"general-lecture").trim();if(!t||!o){typeof e.showToast=="function"&&e.showToast("T\u0259limin ad\u0131n\u0131 v\u0259 tarixini daxil edin.","warning");return}const u=typeof e.getClubData=="function"?e.getClubData():{};u.events=Array.isArray(u.events)?u.events:[];const v={id:`ev-coord-${Date.now()}`,title:t,type:r,date:o,time:c,location:n,speaker:p,description:s||`${a.roleLabel} t\u0259r\u0259find\u0259n t\u0259\u015Fkil edilmi\u015F r\u0259smi CMSS t\u0259limi.`,status:"upcoming",badge:a.track==="media"?"Media Koordinatoru | T\u0259lim":"Elm Koordinatoru | T\u0259lim",organizedBy:a.fullName,organizedByRole:a.roleLabel,organizedByTrack:a.track,createdAt:new Date().toISOString()};u.events.unshift(v),u.teacherAnnouncements=Array.isArray(u.teacherAnnouncements)?u.teacherAnnouncements:[];const m={id:`ann-coord-${Date.now()}`,title:`[${a.roleLabel}] ${t}`,content:`${s||"Yeni t\u0259lim / d\u0259rs elan olundu."} | Tarix: ${o} (${c}) | M\u0259kan: ${n} | Spiker: ${p}`,author:a.fullName,authorRole:a.roleLabel,category:a.track==="media"?"Media & T\u0259dbir":"Elmi T\u0259lim",date:new Date().toISOString().slice(0,10),createdAt:Date.now()};u.teacherAnnouncements.unshift(m);let b=null;if(f&&e.BioMeetEngine){const y=Array.isArray(e.BIOMEET_ROOMS)?e.BIOMEET_ROOMS:[],h=y.find(C=>C.id===x)||y[0]||{id:"general-lecture",name:"\xDCmumi Elmi M\xFChazir\u0259 Zal\u0131"},k=e.BioMeetEngine.links?e.BioMeetEngine.links.mintFreshSession(h.id,`coordinator:${a.username}`):{sessionId:`cmss-${Date.now().toString(36)}`};b={id:`meet_coord_${Date.now()}`,title:t,room:h.name,roomId:h.id,sessionId:k.sessionId,meetingCode:k.sessionId,hostName:p,hostRole:a.roleLabel,hostOwnerKey:`coordinator:${String(a.username||"").toLowerCase()}`,hostBadge:a.track==="media"?"Media Koordinatoru":"Elm Koordinatoru",hostBadgeColor:a.track==="media"?"bg-purple-500/20 text-purple-300 border-purple-500/40":"bg-teal-500/20 text-teal-300 border-teal-500/40",date:o,startTime:c,durationMinutes:60,status:"scheduled",attendeesCount:1,maxAttendees:100,agenda:s||`${a.roleLabel} t\u0259r\u0259find\u0259n planla\u015Fd\u0131r\u0131lm\u0131\u015F r\u0259smi CMSS t\u0259limi.`,allowStudentMic:!0,isRecorded:!0,meetingType:r},u.meetings=Array.isArray(u.meetings)?u.meetings:[],u.meetings.unshift(b)}typeof e.saveClubData=="function"&&e.saveClubData(u),typeof e.initEventsView=="function"&&e.initEventsView(),e.BioMeetEngine&&typeof e.BioMeetEngine.renderMeetings=="function"&&(e.BioMeetEngine.renderMeetings(),e.BioMeetEngine.renderPortalMeetings("coordinator")),typeof e.publishCloudSyncEvent=="function"&&e.publishCloudSyncEvent({eventId:`evt-coord-ev-${Date.now()}`,action:"COORDINATOR_EVENT_CREATED",event:v,announcement:m,meeting:b,actorName:a.fullName,actorRole:a.roleLabel,timestamp:Date.now()});const d=document.getElementById("coordManualTrainingForm");d&&d.reset(),this.renderManualTrainingsList(),typeof e.showToast=="function"&&e.showToast(`"${t}" t\u0259limi u\u011Furla yarad\u0131ld\u0131${f?" v\u0259 BioMeet c\u0259dv\u0259lin\u0259 \u0259lav\u0259 olundu":""}!`,"success")},deleteManualTraining(i){if(!this.getActive()||!i||!confirm("Bu t\u0259lim elan\u0131n\u0131 siyah\u0131dan silm\u0259k ist\u0259diyiniz\u0259 \u0259minsiniz?"))return;const t=typeof e.getClubData=="function"?e.getClubData():{};t.events=(t.events||[]).filter(r=>r&&r.id!==i),typeof e.saveClubData=="function"&&e.saveClubData(t),typeof e.initEventsView=="function"&&e.initEventsView(),this.renderManualTrainingsList(),typeof e.showToast=="function"&&e.showToast("T\u0259lim qeydi silindi.","info")},renderManualTrainingsList(){const i=document.getElementById("coordManualTrainingsList");if(!i)return;const t=((typeof e.getClubData=="function"?e.getClubData():{}).events||[]).filter(r=>r&&r.id);if(t.length===0){i.innerHTML=`
          <div class="p-6 text-center rounded-2xl bg-slate-950/70 border border-dashed border-slate-800 text-xs text-slate-400">
            H\u0259l\u0259 manual \u0259lav\u0259 edilmi\u015F t\u0259lim yoxdur. Yuxar\u0131dak\u0131 formadan ilk t\u0259liminizi t\u0259\u015Fkil ed\u0259 bil\u0259rsiniz.
          </div>
        `;return}i.innerHTML=t.slice(0,12).map(r=>{const o=String(r.id||"").startsWith("ev-coord-");return`
          <div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-teal-500/40 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="space-y-1 min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/15 text-teal-300 border border-teal-500/35">${l(r.type||"T\u0259lim")}</span>
                <span class="text-[11px] font-mono text-amber-300">${l(r.date||"")}${r.time?" | "+l(r.time):""}</span>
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
        `}).join("")},_defaultPartners(){return[{id:"ptr-wcu",name:"Q\u0259rbi Kaspi Universiteti (WCU)",category:"Universitet",contact:"T\u0259bi\u0259t Elml\u0259ri Kafedras\u0131 / TGT",focus:"\u0130lk T\u0259m\u0259l Universitet T\u0259r\u0259fda\u015F\u0131 | Auditoriya & Laboratoriya D\u0259st\u0259yi",status:"Aktiv T\u0259r\u0259fda\u015F",addedBy:"CMSS R\u0259hb\u0259rliyi"},{id:"ptr-imb",name:"AR ETN Molekulyar Biologiya \u0130nstitutu",category:"Elmi-T\u0259dqiqat \u0130nstitutu",contact:"Hesablama Struktur Biologiyas\u0131 Lab (Prof. Q. M\xFCr\u015F\xFCdov)",focus:"Carbox & CarboxMol t\u0259dqiqatlar\u0131, birg\u0259 elmi m\u0259qal\u0259 v\u0259 mentorluq",status:"Aktiv T\u0259r\u0259fda\u015F",addedBy:"CMSS R\u0259hb\u0259rliyi"},{id:"ptr-mrc-lmb",name:"MRC Laboratory of Molecular Biology (Kembric, UK)",category:"Beyn\u0259lxalq \u0130nstitut",contact:"Prof. Q\u0259rib M\xFCr\u015F\xFCdov (Qrup R\u0259hb\u0259ri)",focus:"Beyn\u0259lxalq qonaq m\xFChazir\u0259l\u0259ri v\u0259 kristalloqrafiya metodologiyas\u0131",status:"Aktiv T\u0259r\u0259fda\u015F",addedBy:"CMSS R\u0259hb\u0259rliyi"},{id:"ptr-cu-anschutz",name:"University of Colorado Anschutz Medical Campus (AB\u015E)",category:"Beyn\u0259lxalq \u0130nstitut",contact:"Elbay \u018Fliyev, MSc (Senior Data Scientist)",focus:"Biotibbi data elmi, genomika seminarlar\u0131 v\u0259 m\u0259qal\u0259 mentorlu\u011Fu",status:"Aktiv T\u0259r\u0259fda\u015F",addedBy:"CMSS R\u0259hb\u0259rliyi"}]},getPartnersList(){const i=typeof e.getClubData=="function"?e.getClubData():{},t=[...Array.isArray(i.partnerPipeline)?i.partnerPipeline:[]];return this._defaultPartners().forEach(r=>{t.some(o=>o&&o.id===r.id)||t.push(r)}),t},getJournalClubList(){if(e.TwoTrackCurriculumEngine&&typeof e.TwoTrackCurriculumEngine.getJournalClubSessions=="function")return e.TwoTrackCurriculumEngine.getJournalClubSessions();const i=typeof e.getClubData=="function"?e.getClubData():{};return Array.isArray(i.journalClubSessions)?i.journalClubSessions:[]},renderSk08OpsSuite(){const i=document.getElementById("coordinatorSk08OpsSuite");if(!i)return;if(!this.getActive()){i.innerHTML="";return}const t=typeof e.getClubData=="function"?e.getClubData():{},r=e.CMSS&&e.CMSS.store&&typeof e.CMSS.store.getCanonicalCollections=="function"?e.CMSS.store.getCanonicalCollections():null,o=r?r.activeMembers:t.members||[],c=o.filter(d=>d&&d.track==="trek_a").length,n=o.filter(d=>d&&d.track==="trek_b").length,p=Array.isArray(t.tasks)?t.tasks:[],s=p.reduce((d,y)=>d+(Array.isArray(y&&y.submissions)?y.submissions.length:0),0),f=Array.isArray(t.coordinatorHandoffs)?t.coordinatorHandoffs:[],x=this.getJournalClubList(),u=this.getPartnersList(),v=u.filter(d=>d&&d.status==="Aktiv T\u0259r\u0259fda\u015F").length,m=o.filter(d=>this._isWcuMember(d)).length,b=o.length-m;i.innerHTML=`
        <!-- 1. SK-08 & ELM-01 Live Monthly KPI Strip -->
        <div class="glass-panel p-5 sm:p-6 rounded-3xl border border-indigo-500/35 bg-gradient-to-br from-indigo-950/25 via-slate-950/90 to-slate-900/95 space-y-4 shadow-xl">
          <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-indigo-300 flex items-center gap-1.5">
                <i class="fa-solid fa-gauge-high text-indigo-400"></i> CMSS-2026/SK-08 &amp; ELM-01 | \xD6l\xE7\xFCl\u0259 Bil\u0259n U\u011Fur G\xF6st\u0259ricil\u0259ri (KPI)
              </span>
              <h3 class="text-base sm:text-xl font-extrabold text-white mt-0.5">Koordinatorlar \u0130dar\u0259etm\u0259 Paneli (Planla - Haz\u0131rla - \u0130cra Et - \xD6l\xE7 - T\u0259kmill\u0259\u015Fdir)</h3>
            </div>
            <span class="px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/35 text-[11px] font-extrabold">
              <i class="fa-solid fa-clock mr-1"></i> R\u0259smi G\xF6r\xFC\u015F: H\u0259r Bazar 19:00
            </span>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
            <div class="p-3.5 rounded-2xl bg-slate-950/85 border border-slate-800 space-y-1">
              <span class="text-[10px] text-slate-400 font-bold block">\u0130ki-Trekli Yerl\u0259\u015Fdirm\u0259</span>
              <div class="text-sm font-black text-white font-mono">
                <span class="text-emerald-400">A: ${c}</span> / <span class="text-cyan-400">B: ${n}</span>
              </div>
              <span class="text-[10px] text-slate-500 block">WCU: ${m} | Qeyri-WCU: ${b}</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-950/85 border border-slate-800 space-y-1">
              <span class="text-[10px] text-slate-400 font-bold block">Tap\u015F\u0131r\u0131q T\u0259hvili (\u226575%)</span>
              <div class="text-sm font-black text-teal-300 font-mono">${s} h\u0259ll / ${p.length} tap\u015F\u0131r\u0131q</div>
              <span class="text-[10px] text-slate-500 block">0\u2013100 f\u0259rdi qiym\u0259tl\u0259ndirm\u0259</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-950/85 border border-slate-800 space-y-1">
              <span class="text-[10px] text-slate-400 font-bold block">Journal Club (\u22651/ay)</span>
              <div class="text-sm font-black text-purple-300 font-mono">${x.length} sessiya</div>
              <span class="text-[10px] text-slate-500 block">Trek A + Trek B t\u0259qdimat\u0131</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-950/85 border border-slate-800 space-y-1">
              <span class="text-[10px] text-slate-400 font-bold block">48s Elm -> Media Z\u0259nciri</span>
              <div class="text-sm font-black text-amber-300 font-mono">${f.length} paket</div>
              <span class="text-[10px] text-slate-500 block">Afi\u015Fa -> 24s/1s -> 48s Recap</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-950/85 border border-slate-800 space-y-1">
              <span class="text-[10px] text-slate-400 font-bold block">T\u0259r\u0259fda\u015F &amp; S\u0259naye CRM</span>
              <div class="text-sm font-black text-emerald-300 font-mono">${u.length} qurum</div>
              <span class="text-[10px] text-slate-500 block">${v} aktiv t\u0259r\u0259fda\u015F</span>
            </div>
          </div>

          <!-- Zero-PII Institutional Participation & Archived Governance Reference Bar -->
          <div class="pt-3 border-t border-slate-800/80 grid grid-cols-1 lg:grid-cols-12 gap-3 items-center text-xs">
            <div class="lg:col-span-7 space-y-1.5">
              <div class="text-[11px] font-bold text-teal-300 flex items-center gap-1.5">
                <i class="fa-solid fa-folder-tree"></i> Arxivl\u0259\u015Fdirilmi\u015F \u0130dar\u0259etm\u0259, Sillabus v\u0259 \u0130\u015Ftirak Bazas\u0131 (M\u0259xfilik-Qorumal\u0131)
              </div>
              <div class="flex flex-wrap gap-1.5 text-[10px]">
                <span class="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-700 text-slate-300">CMSS-2026/ELM-01 (Elmi Koordinator Hesabat\u0131)</span>
                <span class="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-700 text-slate-300">CMSS-2026/SK-08 (Koordinator R\u0259hb\u0259ri)</span>
                <span class="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-700 text-slate-300">\u0130ki-Trekli Sillabus Hesabat\u0131</span>
                <a href="docs/09_Carbox_ve_CarboxMol_Umumi_Sened.pdf" target="_blank" rel="noopener noreferrer" class="px-2 py-0.5 rounded-md bg-cyan-950/70 border border-cyan-700/60 text-cyan-200 hover:bg-cyan-900 transition">Carbox &amp; CarboxMol (PDF)</a>
                <a href="docs/10_Molecular_Docking_12_Heftelik_Sillabus.pdf" target="_blank" rel="noopener noreferrer" class="px-2 py-0.5 rounded-md bg-emerald-950/70 border border-emerald-700/60 text-emerald-200 hover:bg-emerald-900 transition">Docking 12 H\u0259ft\u0259 (PDF)</a>
              </div>
            </div>
            <div class="lg:col-span-5 flex flex-wrap lg:justify-end gap-2">
              <button type="button" onclick="CoordinatorPortal.exportParticipationSummaryCsv('wcu')"
                class="px-3 py-1.5 rounded-xl bg-blue-950/80 hover:bg-blue-900 text-cyan-200 border border-cyan-500/40 text-[11px] font-bold transition flex items-center gap-1.5"
                title="\u015E\u0259xsi login, \u015Fifr\u0259 v\u0259 telefon n\xF6mr\u0259si olmadan WCU akademik x\xFClas\u0259 CSV ixrac\u0131">
                <i class="fa-solid fa-file-csv text-cyan-300"></i> WCU X\xFClas\u0259 (${m})
              </button>
              <button type="button" onclick="CoordinatorPortal.exportParticipationSummaryCsv('non_wcu')"
                class="px-3 py-1.5 rounded-xl bg-teal-950/80 hover:bg-teal-900 text-teal-200 border border-teal-500/40 text-[11px] font-bold transition flex items-center gap-1.5"
                title="\u015E\u0259xsi login, \u015Fifr\u0259 v\u0259 telefon n\xF6mr\u0259si olmadan Qeyri-WCU akademik x\xFClas\u0259 CSV ixrac\u0131">
                <i class="fa-solid fa-file-csv text-teal-300"></i> Qeyri-WCU X\xFClas\u0259 (${b})
              </button>
            </div>
          </div>
        </div>

        <!-- 2. 48-Hour Elm -> Media Handoff Chain -->
        <div class="glass-panel p-5 sm:p-6 rounded-3xl border border-teal-500/35 space-y-5 shadow-xl">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-teal-400">SK-08 Prinsip #2 | Elm <-> Media M\u0259lumat Z\u0259nciri</span>
              <h3 class="text-base sm:text-xl font-extrabold text-white mt-0.5">48-Saatl\u0131q D\u0259rs &amp; T\u0259dbir \xD6t\xFCrm\u0259 Paketi</h3>
              <p class="text-xs text-slate-400 mt-0.5">Elmi Koordinator d\u0259rsd\u0259n \u0259n az\u0131 48 saat \u0259vv\u0259l t\u0259sdiql\u0259nmi\u015F m\xF6vzu, spiker titulu v\u0259 materiallar\u0131 bura \u0259lav\u0259 edir -> Media Koordinatoru afi\u015Fa, 24s/1s xat\u0131rlatma v\u0259 48s recap m\u0259rh\u0259l\u0259l\u0259rini qeyd edir.</p>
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
            ${f.length===0?`
              <div class="p-4 rounded-2xl bg-slate-950/70 border border-dashed border-slate-800 text-slate-400 text-center">
                H\u0259l\u0259 48-saatl\u0131q \xF6t\xFCrm\u0259 paketi yoxdur. Yuxar\u0131dak\u0131 formadan ilk d\u0259rs m\u0259lumat paketini Media Koordinatoruna \xF6t\xFCr\xFCn.
              </div>
            `:f.slice(0,10).map(d=>`
              <div class="p-4 rounded-2xl bg-slate-950/85 border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div class="space-y-1 min-w-0">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/15 text-teal-300 border border-teal-500/35">${l(d.track||"Ortaq")}</span>
                    <span class="text-[11px] font-mono text-amber-300">${l(d.dateTime||"")}</span>
                    <span class="text-[10px] text-slate-400">Spiker: <strong class="text-slate-200">${l(d.speaker||"")}</strong></span>
                  </div>
                  <div class="text-sm font-extrabold text-white">${l(d.title||"")}</div>
                  <div class="text-[10px] text-slate-500">\xD6t\xFCr\u0259n: ${l(d.createdBy||"Koordinator")}</div>
                </div>
                <div class="flex items-center gap-2 flex-wrap shrink-0">
                  <button type="button" onclick="CoordinatorPortal.toggleHandoffStep('${l(d.id)}', 'posterDone')"
                    class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition ${d.posterDone?"bg-emerald-500/20 text-emerald-300 border-emerald-500/45":"bg-slate-900 text-slate-400 border-slate-700 hover:text-white"}">
                    <i class="fa-solid ${d.posterDone?"fa-check-circle":"fa-circle"} mr-1"></i> Afi\u015Fa &amp; Elan
                  </button>
                  <button type="button" onclick="CoordinatorPortal.toggleHandoffStep('${l(d.id)}', 'reminderDone')"
                    class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition ${d.reminderDone?"bg-emerald-500/20 text-emerald-300 border-emerald-500/45":"bg-slate-900 text-slate-400 border-slate-700 hover:text-white"}">
                    <i class="fa-solid ${d.reminderDone?"fa-check-circle":"fa-circle"} mr-1"></i> 24s / 1s Xat\u0131rlatma
                  </button>
                  <button type="button" onclick="CoordinatorPortal.toggleHandoffStep('${l(d.id)}', 'recapDone')"
                    class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition ${d.recapDone?"bg-purple-500/20 text-purple-200 border-purple-500/45":"bg-slate-900 text-slate-400 border-slate-700 hover:text-white"}">
                    <i class="fa-solid ${d.recapDone?"fa-check-circle":"fa-circle"} mr-1"></i> 48s Recap
                  </button>
                  <button type="button" onclick="CoordinatorPortal.deleteHandoff('${l(d.id)}')"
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
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-purple-300">Ayl\u0131q KPI | \u22651 Journal Club / Ay</span>
              <h3 class="text-base font-extrabold text-white mt-0.5">Journal Club Sessiyas\u0131 \u018Flav\u0259 Et</h3>
              <p class="text-[11px] text-slate-400 mt-0.5">\u018Flav\u0259 edil\u0259n sessiyalar birba\u015Fa sayt\u0131n Sillabus -> Ayl\u0131q Journal Club b\xF6lm\u0259sind\u0259 d\u0259rc olunur.</p>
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
              ${x.map(d=>`
                <div class="p-2.5 rounded-xl bg-slate-950/85 border border-slate-800 flex items-center justify-between gap-2">
                  <div class="min-w-0">
                    <div class="font-bold text-white truncate">${l(d.title)}</div>
                    <div class="text-[10px] text-purple-300 font-mono">${l(d.date)} | ${l(d.journal||"Jurnal")}</div>
                  </div>
                  <span class="px-2 py-0.5 rounded bg-purple-500/15 text-purple-200 border border-purple-500/30 text-[10px] font-bold shrink-0">${l(d.status||"Planla\u015Fd\u0131r\u0131l\u0131b")}</span>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Right: Partners, LinkedIn Speakers & Industry CRM -->
          <div class="lg:col-span-7 glass-panel p-5 sm:p-6 rounded-3xl border border-amber-500/35 space-y-4 shadow-xl">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span class="text-[10px] font-extrabold uppercase tracking-widest text-amber-300">SK-08 Tap\u015F\u0131r\u0131q #2 &amp; #3 | \u0130nstitusional Miras</span>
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
              ${u.map(d=>`
                <div class="p-3 rounded-2xl bg-slate-950/85 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div class="min-w-0 space-y-0.5">
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-700 text-[10px] font-bold text-cyan-300">${l(d.category||"T\u0259r\u0259fda\u015F")}</span>
                      <strong class="text-white truncate">${l(d.name)}</strong>
                    </div>
                    <div class="text-[11px] text-slate-300">${l(d.focus||"")}</div>
                    <div class="text-[10px] text-slate-500">${l(d.contact||"")}</div>
                  </div>
                  <div class="flex items-center gap-2 shrink-0">
                    <select onchange="CoordinatorPortal.updatePartnerStatus('${l(d.id)}', this.value)"
                      class="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-[11px] font-bold text-amber-200 focus:outline-none">
                      ${["Ara\u015Fd\u0131r\u0131l\u0131r","\u018Flaq\u0259 Qurulub","M\xFCzakir\u0259","Aktiv T\u0259r\u0259fda\u015F"].map(y=>`
                        <option value="${y}" ${d.status===y?"selected":""}>${y}</option>
                      `).join("")}
                    </select>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <!-- 4. Live Cross-Panel Member & Faculty Updates + Searchable Members Overview -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div class="lg:col-span-5 glass-panel p-5 sm:p-6 rounded-3xl border border-cyan-500/35 space-y-4 shadow-xl">
            <div class="flex items-center justify-between gap-2 pb-2 border-b border-slate-800">
              <div>
                <span class="text-[10px] font-extrabold uppercase tracking-widest text-cyan-300">Canl\u0131 Sinxronizasiya</span>
                <h3 class="text-base font-extrabold text-white mt-0.5">\xDCzv v\u0259 Hey\u0259t Profil Yenilikl\u0259ri</h3>
              </div>
              <span id="coordLiveUpdatesCountBadge" class="px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-200 border border-cyan-500/35 text-[10px] font-mono font-bold">
                ${(Array.isArray(t.profileChangeLog)?t.profileChangeLog:[]).length} Yenil\u0259nm\u0259
              </span>
            </div>
            <div id="coordLiveUpdatesFeed" class="space-y-2 max-h-80 overflow-y-auto pr-1 text-xs"></div>
          </div>

          <div class="lg:col-span-7 glass-panel p-5 sm:p-6 rounded-3xl border border-teal-500/35 space-y-4 shadow-xl">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
              <div>
                <span class="text-[10px] font-extrabold uppercase tracking-widest text-teal-300">T\u0259sdiqli CMSS \xDCzvl\u0259ri (Canl\u0131 M\u0259lumat)</span>
                <h3 class="text-base font-extrabold text-white mt-0.5">\xDCzvl\u0259rin Akademik Profill\u0259ri v\u0259 Yenilikl\u0259ri (${o.length} \xDCzv)</h3>
              </div>
              <input id="coordMembersSearchInput" type="text" oninput="CoordinatorPortal.renderLiveMemberUpdates(this.value)"
                placeholder="Ad, universitet, ixtisas, kurs \xFCzr\u0259 axtar..."
                class="bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-teal-400 w-full sm:w-64" />
            </div>
            <div id="coordMembersLiveList" class="space-y-2 max-h-80 overflow-y-auto pr-1 text-xs"></div>
          </div>
        </div>
      `,this.renderLiveMemberUpdates("")},renderLiveMemberUpdates(i=""){const a=document.getElementById("coordLiveUpdatesFeed"),t=document.getElementById("coordMembersLiveList"),r=document.getElementById("coordLiveUpdatesCountBadge"),o=typeof e.getClubData=="function"?e.getClubData():{};if(a){const c=(Array.isArray(o.profileChangeLog)?o.profileChangeLog:[]).filter(n=>n&&n.actionLabel&&!/şifrə/i.test(n.actionLabel));r&&(r.innerText=`${c.length} Yenil\u0259nm\u0259`),c.length===0?a.innerHTML='<div class="p-4 text-center rounded-2xl bg-slate-950/70 border border-dashed border-slate-800 text-slate-400">\xDCzvl\u0259r v\u0259 m\xFC\u0259lliml\u0259r \xF6z panell\u0259rind\u0259 profil v\u0259 ya tap\u015F\u0131r\u0131q yenil\u0259dikd\u0259 burada canl\u0131 g\xF6r\xFCn\u0259c\u0259k.</div>':a.innerHTML=c.slice(0,20).map(n=>{const p=n.actorRole==="teacher"?"M\xFC\u0259llim":n.actorRole==="coordinator"?"Koordinator":"\xDCzv",s=n.actorRole==="teacher"?"bg-indigo-500/20 text-indigo-300 border-indigo-500/35":n.actorRole==="coordinator"?"bg-purple-500/20 text-purple-300 border-purple-500/35":"bg-teal-500/20 text-teal-300 border-teal-500/35",f=n.timestamp?new Date(n.timestamp).toLocaleString("az-AZ",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}):"",x=(n.changedFields||[]).filter(u=>!/şifrə|login/i.test(String(u||"")));return`
              <div class="p-3 rounded-2xl bg-slate-950/85 border border-slate-800 space-y-1">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-1.5 min-w-0">
                    <span class="px-2 py-0.5 rounded-full text-[9px] font-bold border ${s}">${p}</span>
                    <strong class="text-white truncate">${l(n.actorName||"\u0130stifad\u0259\xE7i")}</strong>
                  </div>
                  <span class="text-[10px] font-mono text-slate-400 shrink-0">${l(f)}</span>
                </div>
                <div class="text-[11px] text-slate-300">${l(n.actionLabel)}</div>
                ${x.length?`<div class="flex flex-wrap gap-1">${x.map(u=>`<span class="px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-200 text-[9px] font-semibold">${l(u)}</span>`).join("")}</div>`:""}
              </div>
            `}).join("")}if(t){const c=e.CMSS&&e.CMSS.store&&typeof e.CMSS.store.getCanonicalCollections=="function"?e.CMSS.store.getCanonicalCollections():null;let n=c?[...c.activeMembers]:(o.members||[]).filter(s=>s&&(s.status==="Aktiv"||s.status==="T\u0259sdiql\u0259ndi"));const p=String(i||"").toLowerCase().trim();p&&(n=n.filter(s=>String(s.fullName||"").toLowerCase().includes(p)||String(s.faculty||"").toLowerCase().includes(p)||String(s.major||"").toLowerCase().includes(p)||String(s.course||"").toLowerCase().includes(p)||(Array.isArray(s.researchTracks)?s.researchTracks.join(" ").toLowerCase().includes(p):!1))),n.sort((s,f)=>{const x=s.lastProfileEditedAt?new Date(s.lastProfileEditedAt).getTime():0,u=f.lastProfileEditedAt?new Date(f.lastProfileEditedAt).getTime():0;return u!==x?u-x:String(s.fullName||"").localeCompare(String(f.fullName||""),"az")}),n.length===0?t.innerHTML='<div class="p-4 text-center rounded-2xl bg-slate-950/70 border border-dashed border-slate-800 text-slate-400">Axtar\u0131\u015Fa uy\u011Fun \xFCzv tap\u0131lmad\u0131.</div>':t.innerHTML=n.map(s=>{const f=s.track==="trek_a"?'<span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-bold">Trek A</span>':s.track==="trek_b"?'<span class="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[9px] font-bold">Trek B</span>':"",x=s.lastProfileEditedAt?`Yenil\u0259ndi: ${new Date(s.lastProfileEditedAt).toLocaleDateString("az-AZ")}`:"";return`
              <div class="p-3 rounded-2xl bg-slate-950/85 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div class="min-w-0 space-y-0.5">
                  <div class="flex items-center gap-2 flex-wrap">
                    <strong class="text-white">${l(s.fullName)}</strong>
                    ${f}
                    ${x?`<span class="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[9px] font-mono">${l(x)}</span>`:""}
                  </div>
                  <div class="text-[11px] text-slate-300 truncate">${l(s.faculty||"CMSS")} | ${l(s.major||"Biologiya")} ${s.course?"("+l(s.course)+")":""}</div>
                  ${s.yearGoal?`<div class="text-[10px] text-slate-400 truncate">${l(s.yearGoal)}</div>`:""}
                </div>
                <span class="px-2 py-0.5 rounded-lg bg-slate-900 border border-slate-800 text-[10px] text-teal-300 font-semibold shrink-0">${l(s.programmingSkill?String(s.programmingSkill).split("(")[0].trim():"Aktiv")}</span>
              </div>
            `}).join("")}},submitHandoffPacket(i){i&&i.preventDefault();const a=this.getActive();if(!a)return;const t=(document.getElementById("hoTitle")?.value||"").trim(),r=(document.getElementById("hoTrack")?.value||"Ortaq").trim(),o=(document.getElementById("hoSpeaker")?.value||"").trim(),c=(document.getElementById("hoDateTime")?.value||"").trim();if(!t||!o||!c)return;const n=typeof e.getClubData=="function"?e.getClubData():{};n.coordinatorHandoffs=Array.isArray(n.coordinatorHandoffs)?n.coordinatorHandoffs:[];const p={id:`ho-${Date.now()}`,title:t,track:r,speaker:o,dateTime:c,posterDone:!1,reminderDone:!1,recapDone:!1,createdBy:`${a.fullName} (${a.roleLabel})`,createdAt:new Date().toISOString()};n.coordinatorHandoffs.unshift(p),typeof e.saveClubData=="function"&&e.saveClubData(n),typeof e.publishCloudSyncEvent=="function"&&e.publishCloudSyncEvent({eventId:`evt-ho-${Date.now()}`,action:"COORD_HANDOFF_UPDATED",handoff:p,actorName:a.fullName,timestamp:Date.now()}),this.renderSk08OpsSuite(),typeof e.showToast=="function"&&e.showToast("48-saatl\u0131q m\u0259lumat paketi Media Koordinatoruna \xF6t\xFCr\xFCld\xFC!","success")},toggleHandoffStep(i,a){const t=typeof e.getClubData=="function"?e.getClubData():{};t.coordinatorHandoffs=Array.isArray(t.coordinatorHandoffs)?t.coordinatorHandoffs:[];const r=t.coordinatorHandoffs.find(o=>o&&o.id===i);r&&(r[a]=!r[a],r.updatedAt=new Date().toISOString(),typeof e.saveClubData=="function"&&e.saveClubData(t),typeof e.publishCloudSyncEvent=="function"&&e.publishCloudSyncEvent({eventId:`evt-ho-upd-${Date.now()}`,action:"COORD_HANDOFF_UPDATED",handoff:r,timestamp:Date.now()}),this.renderSk08OpsSuite())},deleteHandoff(i){const a=typeof e.getClubData=="function"?e.getClubData():{};a.coordinatorHandoffs=(a.coordinatorHandoffs||[]).filter(t=>t&&t.id!==i),typeof e.saveClubData=="function"&&e.saveClubData(a),this.renderSk08OpsSuite()},submitJournalClub(i){i&&i.preventDefault();const a=this.getActive();if(!a)return;const t=(document.getElementById("jcTitle")?.value||"").trim(),r=(document.getElementById("jcJournal")?.value||"Bioinformatics / Nature").trim(),o=(document.getElementById("jcDate")?.value||"").trim(),c=(document.getElementById("jcTrekA")?.value||"Trek A (Biologiya / Kimya)").trim(),n=(document.getElementById("jcTrekB")?.value||"Trek B (\u0130T / Hesablama)").trim(),p=(document.getElementById("jcUrl")?.value||"").trim();if(!t||!o)return;const s=typeof e.getClubData=="function"?e.getClubData():{};s.journalClubSessions=Array.isArray(s.journalClubSessions)?s.journalClubSessions:[];const f={id:`jc-${Date.now()}`,month:o.slice(0,7),date:o,time:"19:30",journal:r,title:t,paperUrl:p,trekAPresenter:c,trekBPresenter:n,status:"Planla\u015Fd\u0131r\u0131l\u0131b",roomId:"journal-club",createdBy:a.fullName};s.journalClubSessions.unshift(f),typeof e.saveClubData=="function"&&e.saveClubData(s),typeof e.publishCloudSyncEvent=="function"&&e.publishCloudSyncEvent({eventId:`evt-jc-${Date.now()}`,action:"JOURNAL_CLUB_UPDATED",session:f,actorName:a.fullName,timestamp:Date.now()}),this.renderSk08OpsSuite(),e.TwoTrackCurriculumEngine&&typeof e.TwoTrackCurriculumEngine.render=="function"&&e.TwoTrackCurriculumEngine.render(),typeof e.showToast=="function"&&e.showToast("Ayl\u0131q Journal Club sessiyas\u0131 t\u0259qvim\u0259 \u0259lav\u0259 olundu!","success")},submitPartnerEntry(i){i&&i.preventDefault();const a=this.getActive();if(!a)return;const t=(document.getElementById("ptrName")?.value||"").trim(),r=(document.getElementById("ptrCategory")?.value||"Universitet").trim(),o=(document.getElementById("ptrContact")?.value||"").trim(),c=(document.getElementById("ptrFocus")?.value||"").trim();if(!t)return;const n=typeof e.getClubData=="function"?e.getClubData():{};n.partnerPipeline=Array.isArray(n.partnerPipeline)?n.partnerPipeline:[];const p={id:`ptr-${Date.now()}`,name:t,category:r,contact:o,focus:c||"Elmi \u0259m\u0259kda\u015Fl\u0131q / seminar / m\xFC\u0259llim c\u0259lbi",status:"Ara\u015Fd\u0131r\u0131l\u0131r",addedBy:a.fullName,createdAt:new Date().toISOString()};n.partnerPipeline.unshift(p),typeof e.saveClubData=="function"&&e.saveClubData(n),typeof e.publishCloudSyncEvent=="function"&&e.publishCloudSyncEvent({eventId:`evt-ptr-${Date.now()}`,action:"PARTNER_CRM_UPDATED",partner:p,actorName:a.fullName,timestamp:Date.now()}),this.renderSk08OpsSuite(),typeof e.showToast=="function"&&e.showToast(`"${t}" t\u0259r\u0259fda\u015F CRM siyah\u0131s\u0131na \u0259lav\u0259 edildi!`,"success")},updatePartnerStatus(i,a){const t=typeof e.getClubData=="function"?e.getClubData():{};t.partnerPipeline=Array.isArray(t.partnerPipeline)?t.partnerPipeline:[];let r=t.partnerPipeline.find(o=>o&&o.id===i);if(r)r.status=a;else{const o=this._defaultPartners().find(c=>c.id===i);if(!o)return;r={...o,status:a},t.partnerPipeline.unshift(r)}r.updatedAt=new Date().toISOString(),typeof e.saveClubData=="function"&&e.saveClubData(t),typeof e.publishCloudSyncEvent=="function"&&e.publishCloudSyncEvent({eventId:`evt-ptr-st-${Date.now()}`,action:"PARTNER_CRM_UPDATED",partner:r,timestamp:Date.now()}),this.renderSk08OpsSuite()},_isWcuMember(i){const a=String(i&&i.university||"").toLowerCase(),t=String(i&&i.faculty||"").toLowerCase(),r=String(i&&i.email||"").toLowerCase();return a.includes("q\u0259rbi")||a.includes("kaspi")||a.includes("wcu")||a.includes("western")||r.endsWith("@wcu.edu.az")?!0:["bdu","bak\u0131 d\xF6vl\u0259t","baku state","tibb universiteti","atu","ada","azii","adnsu","x\u0259z\u0259r","khazar","bmu","dia","adau","adpu","ufaz","aberdeen","y\xFCksek","yuksek","ihtisas","mikrobiologiya","molekulyar biologiya","mbi","imb","unec","aztu","azmiu","sumqay\u0131t","sdu","banm","bsu","adu","kollec","orta m\u0259kt\u0259b","lisey","m\xFCst\u0259qil"].some(c=>a.includes(c)||t.includes(c))?!1:!!(t.includes("(wcu)")||t.includes("q\u0259rbi")||t.includes("kaspi")||t.includes("western")||t.includes("y\xFCks\u0259k texnologiyalar")||t.includes("t\u0259bi\u0259t elml\u0259ri m\u0259kt\u0259bi"))},exportParticipationSummaryCsv(i="wcu"){const a=typeof e.getClubData=="function"?e.getClubData():{},t=e.CMSS&&e.CMSS.store&&typeof e.CMSS.store.getCanonicalCollections=="function"?e.CMSS.store.getCanonicalCollections():null,r=t?t.activeMembers:a.members||[],o=i==="wcu",c=r.filter(m=>m&&(o?this._isWcuMember(m):!this._isWcuMember(m)));if(!c.length){typeof e.showToast=="function"&&e.showToast("\u0130xrac edil\u0259c\u0259k \xFCzv tap\u0131lmad\u0131.","warning");return}const n=m=>`"${String(m??"").replace(/"/g,'""')}"`,s=[["\u2116","Ad, Soyad","Universitet / \u0130nstitut","Fak\xFClt\u0259 / M\u0259kt\u0259b","\u0130xtisas","Kurs / S\u0259viyy\u0259","Trek"].map(n).join(","),...c.map((m,b)=>[b+1,m.fullName||m.name||"",m.university||(o?"Q\u0259rbi Kaspi Universiteti (WCU)":"Dig\u0259r M\xFC\u0259ssis\u0259"),m.faculty||"-",m.major||"-",m.course||"-",m.track==="trek_b"?"Trek B (\u0130T)":m.track==="trek_a"?"Trek A (T\u0259bi\u0259t Elml\u0259ri)":"Se\xE7ilm\u0259yib"].map(n).join(","))],f=o?`CMSS_WCU_Akademik_Xulase_${new Date().toISOString().slice(0,10)}.csv`:`CMSS_Qeyri_WCU_Akademik_Xulase_${new Date().toISOString().slice(0,10)}.csv`,x=new Blob(["\uFEFF"+s.join(`
`)],{type:"text/csv;charset=utf-8;"}),u=URL.createObjectURL(x),v=document.createElement("a");v.href=u,v.download=f,v.click(),setTimeout(()=>URL.revokeObjectURL(u),1e3),typeof e.showToast=="function"&&e.showToast(`${o?"WCU":"Qeyri-WCU"} \xFCzr\u0259 ${c.length} n\u0259f\u0259rlik m\u0259xfilik-qorumal\u0131 akademik x\xFClas\u0259 CSV endirildi.`,"success")},exportPartnersCsv(){const i=this.getPartnersList(),a=n=>`"${String(n||"").replace(/"/g,'""')}"`,t=[["Qurum/Alim","Kateqoriya","Status","\u018Flaq\u0259/LinkedIn","\u018Fm\u0259kda\u015Fl\u0131q \u0130stiqam\u0259ti","\u018Flav\u0259 Ed\u0259n"].map(a).join(","),...i.map(n=>[n.name,n.category,n.status,n.contact,n.focus,n.addedBy].map(a).join(","))],r=new Blob(["\uFEFF"+t.join(`
`)],{type:"text/csv;charset=utf-8;"}),o=URL.createObjectURL(r),c=document.createElement("a");c.href=o,c.download=`CMSS_Terefdas_CRM_${new Date().toISOString().slice(0,10)}.csv`,c.click(),setTimeout(()=>URL.revokeObjectURL(o),1e3)}};e.CoordinatorPortal=M})(typeof window<"u"?window:globalThis);
