(function(e){"use strict";function l(o){return String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const w={getActive(){return typeof e.getActiveCoordinator=="function"?e.getActiveCoordinator():null},renderDashboard(){const o=this.getActive(),r=document.getElementById("coordinatorPortalLockedNotice"),a=document.getElementById("coordinatorActiveDashboard");if(!o){r&&r.classList.remove("hidden"),a&&a.classList.add("hidden");return}r&&r.classList.add("hidden"),a&&a.classList.remove("hidden");const t=o.track==="media",n=t?"border-purple-500/45":"border-teal-500/45",d=t?"from-purple-950/50 via-slate-900/95 to-slate-900/95":"from-teal-950/50 via-slate-900/95 to-slate-900/95",s=t?"bg-purple-500/20 text-purple-200 border-purple-500/40":"bg-teal-500/20 text-teal-200 border-teal-500/40",p=t?"fa-bullhorn text-purple-300":"fa-microscope text-teal-300",c=document.getElementById("coordinatorHeroCard");c&&(c.className=`glass-panel p-6 sm:p-8 rounded-3xl border ${n} bg-gradient-to-br ${d} shadow-2xl space-y-6`);const f=document.getElementById("coordinatorTrackBadge");f&&(f.className=`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-extrabold uppercase tracking-wider ${s}`,f.innerHTML=`<i class="fa-solid ${p}"></i> <span>${l(o.trackTitle)}</span>`);const x=(v,M)=>{const D=document.getElementById(v);D&&(D.innerText=M)};x("coordinatorDisplayName",o.fullName||"CMSS Koordinatoru"),x("coordinatorDisplayUsername","@"+(o.username||"koordinator")),x("coordinatorDisplayMeta",`${o.affiliation||"CarboxMol Scientific Society (CMSS)"} \u2022 ${o.roleLabel}`);const u=document.getElementById("coordinatorAvatarImg");u&&(u.src=o.photo||"assets/images/cmss_logo.png");const b=e.CMSS&&e.CMSS.store&&typeof e.CMSS.store.getCanonicalCollections=="function"?e.CMSS.store.getCanonicalCollections():null,i=typeof e.getClubData=="function"?e.getClubData():{},m=b?b.counts.activeMembersCount:(i.members||[]).length,g=b?b.counts.teachersTotal:(i.teachers||[]).length,C=(i.meetings||[]).filter(v=>v&&v.status==="live").length,h=(i.meetingRequests||[]).filter(v=>v&&v.status==="pending").length;x("coordMetricMembers",String(m)),x("coordMetricTeachers",String(g)),x("coordMetricLiveClasses",String(C)),x("coordMetricPendingReqs",String(h));const y=document.getElementById("coordOrganizerTitle"),k=document.getElementById("coordOrganizerSubtitle"),S=document.getElementById("coordEventType");y&&k&&(t?(y.innerText="Manual T\u0259lim, T\u0259dbir v\u0259 Media Elan\u0131 T\u0259\u015Fkili",k.innerText="Media Koordinatoru olaraq yeni t\u0259lim, seminar, orientasiya v\u0259 ya elmi media elan\u0131n\u0131 manual \u0259lav\u0259 edin \u2014 d\u0259rhal c\u0259miyy\u0259tin T\u0259dbirl\u0259r v\u0259 Elanlar b\xF6lm\u0259sind\u0259 d\u0259rc olunsun."):(y.innerText="Manual Elmi T\u0259lim, Seminar v\u0259 Laboratoriya D\u0259rsi T\u0259\u015Fkili",k.innerText="Elm Koordinatoru olaraq iki-trekli sillabus (Biologiya/Kimya & \u0130T), Journal Club v\u0259 praktiki bioinformatika t\u0259liml\u0259rini manual yarad\u0131n v\u0259 c\u0259dv\u0259l\u0259 \u0259lav\u0259 edin.")),S&&(S.value=t?"Media & T\u0259lim Elan\u0131":"Elmi T\u0259lim & Seminar");const T=document.getElementById("coordinatorTrackWorkspaceBody");T&&(t?T.innerHTML=`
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
          `),e.BioMeetEngine&&typeof e.BioMeetEngine.renderPortalMeetings=="function"&&e.BioMeetEngine.renderPortalMeetings("coordinator"),e.BioMeetEngine&&typeof e.BioMeetEngine.renderMeetingRequestsForPortal=="function"&&e.BioMeetEngine.renderMeetingRequestsForPortal("coordinatorMeetingRequestsContainer","coordinator"),this.renderSk08OpsSuite(),this.renderManualTrainingsList(),this.renderCouncilDecisions()},renderCouncilDecisions(){const o=document.getElementById("coordinatorCouncilDecisionsPanel");if(!o)return;const r=this.getActive(),a=typeof e.getClubData=="function"?e.getClubData():{},t=typeof e.getCoordinatorRoster=="function"?e.getCoordinatorRoster():[],n=Array.isArray(a.councilDecisions)?a.councilDecisions:[],d=r?String(r.username||"").toLowerCase():"";o.innerHTML=`
        <div class="glass-panel p-5 sm:p-6 rounded-3xl border border-teal-500/35 bg-gradient-to-br from-slate-900/95 via-slate-950/95 to-teal-950/30 space-y-5 shadow-xl">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/15 border border-teal-500/35 text-teal-300 text-[10px] font-extrabold uppercase tracking-wider">
                <i class="fa-solid fa-scale-balanced"></i> Kollektiv Q\u0259rarverm\u0259 M\u0259rk\u0259zi (${t.length} Koordinator)
              </span>
              <h3 class="text-base sm:text-lg font-extrabold text-white mt-1.5">Koordinatorlar \u015Euras\u0131 \u2014 M\xFCzakir\u0259, D\u0259y\u0259rl\u0259ndirm\u0259 v\u0259 Konsensus</h3>
              <p class="text-xs text-slate-400 mt-0.5">H\u0259r bir q\u0259rar b\xFCt\xFCn koordinatorlar\u0131n (${t.map(s=>l(s.fullName)).join(", ")}) m\xFCzakir\u0259si v\u0259 birg\u0259 raz\u0131l\u0131\u011F\u0131 il\u0259 t\u0259sdiql\u0259nir.</p>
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
            ${n.length===0?'<p class="text-xs text-slate-400">H\u0259l\u0259lik qeyd\u0259 al\u0131nm\u0131\u015F \u015Fura q\u0259rar\u0131 yoxdur.</p>':n.map(s=>{const p=s.votes||{},c=t.filter(b=>p[String(b.username||"").toLowerCase()]==="Raz\u0131yam").length,f=t.length>0&&c===t.length,x=f?"T\u0259sdiql\u0259ndi (Kollektiv Konsensus)":s.status||"M\xFCzakir\u0259 v\u0259 D\u0259y\u0259rl\u0259ndirm\u0259d\u0259",u=f?"bg-emerald-500/20 text-emerald-300 border-emerald-500/40":"bg-amber-500/15 text-amber-300 border-amber-500/40";return`
                <div class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-3">
                  <div class="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 class="text-sm font-extrabold text-white">${l(s.title)}</h4>
                      <p class="text-xs text-slate-300 mt-1">${l(s.summary)}</p>
                      <div class="text-[11px] text-slate-500 mt-1">T\u0259klif ed\u0259n: ${l(s.proposedBy||"Koordinator")} | Tarix: ${l(s.createdAt||"")}</div>
                    </div>
                    <span class="px-2.5 py-1 rounded-full border text-[10px] font-extrabold ${u}">${l(x)} (${c}/${t.length})</span>
                  </div>
                  <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80 text-[11px]">
                    ${t.map(b=>{const i=String(b.username||"").toLowerCase(),m=p[i]||"G\xF6zl\u0259yir";return`<span class="px-2 py-0.5 rounded-lg border ${m==="Raz\u0131yam"?"border-emerald-500/40 text-emerald-300 bg-emerald-950/40":m==="D\u0259yi\u015Fiklik"?"border-amber-500/40 text-amber-300 bg-amber-950/40":"border-slate-700 text-slate-400 bg-slate-900"}">${l(b.fullName)}: <strong>${l(m)}</strong></span>`}).join("")}
                  </div>
                  ${d?`
                    <div class="flex flex-wrap items-center gap-2 pt-1">
                      <button type="button" onclick="CoordinatorPortal.voteCouncilDecision('${l(s.id)}', 'Raz\u0131yam')" class="px-2.5 py-1 rounded-lg bg-emerald-600/25 hover:bg-emerald-600/40 border border-emerald-500/40 text-emerald-200 text-[11px] font-bold transition">Raz\u0131yam</button>
                      <button type="button" onclick="CoordinatorPortal.voteCouncilDecision('${l(s.id)}', 'M\xFCzakir\u0259d\u0259')" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-[11px] font-bold transition">M\xFCzakir\u0259d\u0259</button>
                      <button type="button" onclick="CoordinatorPortal.voteCouncilDecision('${l(s.id)}', 'D\u0259yi\u015Fiklik')" class="px-2.5 py-1 rounded-lg bg-amber-600/20 hover:bg-amber-600/35 border border-amber-500/40 text-amber-200 text-[11px] font-bold transition">D\u0259yi\u015Fiklik T\u0259klif Edir\u0259m</button>
                    </div>
                  `:""}
                </div>
              `}).join("")}
          </div>
        </div>
      `},submitCouncilProposal(o){o&&o.preventDefault();const r=this.getActive();if(!r)return;const a=(document.getElementById("councilPropTitle")?.value||"").trim(),t=(document.getElementById("councilPropSummary")?.value||"").trim();if(!a||!t)return;const n=typeof e.getClubData=="function"?e.getClubData():{};n.councilDecisions=Array.isArray(n.councilDecisions)?n.councilDecisions:[];const d=String(r.username||"").toLowerCase();n.councilDecisions.unshift({id:"dec-"+Date.now(),title:a,summary:t,proposedBy:r.fullName,status:"M\xFCzakir\u0259 v\u0259 D\u0259y\u0259rl\u0259ndirm\u0259d\u0259",createdAt:new Date().toISOString().slice(0,10),votes:{[d]:"Raz\u0131yam"},notes:[]}),typeof e.saveClubData=="function"&&e.saveClubData(n),this.renderCouncilDecisions(),typeof e.showToast=="function"&&e.showToast("Yeni kollektiv q\u0259rar t\u0259klifi Koordinatorlar \u015Euras\u0131na \u0259lav\u0259 olundu.","success")},voteCouncilDecision(o,r){const a=this.getActive();if(!a)return;const t=typeof e.getClubData=="function"?e.getClubData():{},n=(t.councilDecisions||[]).find(c=>c&&c.id===o);if(!n)return;const d=String(a.username||"").toLowerCase();n.votes=n.votes||{},n.votes[d]=r;const s=typeof e.getCoordinatorRoster=="function"?e.getCoordinatorRoster():[],p=s.length>0&&s.every(c=>n.votes[String(c.username||"").toLowerCase()]==="Raz\u0131yam");n.status=p?"T\u0259sdiql\u0259ndi (Kollektiv Konsensus)":"M\xFCzakir\u0259 v\u0259 D\u0259y\u0259rl\u0259ndirm\u0259d\u0259",typeof e.saveClubData=="function"&&e.saveClubData(t),this.renderCouncilDecisions(),typeof e.showToast=="function"&&e.showToast(`R\u0259yiniz qeyd\u0259 al\u0131nd\u0131: ${r}.`,"success")},submitManualTraining(o){o&&o.preventDefault();const r=this.getActive();if(!r){typeof e.showToast=="function"&&e.showToast("\u018Fvv\u0259lc\u0259 Koordinator panelin\u0259 daxil olun.","warning");return}const a=(document.getElementById("coordEventTitle")?.value||"").trim(),t=(document.getElementById("coordEventType")?.value||"").trim()||(r.track==="media"?"Media & T\u0259lim Elan\u0131":"Elmi T\u0259lim & Seminar"),n=(document.getElementById("coordEventDate")?.value||"").trim(),d=(document.getElementById("coordEventTime")?.value||"").trim()||"19:00",s=(document.getElementById("coordEventLocation")?.value||"").trim()||"BioMeet Onlayn Studiya",p=(document.getElementById("coordEventSpeaker")?.value||"").trim()||`${r.fullName} (${r.roleLabel})`,c=(document.getElementById("coordEventDesc")?.value||"").trim(),f=!!document.getElementById("coordEventCreateBioMeet")?.checked,x=(document.getElementById("coordEventRoomId")?.value||"general-lecture").trim();if(!a||!n){typeof e.showToast=="function"&&e.showToast("T\u0259limin ad\u0131n\u0131 v\u0259 tarixini daxil edin.","warning");return}const u=typeof e.getClubData=="function"?e.getClubData():{};u.events=Array.isArray(u.events)?u.events:[];const b={id:`ev-coord-${Date.now()}`,title:a,type:t,date:n,time:d,location:s,speaker:p,description:c||`${r.roleLabel} t\u0259r\u0259find\u0259n t\u0259\u015Fkil edilmi\u015F r\u0259smi CMSS t\u0259limi.`,status:"upcoming",badge:r.track==="media"?"Media Koordinatoru \u2022 T\u0259lim":"Elm Koordinatoru \u2022 T\u0259lim",organizedBy:r.fullName,organizedByRole:r.roleLabel,organizedByTrack:r.track,createdAt:new Date().toISOString()};u.events.unshift(b),u.teacherAnnouncements=Array.isArray(u.teacherAnnouncements)?u.teacherAnnouncements:[];const i={id:`ann-coord-${Date.now()}`,title:`[${r.roleLabel}] ${a}`,content:`${c||"Yeni t\u0259lim / d\u0259rs elan olundu."} \u2022 Tarix: ${n} (${d}) \u2022 M\u0259kan: ${s} \u2022 Spiker: ${p}`,author:r.fullName,authorRole:r.roleLabel,category:r.track==="media"?"Media & T\u0259dbir":"Elmi T\u0259lim",date:new Date().toISOString().slice(0,10),createdAt:Date.now()};u.teacherAnnouncements.unshift(i);let m=null;if(f&&e.BioMeetEngine){const C=Array.isArray(e.BIOMEET_ROOMS)?e.BIOMEET_ROOMS:[],h=C.find(k=>k.id===x)||C[0]||{id:"general-lecture",name:"\xDCmumi Elmi M\xFChazir\u0259 Zal\u0131"},y=e.BioMeetEngine.links?e.BioMeetEngine.links.mintFreshSession(h.id,`coordinator:${r.username}`):{sessionId:`cmss-${Date.now().toString(36)}`};m={id:`meet_coord_${Date.now()}`,title:a,room:h.name,roomId:h.id,sessionId:y.sessionId,meetingCode:y.sessionId,hostName:p,hostRole:r.roleLabel,hostOwnerKey:`coordinator:${String(r.username||"").toLowerCase()}`,hostBadge:r.track==="media"?"Media Koordinatoru":"Elm Koordinatoru",hostBadgeColor:r.track==="media"?"bg-purple-500/20 text-purple-300 border-purple-500/40":"bg-teal-500/20 text-teal-300 border-teal-500/40",date:n,startTime:d,durationMinutes:60,status:"scheduled",attendeesCount:1,maxAttendees:100,agenda:c||`${r.roleLabel} t\u0259r\u0259find\u0259n planla\u015Fd\u0131r\u0131lm\u0131\u015F r\u0259smi CMSS t\u0259limi.`,allowStudentMic:!0,isRecorded:!0,meetingType:t},u.meetings=Array.isArray(u.meetings)?u.meetings:[],u.meetings.unshift(m)}typeof e.saveClubData=="function"&&e.saveClubData(u),typeof e.initEventsView=="function"&&e.initEventsView(),e.BioMeetEngine&&typeof e.BioMeetEngine.renderMeetings=="function"&&(e.BioMeetEngine.renderMeetings(),e.BioMeetEngine.renderPortalMeetings("coordinator")),typeof e.publishCloudSyncEvent=="function"&&e.publishCloudSyncEvent({eventId:`evt-coord-ev-${Date.now()}`,action:"COORDINATOR_EVENT_CREATED",event:b,announcement:i,meeting:m,actorName:r.fullName,actorRole:r.roleLabel,timestamp:Date.now()});const g=document.getElementById("coordManualTrainingForm");g&&g.reset(),this.renderManualTrainingsList(),typeof e.showToast=="function"&&e.showToast(`"${a}" t\u0259limi u\u011Furla yarad\u0131ld\u0131${f?" v\u0259 BioMeet c\u0259dv\u0259lin\u0259 \u0259lav\u0259 olundu":""}!`,"success")},deleteManualTraining(o){if(!this.getActive()||!o||!confirm("Bu t\u0259lim elan\u0131n\u0131 siyah\u0131dan silm\u0259k ist\u0259diyiniz\u0259 \u0259minsiniz?"))return;const a=typeof e.getClubData=="function"?e.getClubData():{};a.events=(a.events||[]).filter(t=>t&&t.id!==o),typeof e.saveClubData=="function"&&e.saveClubData(a),typeof e.initEventsView=="function"&&e.initEventsView(),this.renderManualTrainingsList(),typeof e.showToast=="function"&&e.showToast("T\u0259lim qeydi silindi.","info")},renderManualTrainingsList(){const o=document.getElementById("coordManualTrainingsList");if(!o)return;const a=((typeof e.getClubData=="function"?e.getClubData():{}).events||[]).filter(t=>t&&t.id);if(a.length===0){o.innerHTML=`
          <div class="p-6 text-center rounded-2xl bg-slate-950/70 border border-dashed border-slate-800 text-xs text-slate-400">
            H\u0259l\u0259 manual \u0259lav\u0259 edilmi\u015F t\u0259lim yoxdur. Yuxar\u0131dak\u0131 formadan ilk t\u0259liminizi t\u0259\u015Fkil ed\u0259 bil\u0259rsiniz.
          </div>
        `;return}o.innerHTML=a.slice(0,12).map(t=>{const n=String(t.id||"").startsWith("ev-coord-");return`
          <div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-teal-500/40 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="space-y-1 min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/15 text-teal-300 border border-teal-500/35">${l(t.type||"T\u0259lim")}</span>
                <span class="text-[11px] font-mono text-amber-300">${l(t.date||"")}${t.time?" \u2022 "+l(t.time):""}</span>
                ${t.organizedBy?`<span class="text-[10px] text-slate-400">T\u0259\u015Fkilat\xE7\u0131: ${l(t.organizedBy)}</span>`:""}
              </div>
              <h5 class="text-sm font-extrabold text-white truncate">${l(t.title)}</h5>
              <p class="text-[11px] text-slate-400 line-clamp-2">${l(t.description||"")}</p>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[10px] text-slate-300 font-semibold">${l(t.location||"BioMeet")}</span>
              ${n?`
                <button onclick="CoordinatorPortal.deleteManualTraining('${l(t.id)}')"
                  class="p-2 rounded-lg bg-rose-950/70 hover:bg-rose-900 text-rose-300 border border-rose-500/30 text-xs transition" title="Sil">
                  <i class="fa-solid fa-trash-can"></i>
                </button>
              `:""}
            </div>
          </div>
        `}).join("")},_defaultPartners(){return[{id:"ptr-wcu",name:"Q\u0259rbi Kaspi Universiteti (WCU)",category:"Universitet",contact:"T\u0259bi\u0259t Elml\u0259ri Kafedras\u0131 / TGT",focus:"\u0130lk T\u0259m\u0259l Universitet T\u0259r\u0259fda\u015F\u0131 \u2022 Auditoriya & Laboratoriya D\u0259st\u0259yi",status:"Aktiv T\u0259r\u0259fda\u015F",addedBy:"CMSS R\u0259hb\u0259rliyi"},{id:"ptr-imb",name:"AR ETN Molekulyar Biologiya \u0130nstitutu",category:"Elmi-T\u0259dqiqat \u0130nstitutu",contact:"Hesablama Struktur Biologiyas\u0131 Lab (Prof. Q. M\xFCr\u015F\xFCdov)",focus:"Carbox & CarboxMol t\u0259dqiqatlar\u0131, birg\u0259 elmi m\u0259qal\u0259 v\u0259 mentorluq",status:"Aktiv T\u0259r\u0259fda\u015F",addedBy:"CMSS R\u0259hb\u0259rliyi"},{id:"ptr-mrc-lmb",name:"MRC Laboratory of Molecular Biology (Kembric, UK)",category:"Beyn\u0259lxalq \u0130nstitut",contact:"Prof. Q\u0259rib M\xFCr\u015F\xFCdov (Qrup R\u0259hb\u0259ri)",focus:"Beyn\u0259lxalq qonaq m\xFChazir\u0259l\u0259ri v\u0259 kristalloqrafiya metodologiyas\u0131",status:"Aktiv T\u0259r\u0259fda\u015F",addedBy:"CMSS R\u0259hb\u0259rliyi"},{id:"ptr-cu-anschutz",name:"University of Colorado Anschutz Medical Campus (AB\u015E)",category:"Beyn\u0259lxalq \u0130nstitut",contact:"Elbay \u018Fliyev, MSc (Senior Data Scientist)",focus:"Biotibbi data elmi, genomika seminarlar\u0131 v\u0259 m\u0259qal\u0259 mentorlu\u011Fu",status:"Aktiv T\u0259r\u0259fda\u015F",addedBy:"CMSS R\u0259hb\u0259rliyi"}]},getPartnersList(){const o=typeof e.getClubData=="function"?e.getClubData():{},a=[...Array.isArray(o.partnerPipeline)?o.partnerPipeline:[]];return this._defaultPartners().forEach(t=>{a.some(n=>n&&n.id===t.id)||a.push(t)}),a},getJournalClubList(){if(e.TwoTrackCurriculumEngine&&typeof e.TwoTrackCurriculumEngine.getJournalClubSessions=="function")return e.TwoTrackCurriculumEngine.getJournalClubSessions();const o=typeof e.getClubData=="function"?e.getClubData():{};return Array.isArray(o.journalClubSessions)?o.journalClubSessions:[]},renderSk08OpsSuite(){const o=document.getElementById("coordinatorSk08OpsSuite");if(!o)return;if(!this.getActive()){o.innerHTML="";return}const a=typeof e.getClubData=="function"?e.getClubData():{},t=e.CMSS&&e.CMSS.store&&typeof e.CMSS.store.getCanonicalCollections=="function"?e.CMSS.store.getCanonicalCollections():null,n=t?t.activeMembers:a.members||[],d=n.filter(i=>i&&i.track==="trek_a").length,s=n.filter(i=>i&&i.track==="trek_b").length,p=Array.isArray(a.tasks)?a.tasks:[],c=p.reduce((i,m)=>i+(Array.isArray(m&&m.submissions)?m.submissions.length:0),0),f=Array.isArray(a.coordinatorHandoffs)?a.coordinatorHandoffs:[],x=this.getJournalClubList(),u=this.getPartnersList(),b=u.filter(i=>i&&i.status==="Aktiv T\u0259r\u0259fda\u015F").length;o.innerHTML=`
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
              <span class="text-[10px] text-slate-500 block">C\u0259mi ${n.length} aktiv \xFCzv</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-950/85 border border-slate-800 space-y-1">
              <span class="text-[10px] text-slate-400 font-bold block">Tap\u015F\u0131r\u0131q T\u0259hvili (\u226575%)</span>
              <div class="text-sm font-black text-teal-300 font-mono">${c} h\u0259ll / ${p.length} tap\u015F\u0131r\u0131q</div>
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
              <span class="text-[10px] text-slate-500 block">${b} aktiv t\u0259r\u0259fda\u015F</span>
            </div>
          </div>
        </div>

        <!-- 2. 48-Hour Elm -> Media Handoff Chain -->
        <div class="glass-panel p-5 sm:p-6 rounded-3xl border border-teal-500/35 space-y-5 shadow-xl">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-teal-400">SK-08 Prinsip #2 \u2022 Elm <-> Media M\u0259lumat Z\u0259nciri</span>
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
            `:f.slice(0,10).map(i=>`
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
              ${u.map(i=>`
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
                      ${["Ara\u015Fd\u0131r\u0131l\u0131r","\u018Flaq\u0259 Qurulub","M\xFCzakir\u0259","Aktiv T\u0259r\u0259fda\u015F"].map(m=>`
                        <option value="${m}" ${i.status===m?"selected":""}>${m}</option>
                      `).join("")}
                    </select>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      `},submitHandoffPacket(o){o&&o.preventDefault();const r=this.getActive();if(!r)return;const a=(document.getElementById("hoTitle")?.value||"").trim(),t=(document.getElementById("hoTrack")?.value||"Ortaq").trim(),n=(document.getElementById("hoSpeaker")?.value||"").trim(),d=(document.getElementById("hoDateTime")?.value||"").trim();if(!a||!n||!d)return;const s=typeof e.getClubData=="function"?e.getClubData():{};s.coordinatorHandoffs=Array.isArray(s.coordinatorHandoffs)?s.coordinatorHandoffs:[];const p={id:`ho-${Date.now()}`,title:a,track:t,speaker:n,dateTime:d,posterDone:!1,reminderDone:!1,recapDone:!1,createdBy:`${r.fullName} (${r.roleLabel})`,createdAt:new Date().toISOString()};s.coordinatorHandoffs.unshift(p),typeof e.saveClubData=="function"&&e.saveClubData(s),typeof e.publishCloudSyncEvent=="function"&&e.publishCloudSyncEvent({eventId:`evt-ho-${Date.now()}`,action:"COORD_HANDOFF_UPDATED",handoff:p,actorName:r.fullName,timestamp:Date.now()}),this.renderSk08OpsSuite(),typeof e.showToast=="function"&&e.showToast("48-saatl\u0131q m\u0259lumat paketi Media Koordinatoruna \xF6t\xFCr\xFCld\xFC!","success")},toggleHandoffStep(o,r){const a=typeof e.getClubData=="function"?e.getClubData():{};a.coordinatorHandoffs=Array.isArray(a.coordinatorHandoffs)?a.coordinatorHandoffs:[];const t=a.coordinatorHandoffs.find(n=>n&&n.id===o);t&&(t[r]=!t[r],t.updatedAt=new Date().toISOString(),typeof e.saveClubData=="function"&&e.saveClubData(a),typeof e.publishCloudSyncEvent=="function"&&e.publishCloudSyncEvent({eventId:`evt-ho-upd-${Date.now()}`,action:"COORD_HANDOFF_UPDATED",handoff:t,timestamp:Date.now()}),this.renderSk08OpsSuite())},deleteHandoff(o){const r=typeof e.getClubData=="function"?e.getClubData():{};r.coordinatorHandoffs=(r.coordinatorHandoffs||[]).filter(a=>a&&a.id!==o),typeof e.saveClubData=="function"&&e.saveClubData(r),this.renderSk08OpsSuite()},submitJournalClub(o){o&&o.preventDefault();const r=this.getActive();if(!r)return;const a=(document.getElementById("jcTitle")?.value||"").trim(),t=(document.getElementById("jcJournal")?.value||"Bioinformatics / Nature").trim(),n=(document.getElementById("jcDate")?.value||"").trim(),d=(document.getElementById("jcTrekA")?.value||"Trek A (Biologiya / Kimya)").trim(),s=(document.getElementById("jcTrekB")?.value||"Trek B (\u0130T / Hesablama)").trim(),p=(document.getElementById("jcUrl")?.value||"").trim();if(!a||!n)return;const c=typeof e.getClubData=="function"?e.getClubData():{};c.journalClubSessions=Array.isArray(c.journalClubSessions)?c.journalClubSessions:[];const f={id:`jc-${Date.now()}`,month:n.slice(0,7),date:n,time:"19:30",journal:t,title:a,paperUrl:p,trekAPresenter:d,trekBPresenter:s,status:"Planla\u015Fd\u0131r\u0131l\u0131b",roomId:"journal-club",createdBy:r.fullName};c.journalClubSessions.unshift(f),typeof e.saveClubData=="function"&&e.saveClubData(c),typeof e.publishCloudSyncEvent=="function"&&e.publishCloudSyncEvent({eventId:`evt-jc-${Date.now()}`,action:"JOURNAL_CLUB_UPDATED",session:f,actorName:r.fullName,timestamp:Date.now()}),this.renderSk08OpsSuite(),e.TwoTrackCurriculumEngine&&typeof e.TwoTrackCurriculumEngine.render=="function"&&e.TwoTrackCurriculumEngine.render(),typeof e.showToast=="function"&&e.showToast("Ayl\u0131q Journal Club sessiyas\u0131 t\u0259qvim\u0259 \u0259lav\u0259 olundu!","success")},submitPartnerEntry(o){o&&o.preventDefault();const r=this.getActive();if(!r)return;const a=(document.getElementById("ptrName")?.value||"").trim(),t=(document.getElementById("ptrCategory")?.value||"Universitet").trim(),n=(document.getElementById("ptrContact")?.value||"").trim(),d=(document.getElementById("ptrFocus")?.value||"").trim();if(!a)return;const s=typeof e.getClubData=="function"?e.getClubData():{};s.partnerPipeline=Array.isArray(s.partnerPipeline)?s.partnerPipeline:[];const p={id:`ptr-${Date.now()}`,name:a,category:t,contact:n,focus:d||"Elmi \u0259m\u0259kda\u015Fl\u0131q / seminar / m\xFC\u0259llim c\u0259lbi",status:"Ara\u015Fd\u0131r\u0131l\u0131r",addedBy:r.fullName,createdAt:new Date().toISOString()};s.partnerPipeline.unshift(p),typeof e.saveClubData=="function"&&e.saveClubData(s),typeof e.publishCloudSyncEvent=="function"&&e.publishCloudSyncEvent({eventId:`evt-ptr-${Date.now()}`,action:"PARTNER_CRM_UPDATED",partner:p,actorName:r.fullName,timestamp:Date.now()}),this.renderSk08OpsSuite(),typeof e.showToast=="function"&&e.showToast(`"${a}" t\u0259r\u0259fda\u015F CRM siyah\u0131s\u0131na \u0259lav\u0259 edildi!`,"success")},updatePartnerStatus(o,r){const a=typeof e.getClubData=="function"?e.getClubData():{};a.partnerPipeline=Array.isArray(a.partnerPipeline)?a.partnerPipeline:[];let t=a.partnerPipeline.find(n=>n&&n.id===o);if(t)t.status=r;else{const n=this._defaultPartners().find(d=>d.id===o);if(!n)return;t={...n,status:r},a.partnerPipeline.unshift(t)}t.updatedAt=new Date().toISOString(),typeof e.saveClubData=="function"&&e.saveClubData(a),typeof e.publishCloudSyncEvent=="function"&&e.publishCloudSyncEvent({eventId:`evt-ptr-st-${Date.now()}`,action:"PARTNER_CRM_UPDATED",partner:t,timestamp:Date.now()}),this.renderSk08OpsSuite()},exportPartnersCsv(){const o=this.getPartnersList(),r=s=>`"${String(s||"").replace(/"/g,'""')}"`,a=[["Qurum/Alim","Kateqoriya","Status","\u018Flaq\u0259/LinkedIn","\u018Fm\u0259kda\u015Fl\u0131q \u0130stiqam\u0259ti","\u018Flav\u0259 Ed\u0259n"].map(r).join(","),...o.map(s=>[s.name,s.category,s.status,s.contact,s.focus,s.addedBy].map(r).join(","))],t=new Blob(["\uFEFF"+a.join(`
`)],{type:"text/csv;charset=utf-8;"}),n=URL.createObjectURL(t),d=document.createElement("a");d.href=n,d.download=`CMSS_Terefdas_CRM_${new Date().toISOString().slice(0,10)}.csv`,d.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}};e.CoordinatorPortal=w})(typeof window<"u"?window:globalThis);
