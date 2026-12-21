function escapeHtml(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}const MembersPortal={renderMemberDashboard(){const e=typeof getActiveMember=="function"?getActiveMember():null,a=document.getElementById("memberLoginGateway"),r=document.getElementById("memberActiveDashboard");if(!e)a&&a.classList.remove("hidden"),r&&r.classList.add("hidden"),typeof updateAuthUI=="function"&&updateAuthUI();else{a&&a.classList.add("hidden"),r&&r.classList.remove("hidden");const i=document.getElementById("activeMemberName"),t=document.getElementById("activeMemberUsername"),s=document.getElementById("activeMemberMeta"),l=document.getElementById("activeMemberStatus"),o=document.getElementById("activeMemberAvatar"),n=document.getElementById("btnRemoveMemberAvatar");i&&(i.innerText=e.fullName||"Klub \xDCzv\xFC"),t&&(t.innerText="@"+(e.username||"uzv")),s&&(s.innerText=`${e.faculty||""} \u2022 ${e.major||""} (${e.course||""})`),l&&(l.innerText=e.status||"Aktiv \xDCzv"),o&&(e.photo?(o.src=e.photo,n&&n.classList.remove("hidden")):(o.src="assets/images/cmss_logo.png",n&&n.classList.add("hidden"))),this.renderMemberCustomTasks(),this.renderMemberNotes(),this.renderMemberDossier(),window.TrackDiagnosticEngine&&typeof window.TrackDiagnosticEngine.renderPanel=="function"?window.TrackDiagnosticEngine.renderPanel():window.CMSS&&window.CMSS.loader&&window.CMSS.loader.load("track-diagnostic").then(()=>{window.TrackDiagnosticEngine&&typeof window.TrackDiagnosticEngine.renderPanel=="function"&&window.TrackDiagnosticEngine.renderPanel()}).catch(()=>{}),window.BioMeetEngine&&typeof window.BioMeetEngine.renderPortalMeetings=="function"&&window.BioMeetEngine.renderPortalMeetings("member"),window.BioMeetEngine&&typeof window.BioMeetEngine.renderMeetingRequestsForPortal=="function"&&window.BioMeetEngine.renderMeetingRequestsForPortal("memberPortalMeetingRequestsContainer","member")}this.renderMembersDirectory(),this.renderTeachersDirectory(),this.renderTasks(),this.renderDiscussions(),this.renderProgressTracker()},handleAvatarUpload(e){const a=e.target.files&&e.target.files[0];if(!a)return;if(!a.type.startsWith("image/")){showToast("Z\u0259hm\u0259t olmasa \u015F\u0259kil fayl\u0131 se\xE7in (PNG, JPG, WEBP).","warning");return}const r=new FileReader;r.onload=i=>{const t=i.target.result,s=new Image;s.onload=()=>{const l=document.createElement("canvas"),o=256;let n=s.width,d=s.height;n>d?n>o&&(d=Math.round(d*o/n),n=o):d>o&&(n=Math.round(n*o/d),d=o),l.width=n,l.height=d,l.getContext("2d").drawImage(s,0,0,n,d);const b=l.toDataURL("image/jpeg",.82),p=typeof getActiveMember=="function"?getActiveMember():null;if(!p){showToast("Z\u0259hm\u0259t olmasa \u0259vv\u0259lc\u0259 \xFCzv hesab\u0131n\u0131za daxil olun.","warning");return}const h=getClubData();h.members=h.members||[];const M=h.members.find(f=>f.id===p.id||f.username===p.username);M&&(M.photo=b),p.photo=b,h.applications=h.applications||[];const k=h.applications.find(f=>p.id&&f.memberId===p.id||p.username&&f.username&&f.username.toLowerCase()===p.username.toLowerCase());k&&(k.photo=b);const u="evt-photo-"+Date.now()+"-"+Math.random().toString(36).slice(2,6);typeof window.recordProfileChangeLog=="function"&&window.recordProfileChangeLog(h,{eventId:u,timestamp:Date.now(),actorRole:"member",actorName:p.fullName,actorUsername:p.username,actionLabel:"Profil \u015F\u0259klini yenil\u0259di",changedFields:["Profil \u015F\u0259kli"]}),saveClubData(h),localStorage.setItem("wcu_active_member",JSON.stringify(p)),window.ClubDatabase&&(window.ClubDatabase.provisionMember(p),k&&typeof window.ClubDatabase.saveApplication=="function"&&window.ClubDatabase.saveApplication(k)),MembersPortal.renderMemberDashboard(),typeof updateAuthUI=="function"&&updateAuthUI(),showToast("Profil \u015F\u0259kliniz u\u011Furla yenil\u0259ndi v\u0259 Admin panelin\u0259 canl\u0131 sinxronla\u015Fd\u0131r\u0131ld\u0131!","success");let g=b;try{const f=document.createElement("canvas"),E=112;let v=s.width,y=s.height;v>y?v>E&&(y=Math.round(y*E/v),v=E):y>E&&(v=Math.round(v*E/y),y=E),f.width=v,f.height=y,f.getContext("2d").drawImage(s,0,0,v,y),g=f.toDataURL("image/jpeg",.65)}catch{}typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({eventId:u,action:"MEMBER_PHOTO_UPDATED",memberId:p.id,username:p.username,photo:g,actorRole:"member",actorName:p.fullName,actorUsername:p.username,actionLabel:"Profil \u015F\u0259klini yenil\u0259di",changedFields:["Profil \u015F\u0259kli"]}),typeof fetch=="function"&&fetch("/api/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"MEMBER_PHOTO_UPDATED",memberId:p.id,username:p.username,photo:b,timestamp:Date.now()})}).catch(f=>console.warn("[PhotoSync] Cloud error:",f))},s.src=t},r.readAsDataURL(a),e.target.value=""},removeAvatar(){const e=typeof getActiveMember=="function"?getActiveMember():null;if(!e||!confirm("Profil \u015F\u0259klinizi silm\u0259k ist\u0259diyiniz\u0259 \u0259minsiniz?"))return;const a=getClubData();a.members=a.members||[];const r=a.members.find(s=>s.id===e.id||s.username===e.username);r&&delete r.photo,delete e.photo,a.applications=a.applications||[];const i=a.applications.find(s=>e.id&&s.memberId===e.id||e.username&&s.username&&s.username.toLowerCase()===e.username.toLowerCase());i&&delete i.photo;const t="evt-photodel-"+Date.now()+"-"+Math.random().toString(36).slice(2,6);typeof window.recordProfileChangeLog=="function"&&window.recordProfileChangeLog(a,{eventId:t,timestamp:Date.now(),actorRole:"member",actorName:e.fullName,actorUsername:e.username,actionLabel:"Profil \u015F\u0259klini sildi",changedFields:["Profil \u015F\u0259kli"]}),saveClubData(a),localStorage.setItem("wcu_active_member",JSON.stringify(e)),window.ClubDatabase&&(window.ClubDatabase.provisionMember(e),i&&typeof window.ClubDatabase.saveApplication=="function"&&window.ClubDatabase.saveApplication(i)),this.renderMemberDashboard(),typeof updateAuthUI=="function"&&updateAuthUI(),showToast("Profil \u015F\u0259kli silindi.","info"),typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({eventId:t,action:"MEMBER_PHOTO_UPDATED",memberId:e.id,username:e.username,photo:"",actorRole:"member",actorName:e.fullName,actorUsername:e.username,actionLabel:"Profil \u015F\u0259klini sildi",changedFields:["Profil \u015F\u0259kli"]}),typeof fetch=="function"&&fetch("/api/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"MEMBER_PHOTO_UPDATED",memberId:e.id,username:e.username,photo:"",timestamp:Date.now()})}).catch(s=>console.warn("[PhotoSync] Cloud error:",s))},renderMembersDirectory(){const e=document.getElementById("membersDirectoryGrid"),a=document.getElementById("membersDirectoryCount");if(!e)return;const r=window.CMSS&&window.CMSS.store&&typeof window.CMSS.store.getCanonicalCollections=="function"?window.CMSS.store.getCanonicalCollections():null,i=r?r.activeMembers:(getClubData().members||[]).filter(s=>{if(!s||!s.fullName||s.status!=="Aktiv"&&s.status!=="T\u0259sdiql\u0259ndi")return!1;const l=s.fullName.toLowerCase(),o=(s.email||"").toLowerCase(),n=(s.username||"").toLowerCase();return!l.includes("test")&&!o.includes("test")&&!n.includes("test")}),t=typeof getActiveMember=="function"?getActiveMember():null;if(a&&(a.innerText=`${i.length} \xDCzv`),i.length===0){e.innerHTML=`
        <div class="col-span-full py-10 text-center bg-slate-950/60 rounded-3xl border border-dashed border-slate-800 text-slate-400 space-y-3">
          <div class="w-14 h-14 rounded-2xl bg-teal-950/60 border border-teal-800/60 flex items-center justify-center mx-auto text-teal-400 text-2xl">
            <i class="fa-solid fa-users"></i>
          </div>
          <h4 class="text-base font-bold text-white">H\u0259l\u0259lik qeydiyyatdan ke\xE7mi\u015F \xFCzv yoxdur</h4>
          <p class="text-xs text-slate-400 max-w-md mx-auto">
            Kluba \xFCzvl\xFCk \xFC\xE7\xFCn onlayn qeydiyyatdan ke\xE7in v\u0259 profil \u015F\u0259klinizi \u0259lav\u0259 ed\u0259r\u0259k burada ilk yerinizi tutun!
          </p>
          <button onclick="navigateTo('register')" class="mt-2 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition">
            <i class="fa-solid fa-user-plus mr-1"></i> Kluba \xDCzvl\xFCk Qeydiyyat\u0131
          </button>
        </div>
      `;return}e.innerHTML=i.map(s=>{const l=t&&(t.id===s.id||t.username===s.username),o=(s.fullName||"\xDC").split(" ").map(n=>n[0]).slice(0,2).join("").toUpperCase();return`
        <div class="bg-slate-950/80 p-5 rounded-3xl border ${l?"border-teal-400 ring-2 ring-teal-500/20 shadow-teal-950/40":"border-slate-800 hover:border-teal-500/40"} transition flex flex-col justify-between space-y-3.5 shadow-xl relative overflow-hidden group">
          ${l?`
            <div class="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-teal-500/20 text-teal-300 border border-teal-500/40">
              Siz (Cari Hesab)
            </div>
          `:`
            <div class="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold ${s.status==="Aktiv"?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/30":"bg-amber-500/20 text-amber-300 border border-amber-500/30"}">
              ${escapeHtml(s.status||"Aktiv")}
            </div>
          `}

          <!-- \xDCzv\xFCn \u015E\u0259kli v\u0259 Ad\u0131 -->
          <div class="flex items-center gap-3.5 pt-1">
            <div class="w-14 h-14 rounded-2xl bg-gradient-to-tr from-teal-500 to-cyan-500 p-0.5 shadow-lg shrink-0 overflow-hidden relative">
              ${s.photo?`
                <img src="${s.photo}" alt="${escapeHtml(s.fullName)}" class="w-full h-full object-cover rounded-[14px]" />
              `:`
                <div class="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center font-bold text-teal-300 text-sm">
                  ${escapeHtml(o)}
                </div>
              `}
            </div>

            <div class="min-w-0 pr-12">
              <h5 class="text-sm font-extrabold text-white truncate leading-snug" title="${escapeHtml(s.fullName)}">
                ${escapeHtml(s.fullName)}
              </h5>
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[11px] font-mono font-bold text-cyan-400">@${escapeHtml(s.username||"uzv")}</span>
                ${s.track==="trek_a"?'<span class="px-1.5 py-0.5 rounded-full text-[9px] font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/35">Trek A</span>':s.track==="trek_b"?'<span class="px-1.5 py-0.5 rounded-full text-[9px] font-extrabold bg-cyan-500/20 text-cyan-300 border border-cyan-500/35">Trek B</span>':""}
              </div>
              <p class="text-[10px] text-teal-300 font-medium truncate mt-0.5">
                <i class="fa-solid ${/m[əe]zun/i.test(s.course||"")?"fa-user-graduate text-amber-400":"fa-graduation-cap text-teal-400"} text-[10px] mr-1"></i>${escapeHtml(s.major||"Biologiya")} ${s.course?`(${escapeHtml(s.course)})`:""}
              </p>
            </div>
          </div>

          <!-- Universiteti v\u0259 T\u0259hsil M\xFC\u0259ssis\u0259si -->
          <div class="pt-2 border-t border-slate-900 text-[11px] text-slate-300">
            <div class="flex items-center gap-1.5 text-slate-300 truncate font-medium">
              <i class="fa-solid fa-university text-teal-400 text-xs shrink-0"></i>
              <span class="truncate" title="${escapeHtml(s.faculty||"Q\u0259rbi Kaspi Universiteti")}">${escapeHtml(s.faculty||"Q\u0259rbi Kaspi Universiteti")}</span>
            </div>
          </div>

          <!-- \u015E\u0259xsi M\u0259qs\u0259d v\u0259 H\u0259d\u0259f (Goal & Motivation) -->
          <div class="p-3 rounded-2xl bg-slate-900/90 border border-slate-800/80 text-[11px] space-y-1">
            <div class="text-[10px] font-bold text-teal-400 uppercase tracking-wider flex items-center gap-1.5">
              <i class="fa-solid fa-bullseye text-teal-400"></i> \u015E\u0259xsi M\u0259qs\u0259d v\u0259 H\u0259d\u0259f:
            </div>
            <p class="text-slate-300 italic line-clamp-3 leading-relaxed">
              "${escapeHtml(s.yearGoal||s.motivation||(s.researchTracks&&s.researchTracks.length?s.researchTracks.join(", "):"Bioinformatika v\u0259 genomika \xFCzr\u0259 bilikl\u0259ri d\u0259rinl\u0259\u015Fdirm\u0259k."))}"
            </p>
          </div>
        </div>
      `}).join("")},renderTeachersDirectory(){const e=document.getElementById("memberTeachersDirectoryGrid"),a=document.getElementById("memberTeachersAccordionCount");if(!e)return;const i=(getClubData().teachers||[]).filter(t=>t&&(t.status==="Aktiv"||t.status==="T\u0259sdiql\u0259ndi"));if(a&&(a.innerText=`${i.length} M\xFC\u0259llim`),i.length===0){e.innerHTML=`
        <div class="col-span-full py-8 text-center bg-slate-950/60 rounded-2xl border border-dashed border-slate-800 text-slate-400 text-xs">
          <i class="fa-solid fa-chalkboard-user text-2xl text-indigo-400/60 mb-2 block"></i>
          Hal-haz\u0131rda aktiv m\xFC\u0259llim / mentor qeydiyyat\u0131 yoxdur.
        </div>
      `;return}e.innerHTML=i.map(t=>{const s=Array.isArray(t.specialties)?t.specialties:t.specialties?[t.specialties]:["Bioinformatika"],l=t.photo||`https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(t.username||t.fullName||"mentor")}`;return`
        <div class="bg-slate-950/80 p-5 rounded-2xl border border-indigo-500/30 hover:border-indigo-400/60 transition flex flex-col justify-between space-y-3.5 shadow-lg">
          <div class="space-y-3">
            <div class="flex items-start gap-3.5">
              <div class="w-13 h-13 w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 p-0.5 shrink-0 shadow-md overflow-hidden">
                <img src="${escapeHtml(l)}" alt="${escapeHtml(t.fullName)}" class="w-full h-full object-cover rounded-[13px] bg-slate-900" />
              </div>
              <div class="min-w-0 flex-1">
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/35 mb-1">
                  <i class="fa-solid fa-chalkboard-user text-[9px]"></i> Akademik Mentor
                </span>
                <h4 class="text-sm sm:text-base font-extrabold text-white leading-snug">${escapeHtml(t.fullName)}</h4>
                <p class="text-[11px] text-indigo-300 font-semibold mt-0.5">${escapeHtml(t.title||"M\xFC\u0259llim & Mentor")}</p>
              </div>
            </div>

            <div class="text-[11px] text-slate-300 bg-slate-900/70 p-2.5 rounded-xl border border-slate-800 space-y-1">
              <div class="flex items-center gap-1.5">
                <i class="fa-solid fa-building-columns text-cyan-400 text-[10px] shrink-0"></i>
                <span class="truncate" title="${escapeHtml(t.university||"")}">${escapeHtml(t.university||"Q\u0259rbi Kaspi Universiteti (WCU)")}</span>
              </div>
              ${t.department?`
                <div class="flex items-center gap-1.5 text-slate-400">
                  <i class="fa-solid fa-microscope text-indigo-400 text-[10px] shrink-0"></i>
                  <span class="truncate">${escapeHtml(t.department)}</span>
                </div>
              `:""}
            </div>

            ${t.bio?`<p class="text-xs text-slate-300 leading-relaxed line-clamp-3">${escapeHtml(t.bio)}</p>`:""}
          </div>

          <div class="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
            ${s.slice(0,4).map(o=>`
              <span class="px-2 py-0.5 rounded-lg bg-teal-950/70 text-teal-300 border border-teal-700/40 text-[10px] font-semibold">
                ${escapeHtml(o)}
              </span>
            `).join("")}
          </div>
        </div>
      `}).join("")},renderMemberCustomTasks(){const e=document.getElementById("memberCustomTasksList");if(!e)return;const a=typeof getActiveMember=="function"?getActiveMember():null;if(!a){e.innerHTML='<div class="text-slate-400 text-xs py-4">Giri\u015F edilm\u0259yib.</div>';return}const t=(getClubData().memberCustomTasks||[]).filter(l=>l.memberId===a.id||l.username===a.username),s=document.getElementById("memberCustomTasksCount");if(s&&(s.innerText=`${t.length} Tap\u015F\u0131r\u0131q`),t.length===0){e.innerHTML=`
        <div class="col-span-full py-8 text-center bg-slate-950/60 rounded-2xl border border-dashed border-slate-800 text-slate-400">
          <i class="fa-solid fa-list-check text-2xl text-slate-600 mb-2 block"></i>
          <p class="text-xs">H\u0259l\u0259lik he\xE7 bir f\u0259rdi tap\u015F\u0131r\u0131q \u0259lav\u0259 etm\u0259misiniz.</p>
          <button onclick="MembersPortal.openCreateCustomTaskModal()" class="mt-2 text-teal-400 hover:text-teal-300 text-xs font-semibold underline">
            + \u0130lk F\u0259rdi Tap\u015F\u0131r\u0131\u011F\u0131n\u0131z\u0131 \u018Flav\u0259 Edin
          </button>
        </div>
      `;return}e.innerHTML=t.map(l=>{const o=l.status==="Tamamland\u0131";return`
        <div class="bg-slate-950/80 p-4 rounded-2xl border ${o?"border-emerald-500/30":"border-slate-800"} space-y-3 shadow-lg hover:border-teal-500/40 transition">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${o?"bg-emerald-950 text-emerald-300 border border-emerald-800":"bg-teal-950 text-teal-300 border border-teal-800"}">
                ${escapeHtml(l.category||"F\u0259rdi T\u0259dqiqat")}
              </span>
              <h5 class="text-sm font-bold text-white mt-1.5 leading-snug">${escapeHtml(l.title)}</h5>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${o?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/30":"bg-amber-500/20 text-amber-300 border border-amber-500/30"}">
              ${o?"Tamamland\u0131":"\u0130crada"}
            </span>
          </div>

          ${l.description?`
            <p class="text-xs text-slate-300 leading-relaxed bg-slate-900/50 p-2.5 rounded-xl border border-slate-800/80">
              ${escapeHtml(l.description)}
            </p>
          `:""}

          <div class="flex items-center gap-2 flex-wrap text-[11px] pt-1">
            ${l.docUrl?`
              <span class="px-2 py-0.5 rounded bg-slate-900 text-teal-300 border border-slate-800 flex items-center gap-1">
                <i class="fa-solid fa-file-code"></i> ${escapeHtml(l.docUrl)}
              </span>
            `:""}
            ${l.videoUrl?`
              <a href="${l.videoUrl}" target="_blank" rel="noopener noreferrer" class="px-2 py-0.5 rounded bg-rose-950/60 text-rose-300 border border-rose-800/60 flex items-center gap-1 hover:underline">
                <i class="fa-solid fa-play"></i> 360p Video
              </a>
            `:""}
            <span class="text-[10px] text-slate-500 ml-auto">
              <i class="fa-regular fa-clock mr-1"></i>${l.createdAt||""}
            </span>
          </div>

          <div class="pt-2 border-t border-slate-800/80 flex items-center justify-between">
            <button onclick="MembersPortal.toggleCustomTaskStatus('${l.id}')" class="px-2.5 py-1 rounded-lg ${o?"bg-slate-800 text-slate-300 hover:bg-slate-700":"bg-emerald-600 hover:bg-emerald-500 text-white"} text-[11px] font-semibold transition">
              ${o?'<i class="fa-solid fa-rotate-left mr-1"></i> \u0130craya Qaytar':'<i class="fa-solid fa-check mr-1"></i> Tamamla'}
            </button>
            <button onclick="MembersPortal.deleteCustomTask('${l.id}')" class="p-1 text-slate-500 hover:text-rose-400 transition" title="Sil">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </div>
        </div>
      `}).join("")},openCreateCustomTaskModal(){const e=document.getElementById("memberCustomTaskModal");if(!e)return;const a=document.getElementById("memberCustomTaskForm");a&&a.reset(),e.classList.remove("hidden")},handleSaveCustomTask(e){e&&e.preventDefault();const a=typeof getActiveMember=="function"?getActiveMember():null;if(!a){showToast("Z\u0259hm\u0259t olmasa \u0259vv\u0259lc\u0259 \xFCzv hesab\u0131n\u0131za daxil olun.","warning");return}const r=(document.getElementById("customTaskTitle")?.value||"").trim(),i=document.getElementById("customTaskCategory")?.value||"F\u0259rdi T\u0259dqiqat \u0130\u015Fi",t=document.getElementById("customTaskStatus")?.value||"\u0130crada",s=(document.getElementById("customTaskDescription")?.value||"").trim(),l=(document.getElementById("customTaskDoc")?.value||"").trim(),o=(document.getElementById("customTaskVideo")?.value||"").trim();if(!r){showToast("Tap\u015F\u0131r\u0131q ba\u015Fl\u0131\u011F\u0131n\u0131 daxil edin.","warning");return}const n=getClubData();n.memberCustomTasks=n.memberCustomTasks||[];const d={id:"ctask-"+Date.now(),memberId:a.id,memberName:a.fullName,username:a.username,faculty:a.faculty,title:r,category:i,status:t,description:s,docUrl:l,videoUrl:o,createdAt:new Date().toLocaleDateString("az-AZ",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})},m="evt-ctask-"+Date.now()+"-"+Math.random().toString(36).slice(2,6);typeof window.recordProfileChangeLog=="function"&&window.recordProfileChangeLog(n,{eventId:m,timestamp:Date.now(),actorRole:"member",actorName:a.fullName,actorUsername:a.username,actionLabel:`Yeni f\u0259rdi tap\u015F\u0131r\u0131q \u0259lav\u0259 etdi: "${r}"`,changedFields:["F\u0259rdi Tap\u015F\u0131r\u0131q"]}),n.memberCustomTasks.unshift(d),saveClubData(n),document.getElementById("memberCustomTaskModal")?.classList.add("hidden"),this.renderMemberCustomTasks(),showToast("F\u0259rdi tap\u015F\u0131r\u0131\u011F\u0131n\u0131z u\u011Furla \u0259lav\u0259 edildi v\u0259 Admin panelin\u0259 canl\u0131 sinxronla\u015Fd\u0131r\u0131ld\u0131!","success"),typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({eventId:m,action:"CUSTOM_TASK_ADDED",memberId:a.id,username:a.username,task:d,actorRole:"member",actorName:a.fullName,actorUsername:a.username,changedFields:["F\u0259rdi Tap\u015F\u0131r\u0131q"]})},toggleCustomTaskStatus(e){const a=getClubData();a.memberCustomTasks=a.memberCustomTasks||[];const r=a.memberCustomTasks.find(i=>i.id===e);r&&(r.status=r.status==="Tamamland\u0131"?"\u0130crada":"Tamamland\u0131",saveClubData(a),this.renderMemberCustomTasks(),showToast(`Status yenil\u0259ndi: ${r.status}`,"info"),window.SyncEngine&&window.SyncEngine.broadcast("CUSTOM_TASK_STATUS",{taskId:e,status:r.status}))},deleteCustomTask(e){if(!confirm("Bu tap\u015F\u0131r\u0131\u011F\u0131 silm\u0259k ist\u0259diyiniz\u0259 \u0259minsiniz?"))return;const a=getClubData();a.memberCustomTasks=(a.memberCustomTasks||[]).filter(r=>r.id!==e),saveClubData(a),this.renderMemberCustomTasks(),showToast("Tap\u015F\u0131r\u0131q silindi.","info"),window.SyncEngine&&window.SyncEngine.broadcast("CUSTOM_TASK_DELETED",{taskId:e})},renderMemberNotes(){const e=document.getElementById("memberNotesList");if(!e)return;const a=typeof getActiveMember=="function"?getActiveMember():null;if(!a){e.innerHTML='<div class="text-slate-400 text-xs py-4">Giri\u015F edilm\u0259yib.</div>';return}const t=(getClubData().memberNotes||[]).filter(s=>s.memberId===a.id||s.username===a.username);if(t.length===0){e.innerHTML=`
        <div class="py-8 text-center bg-slate-950/60 rounded-2xl border border-dashed border-slate-800 text-slate-400">
          <i class="fa-solid fa-book-journal-whills text-2xl text-slate-600 mb-2 block"></i>
          <p class="text-xs">H\u0259l\u0259lik laboratoriya qeydiniz yoxdur.</p>
          <button onclick="MembersPortal.openCreateNoteModal()" class="mt-2 text-cyan-400 hover:text-cyan-300 text-xs font-semibold underline">
            + \u0130lk Laboratoriya Qeydinizi Yaz\u0131n
          </button>
        </div>
      `;return}e.innerHTML=t.map(s=>`
      <div class="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition space-y-2.5 shadow-lg">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
              ${escapeHtml(s.category||"Hesablama Biologiyas\u0131")}
            </span>
            <h5 class="text-sm font-bold text-white mt-1 leading-snug">${escapeHtml(s.title)}</h5>
          </div>
          <button onclick="MembersPortal.deleteNote('${s.id}')" class="p-1 text-slate-500 hover:text-rose-400 transition" title="Qeydi Sil">
            <i class="fa-regular fa-trash-can text-xs"></i>
          </button>
        </div>

        <div class="bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 text-xs text-slate-200 whitespace-pre-wrap font-mono leading-relaxed max-h-48 overflow-y-auto">
          ${escapeHtml(s.content)}
        </div>

        <div class="flex items-center justify-between text-[10px] text-slate-500 pt-1">
          <span><i class="fa-regular fa-calendar-check mr-1"></i>${s.createdAt||""}</span>
          <span class="text-teal-400/80 font-mono"><i class="fa-solid fa-shield-halved mr-1"></i>S\u0259dr\u0259 sinxronla\u015Fd\u0131r\u0131l\u0131b</span>
        </div>
      </div>
    `).join("")},openCreateNoteModal(){const e=document.getElementById("memberNoteModal");if(!e)return;const a=document.getElementById("memberNoteForm");a&&a.reset(),e.classList.remove("hidden")},handleSaveNote(e){e&&e.preventDefault();const a=typeof getActiveMember=="function"?getActiveMember():null;if(!a){showToast("Z\u0259hm\u0259t olmasa \u0259vv\u0259lc\u0259 \xFCzv hesab\u0131n\u0131za daxil olun.","warning");return}if(window.ClubSecurity){const m=window.ClubSecurity.checkRateLimit("note_submission",{maxAttempts:5,lockoutMs:15e3});if(!m.allowed){showToast(m.reason,"error");return}}const r=(document.getElementById("memberNoteTitle")?.value||"").trim(),i=document.getElementById("memberNoteCategory")?.value||"Hesablama Biologiyas\u0131",t=(document.getElementById("memberNoteContent")?.value||"").trim();if(!r||!t){showToast("Ba\u015Fl\u0131q v\u0259 m\u0259zmun daxil edin.","warning");return}const s=window.ClubSecurity?window.ClubSecurity.sanitizeText(r):r,l=window.ClubSecurity?window.ClubSecurity.sanitizeHtml(t):t,o=getClubData();o.memberNotes=o.memberNotes||[];const n={id:"note-"+Date.now(),memberId:a.id,memberName:a.fullName,username:a.username,title:s,category:i,content:l,createdAt:new Date().toLocaleDateString("az-AZ",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})},d="evt-note-"+Date.now()+"-"+Math.random().toString(36).slice(2,6);if(typeof window.recordProfileChangeLog=="function"&&window.recordProfileChangeLog(o,{eventId:d,timestamp:Date.now(),actorRole:"member",actorName:a.fullName,actorUsername:a.username,actionLabel:`Yeni laboratoriya qeydi \u0259lav\u0259 etdi: "${s}"`,changedFields:["Laboratoriya Qeydi"]}),o.memberNotes.unshift(n),saveClubData(o),window.ClubDatabase&&window.ClubDatabase.db)try{window.ClubDatabase.db.transaction(["notes"],"readwrite").objectStore("notes").put(n)}catch{}document.getElementById("memberNoteModal")?.classList.add("hidden"),this.renderMemberNotes(),showToast("Laboratoriya qeydiniz saxlan\u0131ld\u0131 v\u0259 Admin panelin\u0259 canl\u0131 sinxronla\u015Fd\u0131r\u0131ld\u0131!","success"),typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({eventId:d,action:"MEMBER_NOTE_ADDED",memberId:a.id,username:a.username,note:n,actorRole:"member",actorName:a.fullName,actorUsername:a.username,changedFields:["Laboratoriya Qeydi"]})},deleteNote(e){if(!confirm("Bu qeydi silm\u0259k ist\u0259diyiniz\u0259 \u0259minsiniz?"))return;const a=getClubData();a.memberNotes=(a.memberNotes||[]).filter(r=>r.id!==e),saveClubData(a),this.renderMemberNotes(),showToast("Qeyd silindi.","info"),window.SyncEngine&&window.SyncEngine.broadcast("MEMBER_NOTE_DELETED",{noteId:e})},openChangePasswordModal(){const e=document.getElementById("memberChangePasswordModal");if(!e)return;const a=document.getElementById("memberNewPass");a&&(a.value=""),e.classList.remove("hidden")},async handleChangePassword(e){e&&e.preventDefault();const a=typeof getActiveMember=="function"?getActiveMember():null;if(!a)return;const r=(document.getElementById("memberNewPass")?.value||"").trim();if(r.length<5){showToast("\u015Eifr\u0259 \u0259n az\u0131 5 simvol olmal\u0131d\u0131r.","warning");return}const i=getClubData();i.members=i.members||[];const t=i.members.find(s=>s.id===a.id||s.username&&a.username&&s.username.toLowerCase()===a.username.toLowerCase());if(t){let s="",l="",o="",n=null;if(window.CMSSCryptoVault&&typeof window.CMSSCryptoVault.hashPasswordWithSalt=="function"){const p=await window.CMSSCryptoVault.hashPasswordWithSalt(r);s=p.authSalt,l=p.authHash,o=await window.CMSSCryptoVault.hashLoginIdentifier(t.username||t.email||""),n=await window.CMSSCryptoVault.sealForAdmin({roleType:"member",id:t.id,fullName:t.fullName||"",username:t.username||"",password:r,email:t.email||"",phone:t.phone||""}),t.authSalt=s,t.authHash=l,t.loginHash=o,n&&(t.encVault=n),t.password=""}const d=(i.applications||[]).find(p=>p.memberId===t.id||p.username&&t.username&&p.username.toLowerCase()===t.username.toLowerCase());d&&(l&&(d.authSalt=s,d.authHash=l,d.loginHash=o,n&&(d.encVault=n)),d.password="");const m="evt-pass-"+Date.now()+"-"+Math.random().toString(36).slice(2,6);typeof window.recordProfileChangeLog=="function"&&window.recordProfileChangeLog(i,{eventId:m,timestamp:Date.now(),actorRole:"member",actorName:t.fullName,actorUsername:t.username,actionLabel:"Giri\u015F \u015Fifr\u0259sini kriptoqrafik olaraq yenil\u0259di",changedFields:["Giri\u015F \u015Fifr\u0259si (\u015Eifr\u0259l\u0259nib)"]}),saveClubData(i);const b=Object.assign({},t,{password:""});localStorage.setItem("wcu_active_member",JSON.stringify(b)),document.getElementById("memberChangePasswordModal")?.classList.add("hidden"),showToast("\u015Eifr\u0259niz kriptoqrafik olaraq yenil\u0259ndi v\u0259 Admin Seyfin\u0259 \u015Fifr\u0259li \u015F\u0259kild\u0259 sinxronla\u015Fd\u0131r\u0131ld\u0131!","success"),typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({eventId:m,action:"MEMBER_PASSWORD_CHANGED",memberId:t.id,username:t.username,authSalt:s,authHash:l,loginHash:o,encVault:n,actorRole:"member",actorName:t.fullName,actorUsername:t.username,actionLabel:"Giri\u015F \u015Fifr\u0259sini yenil\u0259di",changedFields:["Giri\u015F \u015Fifr\u0259si"]})}},getProfileEditLimitStatus(e){if(!e||!e.lastProfileEditedAt)return{allowed:!0,hoursLeft:0,minsLeft:0,lastEditedStr:""};const a=new Date(e.lastProfileEditedAt).getTime();if(isNaN(a))return{allowed:!0,hoursLeft:0,minsLeft:0,lastEditedStr:""};const r=Date.now()-a,i=1440*60*1e3;if(r>=i)return{allowed:!0,hoursLeft:0,minsLeft:0,lastEditedStr:new Date(a).toLocaleString("az-AZ")};const t=i-r,s=Math.floor(t/(1e3*60*60)),l=Math.ceil(t%(1e3*60*60)/(1e3*60));return{allowed:!1,hoursLeft:s,minsLeft:l,lastEditedStr:new Date(a).toLocaleString("az-AZ")}},renderMemberDossier(){const e=typeof getActiveMember=="function"?getActiveMember():null,a=document.getElementById("memberDossierOverviewGrid"),r=document.getElementById("memberDossierLimitBadge");if(!e||!a)return;const t=(getClubData().applications||[]).find(S=>e.id&&S.memberId===e.id||e.username&&S.username&&S.username.toLowerCase()===e.username.toLowerCase()||e.email&&S.email&&S.email.toLowerCase()===e.email.toLowerCase())||{},s=this.getProfileEditLimitStatus(e);r&&(s.allowed?r.innerHTML=`
          <span class="px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5 shadow-sm">
            <i class="fa-solid fa-circle-check text-emerald-400"></i> Bu g\xFCn redakt\u0259 h\xFCququnuz aktivdir (G\xFCnd\u0259 1 d\u0259f\u0259)
          </span>
        `:r.innerHTML=`
          <span class="px-3 py-1.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1.5 shadow-sm">
            <i class="fa-solid fa-clock-rotate-left text-amber-400"></i> G\xFCnd\u0259lik limit dolub \u2022 Qalan: ${s.hoursLeft}s ${s.minsLeft}d
          </span>
        `);const l=e.fullName||t.fullName||"Qeyd edilm\u0259yib",o=e.faculty||t.faculty||"Qeyd edilm\u0259yib",n=e.major||t.major||"Qeyd edilm\u0259yib",d=e.course||t.course||"Qeyd edilm\u0259yib",m=e.studyLang||t.studyLang||"Az\u0259rbaycan b\xF6lm\u0259si",b=e.gpa||t.gpa||"",p=e.phone||t.phone||"Qeyd edilm\u0259yib",h=e.email||t.email||"Qeyd edilm\u0259yib",M=e.profileUrl||t.profileUrl||"",k=e.programmingSkill||t.programmingSkill||"M\u0259lumat daxil edilm\u0259yib",u=e.tools&&e.tools.length?e.tools:t.tools||[],g=e.bioTools&&e.bioTools.length?e.bioTools:t.bioTools||[],f=e.bioKnowledge||t.bioKnowledge||"M\u0259lumat yoxdur",E=e.osType||t.osType||"Windows",v=e.researchTracks&&e.researchTracks.length?e.researchTracks:t.researchTracks||[],y=e.roleInterest||t.roleInterest||"Aktiv T\u0259l\u0259b\u0259",D=e.weeklyTime||t.weeklyTime||"H\u0259ft\u0259d\u0259 2\u20134 saat",I=e.motivation||t.motivation||"Motivasiya m\u0259tni yaz\u0131lmay\u0131b.",T=e.yearGoal||t.yearGoal||"";a.innerHTML=`
      <!-- Card 1: Akademik M\u0259lumatlar -->
      <div class="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3 shadow-md hover:border-teal-500/40 transition">
        <div class="flex items-center gap-2 pb-2 border-b border-slate-800">
          <div class="w-7 h-7 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center text-xs">
            <i class="fa-solid fa-graduation-cap"></i>
          </div>
          <h4 class="text-xs font-bold text-white uppercase tracking-wider">Akademik T\u0259hsil</h4>
        </div>
        <div class="space-y-2 text-xs">
          <div>
            <span class="text-slate-400 block text-[11px]">Universitet / \u0130nstitut:</span>
            <span class="text-teal-300 font-semibold break-words-anywhere">${escapeHtml(o)}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[11px]">\u0130xtisas v\u0259 Kurs / M\u0259zun Statusu:</span>
            <span class="text-white font-medium break-words-anywhere">${escapeHtml(n)} \u2022 ${escapeHtml(d)}${/m[əe]zun/i.test(d)?' <span class="inline-flex items-center gap-1 ml-1 px-1.5 py-0.5 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[10px] font-bold"><i class="fa-solid fa-user-graduate text-[9px]"></i>M\u0259zun</span>':""}</span>
          </div>
          <div class="flex items-center justify-between text-slate-300 pt-1">
            <span>T\u0259dris Dili: <strong>${escapeHtml(m)}</strong></span>
            ${b?`<span>GPA: <strong class="text-cyan-400">${escapeHtml(b)}</strong></span>`:""}
          </div>
        </div>
      </div>

      <!-- Card 2: Texniki v\u0259 Proqramla\u015Fd\u0131rma S\u0259ri\u015Ft\u0259si -->
      <div class="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3 shadow-md hover:border-cyan-500/40 transition">
        <div class="flex items-center gap-2 pb-2 border-b border-slate-800">
          <div class="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-xs">
            <i class="fa-solid fa-laptop-code"></i>
          </div>
          <h4 class="text-xs font-bold text-white uppercase tracking-wider">Texniki S\u0259ri\u015Ft\u0259</h4>
        </div>
        <div class="space-y-2 text-xs">
          <div>
            <span class="text-slate-400 block text-[11px]">Proqramla\u015Fd\u0131rma S\u0259viyy\u0259si:</span>
            <span class="text-cyan-300 font-semibold">${escapeHtml(k)}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[11px]">B\u0259l\u0259d Oldu\u011Fu Dill\u0259r & Al\u0259tl\u0259r:</span>
            <div class="flex flex-wrap gap-1 mt-1">
              ${u.length?u.map(S=>`<span class="px-2 py-0.5 rounded-lg bg-teal-50 text-teal-800 border border-teal-200 text-[10px] font-semibold">${escapeHtml(S)}</span>`).join(""):'<span class="text-slate-500">Qeyd edilm\u0259yib</span>'}
            </div>
          </div>
          <div class="text-slate-300 pt-1">
            <span>\u018Fm\u0259liyyat Sistemi: <strong>${escapeHtml(E)}</strong></span>
          </div>
        </div>
      </div>

      <!-- Card 3: Bioloji Baza & T\u0259dqiqat Sah\u0259l\u0259ri -->
      <div class="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3 shadow-md hover:border-emerald-500/40 transition">
        <div class="flex items-center gap-2 pb-2 border-b border-slate-800">
          <div class="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs">
            <i class="fa-solid fa-dna"></i>
          </div>
          <h4 class="text-xs font-bold text-white uppercase tracking-wider">Bioinformatika & T\u0259dqiqat</h4>
        </div>
        <div class="space-y-2 text-xs">
          <div>
            <span class="text-slate-400 block text-[11px]">Bioloji Baza Biliyi:</span>
            <span class="text-emerald-300 font-medium">${escapeHtml(f)}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[11px]">Bioloji Veril\u0259nl\u0259r Bazalar\u0131:</span>
            <div class="flex flex-wrap gap-1 mt-1">
              ${g.length?g.map(S=>`<span class="px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-800/60 text-[10px] font-medium">${escapeHtml(S)}</span>`).join(""):'<span class="text-slate-500">Qeyd edilm\u0259yib</span>'}
            </div>
          </div>
          <div>
            <span class="text-slate-400 block text-[11px]">\u0130xtisasla\u015Fma \u0130stiqam\u0259tl\u0259ri:</span>
            <div class="flex flex-wrap gap-1 mt-1">
              ${v.length?v.map(S=>`<span class="px-2 py-0.5 rounded bg-teal-950/60 text-teal-300 border border-teal-800/60 text-[10px] font-medium">${escapeHtml(S)}</span>`).join(""):'<span class="text-slate-500">\xDCmumi</span>'}
            </div>
          </div>
        </div>
      </div>

      <!-- Card 4: \u018Flaq\u0259 v\u0259 Klubda \u0130\u015Ftirak -->
      <div class="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3 shadow-md hover:border-amber-500/40 transition">
        <div class="flex items-center gap-2 pb-2 border-b border-slate-800">
          <div class="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center text-xs">
            <i class="fa-solid fa-address-book"></i>
          </div>
          <h4 class="text-xs font-bold text-white uppercase tracking-wider">\u018Flaq\u0259 & \u0130\u015Ftirak</h4>
        </div>
        <div class="space-y-2 text-xs">
          <div>
            <span class="text-slate-400 block text-[11px]">\u018Flaq\u0259 N\xF6mr\u0259si (WhatsApp):</span>
            <span class="text-white font-medium">${escapeHtml(p)}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[11px]">E-po\xE7t \xDCnvan\u0131:</span>
            <span class="text-slate-300 font-mono text-[11px] break-words-anywhere">${escapeHtml(h)}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[11px]">Klub Rolu & Vaxt:</span>
            <span class="text-amber-300 font-medium">${escapeHtml(y)} \u2022 ${escapeHtml(D)}</span>
          </div>
          ${M?`
          <div class="pt-1">
            <a href="${escapeHtml(M)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 underline font-mono text-[11px]">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> Profil Linki (LinkedIn/GitHub)
            </a>
          </div>
          `:""}

          <!-- Giri\u015F M\u0259lumatlar\u0131 (Kriptoqrafik Qorunur) -->
          <div class="mt-2.5 pt-2 border-t border-slate-800 space-y-1.5 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/80">
            <div class="flex items-center justify-between text-[11px]">
              <span class="text-slate-400">Giri\u015F Login (@username):</span>
              <span class="font-mono font-bold text-cyan-300">@${escapeHtml(e.username||t.username||"")}</span>
            </div>
            <div class="flex items-center justify-between text-[11px]">
              <span class="text-slate-400">\u015Eifr\u0259 T\u0259hl\xFCk\u0259sizliyi:</span>
              <span class="font-mono font-bold text-emerald-300 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/60"><i class="fa-solid fa-shield-halved mr-1"></i>\u015Eifr\u0259l\u0259nib (SHA-256)</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Card 5: Motivasiya M\u0259ktubu v\u0259 1 \u0130llik H\u0259d\u0259f (Full Width) -->
      <div class="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3 sm:col-span-2 lg:col-span-4 shadow-md">
        <div class="flex items-center gap-2 pb-2 border-b border-slate-800">
          <div class="w-7 h-7 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center text-xs">
            <i class="fa-solid fa-heart"></i>
          </div>
          <h4 class="text-xs font-bold text-white uppercase tracking-wider">Motivasiya v\u0259 F\u0259rdi H\u0259d\u0259fl\u0259r</h4>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <span class="text-slate-400 block text-[11px] mb-1">Klub \xFC\xE7\xFCn Motivasiya M\u0259ktubunuz:</span>
            <p class="text-slate-200 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800 italic leading-relaxed break-words-anywhere">
              "${escapeHtml(I)}"
            </p>
          </div>
          ${T?`
          <div>
            <span class="text-slate-400 block text-[11px] mb-1">1 \u0130llik F\u0259rdi Elmi H\u0259d\u0259finiz:</span>
            <p class="text-amber-200 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800 leading-relaxed break-words-anywhere">
              ${escapeHtml(T)}
            </p>
          </div>
          `:`
          <div>
            <span class="text-slate-400 block text-[11px] mb-1">1 \u0130llik F\u0259rdi Elmi H\u0259d\u0259finiz:</span>
            <p class="text-slate-500 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800 italic leading-relaxed">
              Konkret h\u0259d\u0259f daxil edilm\u0259yib. "M\u0259lumatlar\u0131 Redakt\u0259 Et" d\xFCym\u0259sind\u0259n \u0259lav\u0259 ed\u0259 bil\u0259rsiniz.
            </p>
          </div>
          `}
        </div>
      </div>
    `},handleProfileEditPhotoSelect(e){const a=e.target.files&&e.target.files[0];if(!a)return;if(!a.type.startsWith("image/")){showToast("Z\u0259hm\u0259t olmasa \u015F\u0259kil fayl\u0131 se\xE7in (PNG, JPG, WEBP).","warning");return}const r=new FileReader;r.onload=i=>{const t=new Image;t.onload=()=>{const s=document.createElement("canvas"),l=256;let o=t.width,n=t.height;o>n?o>l&&(n=Math.round(n*l/o),o=l):n>l&&(o=Math.round(o*l/n),n=l),s.width=o,s.height=n,s.getContext("2d").drawImage(t,0,0,o,n);const m=s.toDataURL("image/jpeg",.82);window._tempProfileEditPhoto=m;const b=document.getElementById("mepPhotoPreviewBox");b&&(b.innerHTML=`<img src="${m}" class="w-full h-full object-cover rounded-xl" />`)},t.src=i.target.result},r.readAsDataURL(a)},openEditProfileModal(){const e=typeof getActiveMember=="function"?getActiveMember():null;if(!e){showToast("Z\u0259hm\u0259t olmasa \u0259vv\u0259lc\u0259 \xFCzv hesab\u0131n\u0131za daxil olun.","warning");return}const a=document.getElementById("memberEditProfileModal");if(!a)return;window._tempProfileEditPhoto=e.photo||"";const i=(getClubData().applications||[]).find(u=>e.id&&u.memberId===e.id||e.username&&u.username&&u.username.toLowerCase()===e.username.toLowerCase()||e.email&&u.email&&u.email.toLowerCase()===e.email.toLowerCase())||{},t=this.getProfileEditLimitStatus(e),s=document.getElementById("mepEligibilityAlertBox"),l=document.getElementById("btnSaveMemberProfile"),o=document.getElementById("memberEditProfileForm");s&&(t.allowed?s.innerHTML=`
          <div class="p-3.5 rounded-2xl bg-emerald-950/70 border border-emerald-500/50 text-emerald-300 text-xs flex items-start gap-3 shadow-md">
            <i class="fa-solid fa-circle-check text-emerald-400 text-base shrink-0 mt-0.5"></i>
            <div>
              <strong class="font-bold text-emerald-200">G\xFCnd\u0259lik Redakt\u0259 H\xFCququnuz Aktivdir:</strong>
              <p class="mt-0.5 text-slate-300">Bu g\xFCn m\u0259lumatlar\u0131n\u0131z\u0131 redakt\u0259 ed\u0259 bil\u0259rsiniz. D\u0259yi\u015Fiklikl\u0259ri yadda saxlad\u0131qdan sonra n\xF6vb\u0259ti redakt\u0259 h\xFCququ 24 saat sonra a\xE7\u0131lacaq. D\u0259yi\u015Fiklikl\u0259r h\u0259m\xE7inin Admin panelind\u0259 canl\u0131 yenil\u0259nir.</p>
            </div>
          </div>
        `:s.innerHTML=`
          <div class="p-3.5 rounded-2xl bg-amber-950/70 border border-amber-500/50 text-amber-300 text-xs flex items-start gap-3 shadow-md">
            <i class="fa-solid fa-clock-rotate-left text-amber-400 text-base shrink-0 mt-0.5"></i>
            <div>
              <strong class="font-bold text-amber-200">G\xFCnd\u0259lik Limit Aktivdir (Son redakt\u0259: ${t.lastEditedStr||"Bu g\xFCn"}):</strong>
              <p class="mt-0.5 text-slate-300">Qaydalara \u0259sas\u0259n, m\u0259lumatlar\u0131n\u0131z\u0131 g\xFCnd\u0259 \u0259n \xE7ox 1 d\u0259f\u0259 yenil\u0259y\u0259 bil\u0259rsiniz. N\xF6vb\u0259ti redakt\u0259 \xFC\xE7\xFCn qalan vaxt: <span class="font-bold text-amber-300 underline">${t.hoursLeft} saat ${t.minsLeft} d\u0259qiq\u0259</span>. Hal-haz\u0131rda yaln\u0131z n\u0259z\u0259rd\u0259n ke\xE7ir\u0259 bil\u0259rsiniz.</p>
            </div>
          </div>
        `);const n=(u,g)=>{const f=document.getElementById(u);f&&(f.value=g||"")};n("mepFullName",e.fullName||i.fullName||""),n("mepPatronymic",e.patronymic||i.patronymic||""),n("mepEmail",e.email||i.email||""),n("mepPhone",e.phone||i.phone||""),n("mepProfileUrl",e.profileUrl||i.profileUrl||""),n("mepMajor",e.major||i.major||"");const d=document.getElementById("mepCourse");typeof window.setCourseSelectValue=="function"?window.setCourseSelectValue(d,e.course||i.course||"Bakalavr (I kurs)"):n("mepCourse",e.course||i.course||"Bakalavr (I kurs)"),n("mepStudyLang",e.studyLang||i.studyLang||"Az\u0259rbaycan b\xF6lm\u0259si"),n("mepGpa",e.gpa||i.gpa||""),n("mepBioKnowledge",e.bioKnowledge||i.bioKnowledge||"G\xFCcl\xFC biologiya bazam var (Genetika, Molekulyar biologiya)"),n("mepOsType",e.osType||i.osType||"Windows"),n("mepRoleInterest",e.roleInterest||i.roleInterest||"Aktiv T\u0259l\u0259b\u0259 / T\u0259lim v\u0259 Seminar \u0130\u015Ftirak\xE7\u0131s\u0131"),n("mepWeeklyTime",e.weeklyTime||i.weeklyTime||"H\u0259ft\u0259d\u0259 2\u20134 saat"),n("mepMotivation",e.motivation||i.motivation||""),n("mepYearGoal",e.yearGoal||i.yearGoal||""),n("mepNewPassword","");const m=document.getElementById("mepFaculty");if(m){const u=e.faculty||i.faculty||"(WCU) - Y\xFCks\u0259k Texnologiyalar v\u0259 T\u0259bi\u0259t Elml\u0259ri M\u0259kt\u0259bi";if(m.value=u,!m.value){for(let g of m.options)if(g.value===u||g.text===u){m.value=g.value;break}}}const b=e.programmingSkill||i.programmingSkill||"He\xE7 biri (S\u0131f\u0131rdan \xF6yr\u0259nm\u0259k ist\u0259yir\u0259m)";document.querySelectorAll('input[name="mepProgSkill"]').forEach(u=>{u.checked=u.value===b||u.value.includes(b.slice(0,8))});const p=e.tools&&e.tools.length?e.tools:i.tools||[];document.querySelectorAll('input[name="mepToolsCheck"]').forEach(u=>{u.checked=p.includes(u.value)});const h=e.bioTools&&e.bioTools.length?e.bioTools:i.bioTools||[];document.querySelectorAll('input[name="mepBioToolsCheck"]').forEach(u=>{u.checked=h.includes(u.value)});const M=e.researchTracks&&e.researchTracks.length?e.researchTracks:i.researchTracks||[];document.querySelectorAll('input[name="mepTracksCheck"]').forEach(u=>{u.checked=M.includes(u.value)});const k=document.getElementById("mepPhotoPreviewBox");if(k){const u=e.photo||i.photo||"";u?k.innerHTML=`<img src="${u}" class="w-full h-full object-cover rounded-xl" />`:k.innerHTML='<i class="fa-solid fa-camera text-sm"></i>'}if(o){o.querySelectorAll("input:not(#mepEmail), select, textarea").forEach(f=>{f.disabled=!t.allowed});const g=document.getElementById("mepEmail");g&&(g.disabled=!0)}l&&(t.allowed?(l.disabled=!1,l.innerHTML='<i class="fa-solid fa-floppy-disk"></i> Yadda Saxla v\u0259 Yenil\u0259 (G\xFCnd\u0259 1 D\u0259f\u0259)',l.className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"):(l.disabled=!0,l.innerHTML=`<i class="fa-solid fa-lock"></i> G\xFCnd\u0259lik Limit Dolub (${t.hoursLeft}s ${t.minsLeft}d)`,l.className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-800 text-slate-400 border border-slate-700 font-bold text-xs flex items-center justify-center gap-2 cursor-not-allowed opacity-75")),a.classList.remove("hidden")},closeEditProfileModal(){const e=document.getElementById("memberEditProfileModal");e&&e.classList.add("hidden")},submitProfileEdit(e){e&&e.preventDefault();const a=typeof getActiveMember=="function"?getActiveMember():null;if(!a)return;const r=this.getProfileEditLimitStatus(a);if(!r.allowed){showToast(`G\xFCnd\u0259lik limit dolub! M\u0259lumatlar\u0131 g\xFCnd\u0259 yaln\u0131z 1 d\u0259f\u0259 yenil\u0259m\u0259k olar. N\xF6vb\u0259ti redakt\u0259 \xFC\xE7\xFCn ${r.hoursLeft} saat ${r.minsLeft} d\u0259qiq\u0259 g\xF6zl\u0259m\u0259lisiniz.`,"warning");return}const i=(document.getElementById("mepFullName")?.value||"").trim(),t=(document.getElementById("mepPatronymic")?.value||"").trim(),s=(document.getElementById("mepPhone")?.value||"").trim(),l=(document.getElementById("mepProfileUrl")?.value||"").trim(),o=document.getElementById("mepFaculty")?.value||"",n=(document.getElementById("mepMajor")?.value||"").trim(),d=document.getElementById("mepCourse")?.value||"",m=document.getElementById("mepStudyLang")?.value||"Az\u0259rbaycan b\xF6lm\u0259si",b=(document.getElementById("mepGpa")?.value||"").trim(),p=document.getElementById("mepBioKnowledge")?.value||"",h=document.getElementById("mepOsType")?.value||"Windows",M=document.getElementById("mepRoleInterest")?.value||"",k=document.getElementById("mepWeeklyTime")?.value||"",u=(document.getElementById("mepMotivation")?.value||"").trim(),g=(document.getElementById("mepYearGoal")?.value||"").trim(),f=(document.getElementById("mepNewPassword")?.value||"").trim(),E=document.querySelector('input[name="mepProgSkill"]:checked')?.value||"He\xE7 biri (S\u0131f\u0131rdan \xF6yr\u0259nm\u0259k ist\u0259yir\u0259m)",v=[];document.querySelectorAll('input[name="mepToolsCheck"]:checked').forEach(w=>v.push(w.value));const y=[];document.querySelectorAll('input[name="mepBioToolsCheck"]:checked').forEach(w=>y.push(w.value));const D=[];if(document.querySelectorAll('input[name="mepTracksCheck"]:checked').forEach(w=>D.push(w.value)),!i||!n||!o){showToast("Z\u0259hm\u0259t olmasa t\u0259l\u0259b olunan b\xFCt\xFCn xanalar\u0131 doldurun.","warning");return}if(f&&f.length<4){showToast("Giri\u015F \u015Fifr\u0259si \u0259n az\u0131 4 simvol olmal\u0131d\u0131r.","warning");return}const I=new Date().toISOString(),T=getClubData();T.members=T.members||[],T.applications=T.applications||[];const S=T.members.findIndex(w=>w.id===a.id||w.username&&w.username.toLowerCase()===a.username.toLowerCase()),c=S!==-1?T.members[S]:a,C=[];(c.fullName||"")!==i&&C.push("Ad/Soyad"),(c.phone||"")!==s&&C.push("Telefon"),(c.faculty||"")!==o&&C.push("Universitet/Fak\xFClt\u0259"),(c.major||"")!==n&&C.push("\u0130xtisas"),(c.course||"")!==d&&C.push("Kurs / M\u0259zun statusu"),(c.gpa||"")!==b&&C.push("GPA"),(c.profileUrl||"")!==l&&C.push("Profil Linki"),(c.motivation||"")!==u&&C.push("Motivasiya"),(c.yearGoal||"")!==g&&C.push("1 \u0130llik H\u0259d\u0259f"),window._tempProfileEditPhoto&&window._tempProfileEditPhoto!==(c.photo||"")&&C.push("Profil \u015E\u0259kli"),f&&C.push("Giri\u015F \u015Eifr\u0259si"),C.length===0&&C.push("Anket m\u0259lumatlar\u0131"),c.fullName=i,c.patronymic=t,c.phone=s,c.profileUrl=l,c.faculty=o,c.major=n,c.course=d,c.studyLang=m,c.gpa=b,c.programmingSkill=E,c.tools=v,c.bioTools=y,c.bioKnowledge=p,c.osType=h,c.researchTracks=D,c.roleInterest=M,c.weeklyTime=k,c.motivation=u,c.yearGoal=g,c.lastProfileEditedAt=I,window._tempProfileEditPhoto&&(c.photo=window._tempProfileEditPhoto),f&&(c.password=f),S!==-1&&(T.members[S]=c);const P=T.applications.findIndex(w=>c.id&&w.memberId===c.id||c.username&&w.username&&w.username.toLowerCase()===c.username.toLowerCase()||c.email&&w.email&&w.email.toLowerCase()===c.email.toLowerCase());let x=null;P!==-1?(x=T.applications[P],x.fullName=i,x.patronymic=t,x.phone=s,x.profileUrl=l,x.faculty=o,x.major=n,x.course=d,x.studyLang=m,x.gpa=b,x.programmingSkill=E,x.tools=v,x.bioTools=y,x.bioKnowledge=p,x.osType=h,x.researchTracks=D,x.roleInterest=M,x.weeklyTime=k,x.motivation=u,x.yearGoal=g,x.lastProfileEditedAt=I,window._tempProfileEditPhoto&&(x.photo=window._tempProfileEditPhoto),f&&(x.password=f),T.applications[P]=x):(x={id:"app-"+Date.now(),memberId:c.id,fullName:i,patronymic:t,email:c.email,phone:s,profileUrl:l,photo:c.photo||"",faculty:o,major:n,course:d,studyLang:m,gpa:b,username:c.username,password:c.password,programmingSkill:E,tools:v,bioTools:y,bioKnowledge:p,osType:h,researchTracks:D,roleInterest:M,weeklyTime:k,motivation:u,yearGoal:g,dateApplied:c.registeredAt||new Date().toISOString().slice(0,10),status:c.status||"G\xF6zl\u0259yir",adminNotes:"",lastProfileEditedAt:I},T.applications.unshift(x));const B="evt-memprof-"+Date.now()+"-"+Math.random().toString(36).slice(2,6);typeof window.recordProfileChangeLog=="function"&&window.recordProfileChangeLog(T,{eventId:B,timestamp:Date.now(),actorRole:"member",actorName:c.fullName,actorUsername:c.username,actionLabel:"\xDCzv profil m\u0259lumatlar\u0131n\u0131 yenil\u0259di",changedFields:C}),saveClubData(T),localStorage.setItem("wcu_active_member",JSON.stringify(c)),window.ClubDatabase&&(window.ClubDatabase.provisionMember(c),typeof window.ClubDatabase.saveApplication=="function"&&window.ClubDatabase.saveApplication(x));const $={eventId:B,action:"UPDATE_MEMBER_DOSSIER",memberId:c.id,username:c.username,actorRole:"member",actorName:c.fullName,actorUsername:c.username,actionLabel:"\xDCzv profil m\u0259lumatlar\u0131n\u0131 yenil\u0259di",changedFields:C,member:{...c,photo:""},application:{...x,photo:""},timestamp:Date.now()};typeof window.publishCloudSyncEvent=="function"?window.publishCloudSyncEvent($):window.SyncEngine&&window.SyncEngine.broadcast("UPDATE_MEMBER_DOSSIER",$),typeof fetch=="function"&&fetch("/api/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify($)}).catch(w=>console.warn("API sync error:",w)),this.closeEditProfileModal(),this.renderMemberDashboard(),window.PresidentPortal&&typeof window.PresidentPortal.renderApplicationsTable=="function"&&(window.PresidentPortal.renderApplicationsTable(),window.PresidentPortal.renderMembersAccountsTable(),PresidentPortal.renderProfileChangeLog&&PresidentPortal.renderProfileChangeLog()),showToast("M\xFCraci\u0259t v\u0259 anket m\u0259lumatlar\u0131n\u0131z u\u011Furla yenil\u0259ndi v\u0259 Admin panelin\u0259 g\xF6nd\u0259rildi! G\xFCnd\u0259lik limit aktivl\u0259\u015Fdirildi (n\xF6vb\u0259ti redakt\u0259 24 saat sonra).","success")},renderDiscussions(){const e=document.getElementById("memberDiscussionsContainer");if(!e)return;const r=getClubData().discussions||[];if(r.length===0){e.innerHTML='<div class="text-slate-400 text-xs py-4 text-center">H\u0259l\u0259lik he\xE7 bir m\xFCzakir\u0259 yoxdur. \u0130lk sual\u0131 v\u0259 ya m\xF6vzunu siz ba\u015Flay\u0131n!</div>';return}e.innerHTML=r.map(i=>`
      <div class="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3 transition hover:border-slate-700">
        <div class="flex items-start justify-between">
          <div class="flex items-center gap-2.5">
            <span class="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-lg border border-slate-700">
              ${i.avatar||""}
            </span>
            <div>
              <div class="flex items-center gap-2">
                <span class="font-semibold text-white text-sm">${escapeHtml(i.author)}</span>
                <span class="text-[11px] px-2 py-0.5 rounded-full ${i.role==="S\u0259dr"?"bg-amber-500/20 text-amber-300 border border-amber-500/30":"bg-teal-500/20 text-teal-300 border border-teal-500/30"}">${escapeHtml(i.role)}</span>
              </div>
              <span class="text-[11px] text-slate-400">${i.date}</span>
            </div>
          </div>
        </div>

        <div>
          <h5 class="font-bold text-slate-100 text-sm mb-1">${escapeHtml(i.title)}</h5>
          <p class="text-slate-300 text-xs leading-relaxed">${escapeHtml(i.content)}</p>
        </div>

        ${i.replies&&i.replies.length>0?`
          <div class="pl-4 border-l-2 border-slate-800 space-y-2 pt-2">
            ${i.replies.map(t=>`
              <div class="bg-slate-950/50 p-2.5 rounded-lg border border-slate-800/80 text-xs">
                <div class="flex items-center justify-between text-slate-400 text-[11px] mb-1">
                  <span class="font-medium text-teal-300">${escapeHtml(t.author)}</span>
                  <span>${t.date}</span>
                </div>
                <p class="text-slate-300">${escapeHtml(t.text)}</p>
              </div>
            `).join("")}
          </div>
        `:""}

        <div class="pt-2 flex items-center gap-2">
          <input type="text" id="replyInput_${i.id}" placeholder="Cavab yaz\u0131n..." class="flex-1 bg-slate-950/80 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-teal-500" />
          <button onclick="MembersPortal.addReply('${i.id}')" class="px-3 py-1.5 bg-teal-600/80 hover:bg-teal-500 text-white rounded-lg text-xs font-medium transition">
            Cavabla
          </button>
        </div>
      </div>
    `).join("")},addDiscussion(e,a){if(!e.trim()||!a.trim()){showToast("Z\u0259hm\u0259t olmasa ba\u015Fl\u0131q v\u0259 m\u0259tn daxil edin.","warning");return}const r=getClubData();r.discussions=r.discussions||[];const i=typeof getActiveMember=="function"?getActiveMember():null,t=typeof isPresidentLoggedIn=="function"&&isPresidentLoggedIn(),s=t?"Sistem \u0130dar\u0259\xE7isi (S\xFCleyman Hac\u0131zad\u0259)":i?i.fullName:"Klub \xDCzv\xFC",l=t?"S\u0259dr":"\xDCzv";r.discussions.unshift({id:"disc-"+Date.now(),author:s,role:l,avatar:"",date:new Date().toLocaleTimeString("az-AZ",{hour:"2-digit",minute:"2-digit"}),title:e.trim(),content:a.trim(),replies:[]}),saveClubData(r),this.renderDiscussions(),showToast("M\xFCzakir\u0259 u\u011Furla d\u0259rc olundu!","success"),window.SyncEngine&&window.SyncEngine.broadcast("DISCUSSION_ADDED")},addReply(e){const a=document.getElementById("replyInput_"+e);if(!a||!a.value.trim())return;const r=getClubData(),i=(r.discussions||[]).find(o=>o.id===e);if(!i)return;const t=typeof getActiveMember=="function"?getActiveMember():null,l=typeof isPresidentLoggedIn=="function"&&isPresidentLoggedIn()?"Sistem \u0130dar\u0259\xE7isi (S\xFCleyman Hac\u0131zad\u0259)":t?t.fullName:"Klub \xDCzv\xFC";i.replies=i.replies||[],i.replies.push({author:l,date:new Date().toLocaleTimeString("az-AZ",{hour:"2-digit",minute:"2-digit"}),text:a.value.trim()}),saveClubData(r),a.value="",this.renderDiscussions(),showToast("Cavab\u0131n\u0131z \u0259lav\u0259 edildi!","success"),window.SyncEngine&&window.SyncEngine.broadcast("DISCUSSION_REPLY_ADDED")},renderProgressTracker(){const e=document.getElementById("memberChecklistContainer");if(!e)return;const a=[{id:"step1",label:"Klub S\u0259n\u0259dl\u0259ri (PDF) v\u0259 28 H\u0259ft\u0259lik Sillabus il\u0259 tan\u0131\u015Fl\u0131q",defaultChecked:!0},{id:"step2",label:"M\u0259rh\u0259l\u0259 1: Python, Biopython, R v\u0259 BioMeet onlayn t\u0259dris d\u0259rsl\u0259rind\u0259 i\u015Ftirak",defaultChecked:!0},{id:"step3",label:"NCBI, UniProt, PDB v\u0259 3D Struktur Biologiyas\u0131 (Carbox / CarboxMol) t\u0259cr\xFCb\u0259si",defaultChecked:!1},{id:"step4",label:"M\u0259rh\u0259l\u0259 2: \u0130lk m\u0259zunlar aras\u0131nda \u0130lk CarboxMol Scientific Society (CMSS) Hakatonunda i\u015Ftirak",defaultChecked:!1},{id:"step5",label:"M\u0259rh\u0259l\u0259 3: Aliml\u0259rl\u0259 birg\u0259 elmi m\u0259qal\u0259l\u0259rin yaz\u0131lmas\u0131na haz\u0131rl\u0131q qrupuna qo\u015Fulmaq",defaultChecked:!1},{id:"step6",label:"M\u0259rh\u0259l\u0259 4 (Sirkulyar): Elmi i\u015F\xE7il\u0259r, \xFCzvl\u0259r v\u0259 m\xFC\u0259lliml\u0259rl\u0259 Journal Club sessiyalar\u0131",defaultChecked:!1}],r=JSON.parse(localStorage.getItem("wcu_member_progress")||"{}");e.innerHTML=a.map(i=>{const t=r[i.id]!==void 0?r[i.id]:i.defaultChecked;return`
        <label class="flex items-center gap-3 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800/80 hover:border-teal-500/40 cursor-pointer transition">
          <input type="checkbox" onchange="MembersPortal.toggleProgress('${i.id}', this.checked)" ${t?"checked":""} class="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 bg-slate-800 border-slate-700" />
          <span class="text-xs text-slate-200 ${t?"line-through text-slate-400":""}">${i.label}</span>
        </label>
      `}).join(""),this.updateProgressBar()},toggleProgress(e,a){const r=JSON.parse(localStorage.getItem("wcu_member_progress")||"{}");r[e]=a,localStorage.setItem("wcu_member_progress",JSON.stringify(r)),this.renderProgressTracker()},updateProgressBar(){const e=JSON.parse(localStorage.getItem("wcu_member_progress")||"{}"),a=6;let r=0;const i={step1:!0,step2:!0};for(let o=1;o<=a;o++){const n="step"+o;(e[n]!==void 0?e[n]:i[n])&&r++}const t=Math.round(r/a*100),s=document.getElementById("memberProgressBar"),l=document.getElementById("memberProgressPercent");s&&(s.style.width=t+"%"),l&&(l.innerText=`${r}/${a} Tap\u015F\u0131r\u0131q (${t}%)`)},renderTasks(e="all"){const a=document.getElementById("memberTasksContainer");if(!a)return;let i=getClubData().tasks||[];e!=="all"&&(e==="track:trek_a"?i=i.filter(o=>!o.trackScope||o.trackScope==="all"||o.trackScope==="trek_a"):e==="track:trek_b"?i=i.filter(o=>!o.trackScope||o.trackScope==="all"||o.trackScope==="trek_b"):i=i.filter(o=>(o.category||"").toLowerCase().includes(e.toLowerCase())));const t=typeof getActiveMember=="function"?getActiveMember():null,s=o=>String(o||"").trim().toLowerCase().replace(/^@/,"");if(t){const o=s(t.id),n=s(t.username),d=s(t.email);i=i.filter(m=>{if(!m.assignedTo||m.assignedTo==="all")return!0;const b=s(m.assignedTo),p=s(m.assignedToUsername);return o&&b===o||n&&(b===n||p===n)||d&&b===d})}const l=document.getElementById("memberTasksAccordionCount");if(l&&(l.innerText=`${i.length} Tap\u015F\u0131r\u0131q`),i.length===0){a.innerHTML=`
        <div class="col-span-full py-12 text-center text-slate-400 bg-slate-900/40 rounded-2xl border border-slate-800">
          <i class="fa-solid fa-flask-vial text-4xl mb-3 text-slate-500 block"></i>
          Bu kateqoriyada aktiv tap\u015F\u0131r\u0131q tap\u0131lmad\u0131.
        </div>
      `;return}a.innerHTML=i.map(o=>{const n=o.submissions||[],d=t?n.find(b=>!!(t.id&&b.memberId&&s(b.memberId)===s(t.id)||t.username&&b.studentUsername&&s(b.studentUsername)===s(t.username)||t.email&&b.studentEmail&&s(b.studentEmail)===s(t.email)||t.fullName&&b.studentName&&s(b.studentName)===s(t.fullName))):null,m=o.assignedTo&&o.assignedTo!=="all";return`
        <div class="glass-panel p-6 rounded-3xl border transition duration-300 flex flex-col justify-between space-y-5 group shadow-lg ${m?"bg-gradient-to-b from-amber-950/20 to-slate-900/90 border-amber-500/40 hover:border-amber-400":"border-slate-800 hover:border-teal-500/50"}">
          <div class="space-y-3.5">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="text-[11px] font-bold uppercase tracking-wider text-teal-400 px-2.5 py-1 rounded-md bg-teal-950/80 border border-teal-800/60">
                ${escapeHtml(o.category)}
              </span>
              <div class="flex items-center gap-1.5 flex-wrap">
                ${m?`
                  <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/50 flex items-center gap-1 shadow-sm">
                    <i class="fa-solid fa-bullseye text-amber-400"></i> F\u0259rdi Tap\u015F\u0131r\u0131q (Sizin \xDC\xE7\xFCn)
                  </span>
                `:`
                  <span class="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/20 flex items-center gap-1">
                    <i class="fa-solid fa-globe text-teal-400"></i> \xDCmumi Klub
                  </span>
                `}
                ${o.trackScope==="trek_a"?`
                  <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">Trek A</span>
                `:o.trackScope==="trek_b"?`
                  <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">Trek B</span>
                `:""}
                <span class="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                  ${escapeHtml(o.difficulty||"Orta")}
                </span>
              </div>
            </div>

            <h4 class="text-base sm:text-lg font-bold text-white group-hover:text-teal-300 transition leading-snug">
              ${escapeHtml(o.title)}
            </h4>

            <p class="text-xs text-slate-300 leading-relaxed line-clamp-3">
              ${escapeHtml(o.summary)}
            </p>

            <div class="flex items-center gap-4 text-xs text-slate-400 pt-2 border-t border-slate-800/60 flex-wrap">
              <span><i class="fa-regular fa-clock text-amber-400 mr-1.5"></i> Son Tarix: <strong class="text-slate-200">${escapeHtml(o.deadline)}</strong></span>
              <span><i class="fa-solid fa-users text-teal-400 mr-1.5"></i> ${m?'<strong class="text-amber-300">Yaln\u0131z Sizin Panel\u0259 T\u0259yin Edilib</strong>':escapeHtml(o.targetGroup||"B\xFCt\xFCn \xDCzvl\u0259r")}</span>
              ${o.assignedBy?`<span><i class="fa-solid fa-chalkboard-user text-indigo-400 mr-1.5"></i> T\u0259yin ed\u0259n: <strong class="text-indigo-300">${escapeHtml(o.assignedBy)}</strong></span>`:""}
            </div>

            <div class="flex items-center gap-2 flex-wrap pt-1 text-[11px]">
              ${o.document?`
                <button onclick="event.stopPropagation(); inAppDocViewer.openTaskDoc('${o.id}')" class="px-2.5 py-1 rounded-lg bg-teal-950/80 hover:bg-teal-900 text-teal-300 border border-teal-800 flex items-center gap-1.5 transition font-semibold" title="S\u0259n\u0259di y\xFCkl\u0259m\u0259d\u0259n birba\u015Fa saytda a\xE7">
                  <i class="fa-solid fa-file-lines text-teal-400"></i> ${escapeHtml(o.document.name||"S\u0259n\u0259di A\xE7")}
                </button>
              `:""}
              ${o.imageUrl?'<span class="px-2.5 py-1 rounded-lg bg-slate-900 text-slate-300 border border-slate-800 flex items-center gap-1.5"><i class="fa-solid fa-image text-cyan-400"></i> \u015E\u0259kil</span>':""}
              ${o.videoUrl?'<span class="px-2.5 py-1 rounded-lg bg-emerald-950/80 text-emerald-300 border border-emerald-800 flex items-center gap-1.5 font-medium"><i class="fa-solid fa-play text-rose-400"></i> 360p Video (Max 5 d\u0259q)</span>':""}
              ${o.starterCode?'<span class="px-2.5 py-1 rounded-lg bg-slate-900 text-slate-300 border border-slate-800 flex items-center gap-1.5"><i class="fa-solid fa-code text-emerald-400"></i> Kod</span>':""}
            </div>
          </div>

          ${d?`
            <div class="bg-slate-900/90 p-3 rounded-2xl border border-slate-800 text-xs space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-slate-400">T\u0259hvil Statusu:</span>
                <span class="px-2 py-0.5 rounded text-[11px] font-bold ${(d.status||"").includes("T\u0259sdiq")||(d.status||"").includes("Qiym\u0259t")?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/30":"bg-amber-500/20 text-amber-300 border border-amber-500/30"}">${escapeHtml(d.status||"T\u0259hvil Verildi")}</span>
              </div>
              ${d.grade!==void 0&&d.grade!==null&&d.grade!==""?`
                <div class="flex items-center justify-between text-teal-300 font-bold bg-teal-950/40 px-2.5 py-1 rounded-lg border border-teal-800/50">
                  <span class="flex items-center gap-1.5"><i class="fa-solid fa-award text-amber-400"></i> Qiym\u0259t:</span>
                  <span class="text-sm font-black text-emerald-400">${escapeHtml(d.grade)} / 100</span>
                </div>
              `:""}
              ${d.feedback?`
                <div class="text-[11px] text-indigo-200 bg-indigo-950/40 p-2.5 rounded-xl border border-indigo-900/50 space-y-1">
                  <div class="font-bold text-indigo-300 flex items-center justify-between">
                    <span class="flex items-center gap-1"><i class="fa-solid fa-chalkboard-user"></i> M\xFC\u0259llim R\u0259yi:</span>
                    <span class="text-[10px] text-slate-400 font-normal">${escapeHtml(d.reviewedBy||"Mentor")}</span>
                  </div>
                  <p class="text-slate-200 leading-relaxed italic">"${escapeHtml(d.feedback)}"</p>
                </div>
              `:""}
              ${d.presidentFeedback?`
                <div class="text-[11px] text-amber-200 bg-amber-950/30 p-2.5 rounded-xl border border-amber-900/40 space-y-1">
                  <div class="font-bold text-amber-300 flex items-center gap-1">
                    <i class="fa-solid fa-crown text-amber-400"></i> Sistem \u0130dar\u0259\xE7isinin Supervizor R\u0259yi:
                  </div>
                  <p class="text-slate-200 leading-relaxed italic">"${escapeHtml(d.presidentFeedback)}"</p>
                </div>
              `:""}
              <div class="text-[10px] text-slate-500 pt-1 flex items-center justify-between">
                <span>T\u0259hvil tarixi: ${d.submittedAt?d.submittedAt.split("T")[0]:d.submissionDate||"Yeni"}</span>
                ${d.solutionUrl?`<a href="${escapeHtml(d.solutionUrl)}" target="_blank" rel="noopener noreferrer" class="text-teal-400 hover:underline flex items-center gap-1"><i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i> H\u0259ll\u0259 Bax</a>`:""}
              </div>
            </div>
          `:""}

          <div class="pt-3 border-t border-slate-800 flex items-center gap-2">
            <button onclick="MembersPortal.viewTaskDetail('${o.id}')" class="flex-1 py-2.5 px-3 rounded-xl bg-teal-600/20 hover:bg-teal-600/30 text-teal-300 border border-teal-500/40 text-xs font-bold flex items-center justify-center gap-1.5 transition">
              <i class="fa-solid fa-circle-info"></i> \u0130zah & Video Bax
            </button>
            <button onclick="MembersPortal.openSubmitModal('${o.id}')" class="py-2.5 px-4 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-lg shadow-teal-500/20">
              <i class="fa-solid fa-paper-plane"></i> T\u0259hvil Ver
            </button>
          </div>
        </div>
      `}).join("")},viewTaskDetail(e){const r=(getClubData().tasks||[]).find(s=>s.id===e);if(!r)return;const i=document.getElementById("memberTaskDetailModal"),t=document.getElementById("memberTaskDetailContent");!i||!t||(t.innerHTML=`
      <div class="space-y-6 text-sm">
        <div class="pb-4 border-b border-slate-800">
          <div class="flex items-center gap-2 mb-2 flex-wrap">
            <span class="text-xs font-bold uppercase tracking-wider text-teal-400 px-2.5 py-1 rounded bg-teal-950 border border-teal-800/60">
              ${escapeHtml(r.category)}
            </span>
            <span class="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-slate-100 text-slate-700 border border-slate-200">
              \xC7\u0259tinlik: ${escapeHtml(r.difficulty||"Orta")}
            </span>
            <span class="text-xs text-amber-300 ml-auto flex items-center gap-1">
              <i class="fa-regular fa-clock"></i> Son Tarix: <strong>${escapeHtml(r.deadline)}</strong>
            </span>
          </div>
          <h3 class="text-xl sm:text-2xl font-black text-white">${escapeHtml(r.title)}</h3>
          <p class="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">${escapeHtml(r.summary)}</p>
        </div>

        <!-- 1. ATTACHED DOCUMENT (IN-APP ZERO-DOWNLOAD VIEWER) -->
        ${r.document?`
          <div class="p-4 rounded-2xl bg-slate-950/90 border border-teal-500/40 space-y-3 shadow-lg">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-teal-950 border border-teal-800 flex items-center justify-center text-teal-400 text-lg">
                  <i class="fa-solid fa-file-lines"></i>
                </div>
                <div>
                  <div class="flex items-center gap-2">
                    <h5 class="text-xs sm:text-sm font-bold text-white">${escapeHtml(r.document.name||"Tap\u015F\u0131r\u0131q S\u0259n\u0259di")}</h5>
                    <span class="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-teal-950 border border-teal-800 text-teal-300 font-bold">${escapeHtml(r.document.type||"S\u0259n\u0259d")}</span>
                  </div>
                  <span class="text-[11px] text-slate-400">${r.document.size?r.document.size+" \u2022 ":""}Saytdaxili & PWA Y\xFCkl\u0259m\u0259siz Bax\u0131\u015F</span>
                </div>
              </div>
              <button onclick="inAppDocViewer.openTaskDoc('${r.id}')" class="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-teal-500/20 transition transform hover:scale-105">
                <i class="fa-solid fa-eye"></i> S\u0259n\u0259di A\xE7 (Y\xFCkl\u0259m\u0259d\u0259n)
              </button>
            </div>
            <p class="text-[11px] text-teal-400/90 flex items-center gap-1.5">
              <i class="fa-solid fa-circle-check text-emerald-400"></i> Bu s\u0259n\u0259di y\xFCkl\u0259m\u0259d\u0259n birba\u015Fa t\u0259tbiq (Web v\u0259 PWA) daxilind\u0259 oxuya v\u0259 ist\u0259nil\u0259n an "Geri Qay\u0131t" i\u015Far\u0259si il\u0259 qay\u0131da bil\u0259rsiniz.
            </p>
          </div>
        `:""}

        <!-- 2. ATTACHED IMAGE -->
        ${r.imageUrl?`
          <div class="space-y-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <i class="fa-solid fa-image text-cyan-400"></i> Vizual \u0130zah v\u0259 Sxem:
            </h4>
            <div class="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
              <img src="${r.imageUrl}" alt="${escapeHtml(r.title)}" class="w-full h-56 sm:h-72 object-cover" onerror="this.parentElement.style.display='none'" />
              ${r.imageCaption?`<div class="p-2.5 text-xs text-slate-400 bg-slate-900/90 text-center italic border-t border-slate-800">${escapeHtml(r.imageCaption)}</div>`:""}
            </div>
          </div>
        `:""}

        <!-- 3. ATTACHED VIDEO (MAX 5 MIN, 360P QUALITY) -->
        ${r.videoEmbed||r.videoUrl?`
          <div class="space-y-2">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <i class="fa-solid fa-play text-rose-400"></i> \u0130zahl\u0131 Video D\u0259rslik:
              </h4>
              <span class="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-800 text-emerald-300 font-bold flex items-center gap-1">
                <i class="fa-solid fa-gauge-high"></i> 360p Eko-Format \u2022 Maks. 5 D\u0259qiq\u0259
              </span>
            </div>
            <div class="rounded-2xl overflow-hidden border border-slate-800 bg-black aspect-video w-full max-h-80 mx-auto">
              ${r.videoEmbed?`
                <iframe src="${r.videoEmbed}${r.videoEmbed.includes("?")?"&":"?"}vq=medium" title="${escapeHtml(r.videoTitle||"Video d\u0259rslik")}" class="w-full h-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
              `:`
                <div class="p-8 text-center flex flex-col items-center justify-center h-full">
                  <i class="fa-brands fa-youtube text-4xl text-rose-500 mb-2"></i>
                  <p class="text-xs text-slate-300 mb-3">${escapeHtml(r.videoTitle||"Tap\u015F\u0131r\u0131\u011F\u0131n izah videosunu izl\u0259yin")}</p>
                  <a href="${r.videoUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center gap-2">
                    <i class="fa-solid fa-up-right-from-square"></i> Videoya YouTube-da Bax (360p)
                  </a>
                </div>
              `}
            </div>
            <div class="flex items-center justify-between text-[11px] text-slate-400">
              <span class="italic">${escapeHtml(r.videoTitle||"360p Video D\u0259rslik")}</span>
              <span class="text-amber-400 text-[10px]"><i class="fa-solid fa-server mr-1"></i> Server optimalla\u015Fd\u0131rmas\u0131: 360p eko-format</span>
            </div>
          </div>
        `:""}

        <div class="space-y-2">
          <h4 class="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
            <i class="fa-solid fa-list-ol text-teal-400"></i> Add\u0131m-add\u0131m T\u0259limat v\u0259 T\u0259l\u0259bl\u0259r:
          </h4>
          <div class="bg-slate-900/80 p-4 sm:p-5 rounded-2xl border border-slate-800 text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-line space-y-2">
            ${r.instructions||"T\u0259limat m\u0259tni tezlikl\u0259 yenil\u0259n\u0259c\u0259k."}
          </div>
        </div>

        ${r.starterCode?`
          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <i class="fa-solid fa-code text-emerald-400"></i> Ba\u015Flan\u011F\u0131c Skript / Kod \u015Eablonu:
              </h4>
              <button onclick="MembersPortal.copyCode('taskStarterCodeBlock')" class="text-xs text-teal-400 hover:text-teal-300 flex items-center gap-1 transition">
                <i class="fa-regular fa-copy"></i> Kopyala
              </button>
            </div>
            <pre class="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs font-mono text-slate-200 overflow-x-auto"><code id="taskStarterCodeBlock">${escapeHtml(r.starterCode)}</code></pre>
          </div>
        `:""}

        <div class="pt-4 border-t border-slate-800 flex items-center justify-between gap-3 flex-wrap">
          ${r.resourceLink?`
            <a href="${r.resourceLink}" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-teal-300 text-xs font-bold flex items-center gap-2 transition">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> ${r.resourceName||"Xarici Resursa Ke\xE7"}
            </a>
          `:"<div></div>"}

          <div class="flex items-center gap-2">
            <button onclick="document.getElementById('memberTaskDetailModal').classList.add('hidden')" class="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition">
              Ba\u011Fla
            </button>
            <button onclick="document.getElementById('memberTaskDetailModal').classList.add('hidden'); MembersPortal.openSubmitModal('${r.id}');" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 text-xs font-bold flex items-center gap-2 transition shadow-lg shadow-teal-500/20">
              <i class="fa-solid fa-paper-plane"></i> H\u0259llini T\u0259hvil Ver
            </button>
          </div>
        </div>
      </div>
    `,i.classList.remove("hidden"))},openSubmitModal(e){const r=(getClubData().tasks||[]).find(l=>l.id===e);if(!r)return;const i=document.getElementById("memberTaskSubmitModal"),t=document.getElementById("taskSubmitModalTitle");if(!i)return;document.getElementById("taskSubmitTaskId").value=r.id,t&&(t.innerText="H\u0259lli T\u0259hvil Ver: "+r.title);const s=typeof getActiveMember=="function"?getActiveMember():null;if(s){const l=document.getElementById("taskSubmitStudentName"),o=document.getElementById("taskSubmitStudentEmail"),n=document.getElementById("taskSubmitStudentFaculty");l&&(l.value=s.fullName||""),o&&(o.value=s.email||""),n&&(n.value=`${s.faculty||""} - ${s.major||""} (${s.course||""})`)}i.classList.remove("hidden")},submitTaskSolution(e){if(e&&e.preventDefault(),window.ClubSecurity){const y=window.ClubSecurity.checkRateLimit("task_submission",{maxAttempts:5,lockoutMs:2e4});if(!y.allowed){showToast(y.reason,"error");return}}const a=document.getElementById("taskSubmitTaskId").value,r=document.getElementById("taskSubmitStudentName").value.trim(),i=document.getElementById("taskSubmitStudentEmail").value.trim(),t=document.getElementById("taskSubmitStudentFaculty").value.trim(),s=document.getElementById("taskSubmitSolutionUrl").value.trim(),l=document.getElementById("taskSubmitNotes").value.trim(),o=document.getElementById("taskSubmitDocName")?.value.trim()||"",n=document.getElementById("taskSubmitVideoUrl")?.value.trim()||"";if(!r||!i||!s&&!l){showToast("Z\u0259hm\u0259t olmasa ad, e-po\xE7t v\u0259 \u0259n az\u0131 H\u0259ll Linki v\u0259 ya \u0130zah/Cavab xanas\u0131n\u0131 doldurun.","warning");return}const d=typeof getActiveMember=="function"?getActiveMember():null,m=window.ClubSecurity?window.ClubSecurity.sanitizeText(r):r,b=window.ClubSecurity?window.ClubSecurity.sanitizeText(i):i,p=window.ClubSecurity?window.ClubSecurity.sanitizeText(t):t,h=window.ClubSecurity?window.ClubSecurity.sanitizeText(s):s,M=window.ClubSecurity?window.ClubSecurity.sanitizeText(l):l,k=window.ClubSecurity?window.ClubSecurity.sanitizeText(o):o,u=window.ClubSecurity?window.ClubSecurity.sanitizeText(n):n,g=getClubData(),f=(g.tasks||[]).find(y=>y.id===a);if(!f)return;const E=new Date().toISOString();f.submissions=f.submissions||[];const v={id:"sub-"+Date.now(),memberId:d&&d.id||"",studentUsername:d&&d.username||"",studentName:m,studentEmail:b,studentFaculty:p||"Q\u0259rbi Kaspi Universiteti",submittedAt:E,submissionDate:new Date().toLocaleDateString("az-AZ",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}),solutionUrl:h,attachedDocName:k,attachedVideoUrl:u,notes:M,status:"G\xF6zl\u0259yir",grade:"",feedback:"",reviewedBy:"",reviewedAt:"",presidentFeedback:"",feedbackDate:""};if(f.submissions.unshift(v),saveClubData(g),window.ClubDatabase&&window.ClubDatabase.db)try{window.ClubDatabase.db.transaction(["submissions"],"readwrite").objectStore("submissions").put({...v,memberId:d&&d.id||"anonymous",taskId:a})}catch{}window.CMSS&&window.CMSS.sync&&window.CMSS.sync.hasServerApi&&window.CMSS.sync.hasServerApi()&&fetch("/api/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"TASK_SUBMISSION_ADDED",taskId:a,submission:v,studentName:m,solutionUrl:h})}).catch(()=>{}),this.renderTasks(),window.TeacherPortal&&(typeof window.TeacherPortal.renderMetrics=="function"&&window.TeacherPortal.renderMetrics(),typeof window.TeacherPortal.renderAssignedTasks=="function"&&window.TeacherPortal.renderAssignedTasks(),typeof window.TeacherPortal.renderSubmissions=="function"&&window.TeacherPortal.renderSubmissions(window.TeacherPortal.currentFilter||"all")),window.PresidentPortal&&window.PresidentPortal.renderTasksList&&(window.PresidentPortal.renderTasksList(),window.PresidentPortal.renderMetrics()),document.getElementById("taskSubmitForm").reset(),document.getElementById("memberTaskSubmitModal").classList.add("hidden"),showToast("Tap\u015F\u0131r\u0131\u011F\u0131n\u0131z u\u011Furla t\u0259hvil verildi! M\xFC\u0259llim / Mentor v\u0259 S\u0259dr yoxlad\u0131qdan sonra qiym\u0259t v\u0259 r\u0259y panelinizd\u0259 g\xF6r\xFCn\u0259c\u0259k.","success"),window.SyncEngine&&window.SyncEngine.broadcast("TASK_SUBMISSION_ADDED",{taskId:a,submission:v,studentName:m}),typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({action:"TASK_SUBMISSION_ADDED",taskId:a,taskTitle:f.title||"",submission:v,studentName:m,actorRole:"member",actorName:m,actorUsername:d&&d.username||""})},copyCode(e){const a=document.getElementById(e);a&&navigator.clipboard.writeText(a.innerText).then(()=>{showToast("Kod m\xFCbadil\u0259 buferin\u0259 kopyaland\u0131!","success")})}};window.MembersPortal=MembersPortal;
