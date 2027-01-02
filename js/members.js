function escapeHtml(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}const MembersPortal={renderMemberDashboard(){const e=typeof getActiveMember=="function"?getActiveMember():null,a=document.getElementById("memberLoginGateway"),r=document.getElementById("memberActiveDashboard");if(!e)a&&a.classList.remove("hidden"),r&&r.classList.add("hidden"),typeof updateAuthUI=="function"&&updateAuthUI();else{a&&a.classList.add("hidden"),r&&r.classList.remove("hidden");const o=document.getElementById("activeMemberName"),t=document.getElementById("activeMemberUsername"),l=document.getElementById("activeMemberMeta"),s=document.getElementById("activeMemberStatus"),n=document.getElementById("activeMemberAvatar"),d=document.getElementById("btnRemoveMemberAvatar");o&&(o.innerText=e.fullName||"Klub \xDCzv\xFC"),t&&(t.innerText="@"+(e.username||"uzv")),l&&(l.innerText=`${e.faculty||""} | ${e.major||""} (${e.course||""})`),s&&(s.innerText=e.status||"Aktiv \xDCzv"),n&&(e.photo?(n.src=e.photo,d&&d.classList.remove("hidden")):(n.src="assets/images/cmss_logo.png",d&&d.classList.add("hidden"))),this.renderMemberCustomTasks(),this.renderMemberNotes(),this.renderMemberDossier(),window.TrackDiagnosticEngine&&typeof window.TrackDiagnosticEngine.renderPanel=="function"?window.TrackDiagnosticEngine.renderPanel():window.CMSS&&window.CMSS.loader&&window.CMSS.loader.load("track-diagnostic").then(()=>{window.TrackDiagnosticEngine&&typeof window.TrackDiagnosticEngine.renderPanel=="function"&&window.TrackDiagnosticEngine.renderPanel()}).catch(()=>{}),window.BioMeetEngine&&typeof window.BioMeetEngine.renderPortalMeetings=="function"&&window.BioMeetEngine.renderPortalMeetings("member"),window.BioMeetEngine&&typeof window.BioMeetEngine.renderMeetingRequestsForPortal=="function"&&window.BioMeetEngine.renderMeetingRequestsForPortal("memberPortalMeetingRequestsContainer","member")}this.renderMembersDirectory(),this.renderTeachersDirectory(),this.renderTasks(),this.renderDiscussions(),this.renderProgressTracker()},handleAvatarUpload(e){const a=e.target.files&&e.target.files[0];if(!a)return;if(!a.type.startsWith("image/")){showToast("Z\u0259hm\u0259t olmasa \u015F\u0259kil fayl\u0131 se\xE7in (PNG, JPG, WEBP).","warning");return}const r=new FileReader;r.onload=o=>{const t=o.target.result,l=new Image;l.onload=()=>{const s=document.createElement("canvas"),n=256;let d=l.width,i=l.height;d>i?d>n&&(i=Math.round(i*n/d),d=n):i>n&&(d=Math.round(d*n/i),i=n),s.width=d,s.height=i,s.getContext("2d").drawImage(l,0,0,d,i);const b=s.toDataURL("image/jpeg",.82),u=typeof getActiveMember=="function"?getActiveMember():null;if(!u){showToast("Z\u0259hm\u0259t olmasa \u0259vv\u0259lc\u0259 \xFCzv hesab\u0131n\u0131za daxil olun.","warning");return}const y=getClubData();y.members=y.members||[];const v=y.members.find(f=>f.id===u.id||f.username===u.username);v&&(v.photo=b),u.photo=b,y.applications=y.applications||[];const T=y.applications.find(f=>u.id&&f.memberId===u.id||u.username&&f.username&&f.username.toLowerCase()===u.username.toLowerCase());T&&(T.photo=b);const p="evt-photo-"+Date.now()+"-"+Math.random().toString(36).slice(2,6);typeof window.recordProfileChangeLog=="function"&&window.recordProfileChangeLog(y,{eventId:p,timestamp:Date.now(),actorRole:"member",actorName:u.fullName,actorUsername:u.username,actionLabel:"Profil \u015F\u0259klini yenil\u0259di",changedFields:["Profil \u015F\u0259kli"]}),saveClubData(y),localStorage.setItem("wcu_active_member",JSON.stringify(u)),window.ClubDatabase&&(window.ClubDatabase.provisionMember(u),T&&typeof window.ClubDatabase.saveApplication=="function"&&window.ClubDatabase.saveApplication(T)),MembersPortal.renderMemberDashboard(),typeof updateAuthUI=="function"&&updateAuthUI(),showToast("Profil \u015F\u0259kliniz u\u011Furla yenil\u0259ndi v\u0259 Admin panelin\u0259 canl\u0131 sinxronla\u015Fd\u0131r\u0131ld\u0131!","success");let h=b;try{const f=document.createElement("canvas"),S=112;let k=l.width,w=l.height;k>w?k>S&&(w=Math.round(w*S/k),k=S):w>S&&(k=Math.round(k*S/w),w=S),f.width=k,f.height=w,f.getContext("2d").drawImage(l,0,0,k,w),h=f.toDataURL("image/jpeg",.65)}catch{}typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({eventId:p,action:"MEMBER_PHOTO_UPDATED",memberId:u.id,username:u.username,photo:h,actorRole:"member",actorName:u.fullName,actorUsername:u.username,actionLabel:"Profil \u015F\u0259klini yenil\u0259di",changedFields:["Profil \u015F\u0259kli"]}),window.CMSS&&window.CMSS.sync&&typeof window.CMSS.sync.postBackendSync=="function"&&window.CMSS.sync.postBackendSync({action:"MEMBER_PHOTO_UPDATED",memberId:u.id,username:u.username,photo:b,timestamp:Date.now()}).catch(f=>console.warn("[PhotoSync] Cloud error:",f))},l.src=t},r.readAsDataURL(a),e.target.value=""},removeAvatar(){const e=typeof getActiveMember=="function"?getActiveMember():null;if(!e||!confirm("Profil \u015F\u0259klinizi silm\u0259k ist\u0259diyiniz\u0259 \u0259minsiniz?"))return;const a=getClubData();a.members=a.members||[];const r=a.members.find(l=>l.id===e.id||l.username===e.username);r&&delete r.photo,delete e.photo,a.applications=a.applications||[];const o=a.applications.find(l=>e.id&&l.memberId===e.id||e.username&&l.username&&l.username.toLowerCase()===e.username.toLowerCase());o&&delete o.photo;const t="evt-photodel-"+Date.now()+"-"+Math.random().toString(36).slice(2,6);typeof window.recordProfileChangeLog=="function"&&window.recordProfileChangeLog(a,{eventId:t,timestamp:Date.now(),actorRole:"member",actorName:e.fullName,actorUsername:e.username,actionLabel:"Profil \u015F\u0259klini sildi",changedFields:["Profil \u015F\u0259kli"]}),saveClubData(a),localStorage.setItem("wcu_active_member",JSON.stringify(e)),window.ClubDatabase&&(window.ClubDatabase.provisionMember(e),o&&typeof window.ClubDatabase.saveApplication=="function"&&window.ClubDatabase.saveApplication(o)),this.renderMemberDashboard(),typeof updateAuthUI=="function"&&updateAuthUI(),showToast("Profil \u015F\u0259kli silindi.","info"),typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({eventId:t,action:"MEMBER_PHOTO_UPDATED",memberId:e.id,username:e.username,photo:"",actorRole:"member",actorName:e.fullName,actorUsername:e.username,actionLabel:"Profil \u015F\u0259klini sildi",changedFields:["Profil \u015F\u0259kli"]}),window.CMSS&&window.CMSS.sync&&typeof window.CMSS.sync.postBackendSync=="function"&&window.CMSS.sync.postBackendSync({action:"MEMBER_PHOTO_UPDATED",memberId:e.id,username:e.username,photo:"",timestamp:Date.now()}).catch(l=>console.warn("[PhotoSync] Cloud error:",l))},_peerSearchQuery:"",_peerFilterMode:"all",projectSafePeerProfile(e){return!e||typeof e!="object"?null:{id:e.id||"",fullName:e.fullName||"CMSS \xDCzv\xFC",patronymic:e.patronymic||"",photo:e.photo||"",status:e.status||"Aktiv",faculty:e.faculty||"CarboxMol Scientific Society (CMSS)",major:e.major||"",course:e.course||"",studyLang:e.studyLang||"",gpa:e.gpa||"",track:e.track||"",programmingSkill:e.programmingSkill||"",tools:Array.isArray(e.tools)?[...e.tools]:[],bioTools:Array.isArray(e.bioTools)?[...e.bioTools]:[],bioKnowledge:e.bioKnowledge||"",osType:e.osType||"",researchTracks:Array.isArray(e.researchTracks)?[...e.researchTracks]:[],roleInterest:e.roleInterest||"",weeklyTime:e.weeklyTime||"",motivation:e.motivation||"",yearGoal:e.yearGoal||"",profileUrl:e.profileUrl||"",email:e.email||"",registeredAt:e.registeredAt||"",lastProfileEditedAt:e.lastProfileEditedAt||""}},filterMembersDirectory(e,a){typeof e=="string"&&(this._peerSearchQuery=e),typeof a=="string"&&(this._peerFilterMode=a),this.renderMembersDirectory()},renderMembersDirectory(){const e=document.getElementById("membersDirectoryGrid"),a=document.getElementById("membersDirectoryCount");if(!e)return;const r=window.CMSS&&window.CMSS.store&&typeof window.CMSS.store.getCanonicalCollections=="function"?window.CMSS.store.getCanonicalCollections():null,o=r?r.activeMembers:(getClubData().members||[]).filter(i=>{if(!i||!i.fullName||i.status!=="Aktiv"&&i.status!=="T\u0259sdiql\u0259ndi")return!1;const m=i.fullName.toLowerCase(),b=(i.email||"").toLowerCase(),u=(i.username||"").toLowerCase();return!m.includes("test")&&!b.includes("test")&&!u.includes("test")}),t=typeof getActiveMember=="function"?getActiveMember():null,l=o.map(i=>this.projectSafePeerProfile(i)).filter(Boolean);a&&(a.innerText=`${l.length} \xDCzv`);const s=String(this._peerSearchQuery||"").toLowerCase().trim(),n=this._peerFilterMode||"all",d=l.filter(i=>n==="trek_a"&&i.track!=="trek_a"||n==="trek_b"&&i.track!=="trek_b"||n==="graduate"&&!/m[əe]zun/i.test(i.course||"")?!1:s?[i.fullName,i.patronymic,i.faculty,i.major,i.course,i.studyLang,i.programmingSkill,i.bioKnowledge,i.roleInterest,i.motivation,i.yearGoal,(i.tools||[]).join(" "),(i.bioTools||[]).join(" "),(i.researchTracks||[]).join(" ")].join(" ").toLowerCase().includes(s):!0);if(l.length===0){e.innerHTML=`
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
      `;return}if(d.length===0){e.innerHTML=`
        <div class="col-span-full py-8 text-center bg-slate-950/60 rounded-3xl border border-dashed border-slate-800 text-slate-400 text-xs">
          Axtar\u0131\u015F v\u0259 ya filtr\u0259 uy\u011Fun CMSS \xFCzv\xFC tap\u0131lmad\u0131.
        </div>
      `;return}e.innerHTML=d.map(i=>{const m=!!(t&&t.id&&i.id&&t.id===i.id),b=(i.fullName||"\xDC").split(" ").map(v=>v[0]).slice(0,2).join("").toUpperCase(),u=Array.isArray(i.researchTracks)?i.researchTracks:[],y=[...i.tools||[],...i.bioTools||[]].filter(v=>v&&!/heç biri/i.test(v));return`
        <div class="bg-slate-950/80 p-5 rounded-3xl border ${m?"border-teal-400 ring-2 ring-teal-500/20 shadow-teal-950/40":"border-slate-800 hover:border-teal-500/40"} transition flex flex-col justify-between space-y-3.5 shadow-xl relative overflow-hidden group">
          ${m?`
            <div class="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-teal-500/20 text-teal-300 border border-teal-500/40">
              Siz (Cari Hesab)
            </div>
          `:`
            <div class="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold ${i.status==="Aktiv"?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/30":"bg-amber-500/20 text-amber-300 border border-amber-500/30"}">
              ${escapeHtml(i.status||"Aktiv")}
            </div>
          `}

          <!-- \xDCzv\xFCn \u015E\u0259kli v\u0259 Ad\u0131 (Login/Parol he\xE7 vaxt g\xF6st\u0259rilmir) -->
          <div class="flex items-center gap-3.5 pt-1">
            <div class="w-14 h-14 rounded-2xl bg-gradient-to-tr from-teal-500 to-cyan-500 p-0.5 shadow-lg shrink-0 overflow-hidden relative">
              ${i.photo?`
                <img src="${escapeHtml(i.photo)}" alt="${escapeHtml(i.fullName)}" loading="lazy" class="w-full h-full object-cover rounded-[14px]" />
              `:`
                <div class="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center font-bold text-teal-300 text-sm">
                  ${escapeHtml(b)}
                </div>
              `}
            </div>

            <div class="min-w-0 pr-12">
              <h5 class="text-sm font-extrabold text-white truncate leading-snug" title="${escapeHtml(i.fullName)}">
                ${escapeHtml(i.fullName)}
              </h5>
              <div class="flex items-center gap-1.5 flex-wrap mt-0.5">
                ${i.track==="trek_a"?'<span class="px-1.5 py-0.5 rounded-full text-[9px] font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/35">Trek A</span>':i.track==="trek_b"?'<span class="px-1.5 py-0.5 rounded-full text-[9px] font-extrabold bg-cyan-500/20 text-cyan-300 border border-cyan-500/35">Trek B</span>':'<span class="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-slate-800 text-slate-300 border border-slate-700">CMSS \xDCzv\xFC</span>'}
                ${i.roleInterest?`<span class="text-[9px] text-slate-400 truncate max-w-[130px]">${escapeHtml(String(i.roleInterest).split("/")[0].trim())}</span>`:""}
              </div>
              <p class="text-[10px] text-teal-300 font-medium truncate mt-0.5">
                <i class="fa-solid ${/m[əe]zun/i.test(i.course||"")?"fa-user-graduate text-amber-400":"fa-graduation-cap text-teal-400"} text-[10px] mr-1"></i>${escapeHtml(i.major||"Biologiya")} ${i.course?`(${escapeHtml(i.course)})`:""}
              </p>
            </div>
          </div>

          <!-- Universitet v\u0259 Akademik M\u0259lumat -->
          <div class="pt-2 border-t border-slate-900 text-[11px] text-slate-300 space-y-1">
            <div class="flex items-center gap-1.5 text-slate-300 truncate font-medium">
              <i class="fa-solid fa-university text-teal-400 text-xs shrink-0"></i>
              <span class="truncate" title="${escapeHtml(i.faculty||"CarboxMol Scientific Society (CMSS)")}">${escapeHtml(i.faculty||"CarboxMol Scientific Society (CMSS)")}</span>
            </div>
            ${y.length>0?`
              <div class="flex flex-wrap gap-1 pt-1">
                ${y.slice(0,3).map(v=>`<span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[9px] text-cyan-300 font-semibold">${escapeHtml(v)}</span>`).join("")}
              </div>
            `:""}
          </div>

          <!-- \u015E\u0259xsi M\u0259qs\u0259d v\u0259 H\u0259d\u0259f -->
          <div class="p-3 rounded-2xl bg-slate-900/90 border border-slate-800/80 text-[11px] space-y-1">
            <div class="text-[10px] font-bold text-teal-400 uppercase tracking-wider flex items-center gap-1.5">
              <i class="fa-solid fa-bullseye text-teal-400"></i> Elmi M\u0259qs\u0259d v\u0259 \u0130stiqam\u0259t:
            </div>
            <p class="text-slate-300 italic line-clamp-2 leading-relaxed">
              "${escapeHtml(i.yearGoal||i.motivation||(u.length?u.join(", "):"Hesablama biologiyas\u0131, bioinformatika v\u0259 elmi al\u0259tl\u0259r \xFCzr\u0259 t\u0259dqiqat."))}"
            </p>
          </div>

          <button type="button" onclick="MembersPortal.openPeerProfileModal('${escapeHtml(i.id)}')"
            class="w-full py-2 rounded-xl bg-teal-500/15 hover:bg-teal-500 text-teal-300 hover:text-slate-950 border border-teal-500/35 text-[11px] font-extrabold transition flex items-center justify-center gap-1.5">
            <i class="fa-solid fa-id-card"></i> Tam Profil\u0259 Bax
          </button>
        </div>
      `}).join("")},openPeerProfileModal(e){const a=document.getElementById("memberPeerProfileModal"),r=document.getElementById("memberPeerProfileBody");if(!a||!r)return;const o=window.CMSS&&window.CMSS.store&&typeof window.CMSS.store.getCanonicalCollections=="function"?window.CMSS.store.getCanonicalCollections():null,l=(o?o.activeMembers:getClubData().members||[]).find(u=>u&&u.id===e),s=this.projectSafePeerProfile(l);if(!s){typeof showToast=="function"&&showToast("\xDCzv profili tap\u0131lmad\u0131.","warning");return}const n=(s.fullName||"\xDC").split(" ").map(u=>u[0]).slice(0,2).join("").toUpperCase(),d=s.profileUrl&&/^https?:\/\//i.test(s.profileUrl)?s.profileUrl:s.profileUrl?"https://"+s.profileUrl.replace(/^\/+/,""):"",i=s.track==="trek_a"?"Trek A (T\u0259bi\u0259t Elml\u0259ri)":s.track==="trek_b"?"Trek B (\u0130T v\u0259 Hesablama Elml\u0259ri)":"\xDCmumi CMSS Proqram\u0131",m=s.lastProfileEditedAt?new Date(s.lastProfileEditedAt).toLocaleString("az-AZ"):"Qeydiyyat m\u0259lumat\u0131",b=(u,y)=>Array.isArray(u)&&u.length>0?u.map(v=>`<span class="px-2 py-0.5 rounded-lg border text-[11px] font-semibold ${y}">${escapeHtml(v)}</span>`).join(""):'<span class="text-slate-400 text-xs">Qeyd edilm\u0259yib</span>';r.innerHTML=`
      <div class="flex flex-col sm:flex-row sm:items-center gap-4 pb-5 border-b border-slate-800">
        <div class="w-20 h-20 rounded-2xl bg-gradient-to-tr from-teal-500 to-cyan-500 p-0.5 shrink-0 overflow-hidden shadow-lg">
          ${s.photo?`<img src="${escapeHtml(s.photo)}" alt="${escapeHtml(s.fullName)}" class="w-full h-full object-cover rounded-[14px]" />`:`<div class="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-teal-300 font-black text-xl">${escapeHtml(n)}</div>`}
        </div>
        <div class="space-y-1 min-w-0">
          <div class="flex items-center gap-2 flex-wrap">
            <h4 class="text-lg sm:text-xl font-black text-white">${escapeHtml(s.fullName)}${s.patronymic&&!s.fullName.includes(s.patronymic)?" ("+escapeHtml(s.patronymic)+")":""}</h4>
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/35">${escapeHtml(s.status)}</span>
          </div>
          <p class="text-xs text-teal-300 font-semibold">${escapeHtml(s.faculty)}</p>
          <p class="text-xs text-slate-300">${escapeHtml(s.major||"\u0130xtisas qeyd edilm\u0259yib")}${s.course?" | "+escapeHtml(s.course):""}</p>
          <div class="text-[10px] text-slate-400 font-mono">Son yenil\u0259nm\u0259: ${escapeHtml(m)}</div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-4">
        <div class="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
          <span class="text-[10px] font-bold uppercase text-teal-400">Akademik B\xF6lm\u0259 &amp; \xDC\xD6MG</span>
          <div class="text-white font-semibold">${escapeHtml(s.studyLang||"Az\u0259rbaycan b\xF6lm\u0259si")}${s.gpa?" | GPA: "+escapeHtml(s.gpa):""}</div>
        </div>
        <div class="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
          <span class="text-[10px] font-bold uppercase text-cyan-400">T\u0259dris Treki &amp; Klub Rolu</span>
          <div class="text-white font-semibold">${escapeHtml(i)}</div>
          ${s.roleInterest?`<div class="text-[11px] text-slate-300">${escapeHtml(s.roleInterest)}</div>`:""}
        </div>
        <div class="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
          <span class="text-[10px] font-bold uppercase text-teal-400">Proqramla\u015Fd\u0131rma &amp; \u018Fm\u0259liyyat Sistemi</span>
          <div class="text-white font-semibold">${escapeHtml(s.programmingSkill||"Qeyd edilm\u0259yib")}</div>
          <div class="text-[11px] text-slate-300">OS: ${escapeHtml(s.osType||"Qeyd edilm\u0259yib")}${s.weeklyTime?" | "+escapeHtml(s.weeklyTime):""}</div>
        </div>
        <div class="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
          <span class="text-[10px] font-bold uppercase text-cyan-400">Bioloji Baza &amp; Akademik \u018Flaq\u0259</span>
          <div class="text-white font-semibold">${escapeHtml(s.bioKnowledge||"Qeyd edilm\u0259yib")}</div>
          <div class="flex flex-wrap gap-2 pt-1">
            ${s.email?`<a href="mailto:${encodeURIComponent(s.email)}" class="text-teal-300 hover:underline font-mono text-[11px]"><i class="fa-solid fa-envelope mr-1"></i>${escapeHtml(s.email)}</a>`:""}
            ${d?`<a href="${escapeHtml(d)}" target="_blank" rel="noopener noreferrer" class="text-cyan-300 hover:underline font-mono text-[11px]"><i class="fa-solid fa-link mr-1"></i>GitHub / LinkedIn</a>`:""}
          </div>
        </div>
      </div>

      <div class="space-y-3 pt-4 text-xs">
        <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
          <span class="text-[10px] font-bold uppercase text-teal-400 block">\u0130stifad\u0259 Etdiyi Dill\u0259r, Al\u0259tl\u0259r v\u0259 Bioloji Bazalar</span>
          <div class="flex flex-wrap gap-1.5">${b([...s.tools||[],...s.bioTools||[]],"bg-cyan-500/15 text-cyan-200 border-cyan-500/30")}</div>
        </div>

        <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
          <span class="text-[10px] font-bold uppercase text-emerald-400 block">Maraqland\u0131\u011F\u0131 Elmi T\u0259dqiqat \u0130stiqam\u0259tl\u0259ri</span>
          <div class="flex flex-wrap gap-1.5">${b(s.researchTracks,"bg-emerald-500/15 text-emerald-200 border-emerald-500/30")}</div>
        </div>

        ${s.motivation?`
          <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
            <span class="text-[10px] font-bold uppercase text-teal-400 block">Elmi Motivasiya</span>
            <p class="text-slate-200 leading-relaxed">${escapeHtml(s.motivation)}</p>
          </div>
        `:""}

        ${s.yearGoal?`
          <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
            <span class="text-[10px] font-bold uppercase text-amber-400 block">1 \u0130llik \u015E\u0259xsi Elmi H\u0259d\u0259f</span>
            <p class="text-slate-200 leading-relaxed">${escapeHtml(s.yearGoal)}</p>
          </div>
        `:""}
      </div>

      <div class="mt-4 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-[10px] text-slate-400 flex items-center gap-2">
        <i class="fa-solid fa-shield-halved text-teal-400"></i>
        <span>M\u0259xfilik qaydalar\u0131na (Protokol 09) uy\u011Fun olaraq \xFCzvl\u0259rin giri\u015F ad\u0131 (login) v\u0259 \u015Fifr\u0259si tam gizli saxlan\u0131l\u0131r.</span>
      </div>
    `,a.classList.remove("hidden")},closePeerProfileModal(){const e=document.getElementById("memberPeerProfileModal");e&&e.classList.add("hidden")},renderTeachersDirectory(){const e=document.getElementById("memberTeachersDirectoryGrid"),a=document.getElementById("memberTeachersAccordionCount");if(!e)return;const o=(getClubData().teachers||[]).filter(t=>t&&(t.status==="Aktiv"||t.status==="T\u0259sdiql\u0259ndi"));if(a&&(a.innerText=`${o.length} M\xFC\u0259llim`),o.length===0){e.innerHTML=`
        <div class="col-span-full py-8 text-center bg-slate-950/60 rounded-2xl border border-dashed border-slate-800 text-slate-400 text-xs">
          <i class="fa-solid fa-chalkboard-user text-2xl text-indigo-400/60 mb-2 block"></i>
          Hal-haz\u0131rda aktiv m\xFC\u0259llim / mentor qeydiyyat\u0131 yoxdur.
        </div>
      `;return}e.innerHTML=o.map(t=>{const l=Array.isArray(t.specialties)?t.specialties:t.specialties?[t.specialties]:["Bioinformatika"],s=t.photo||`https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(t.username||t.fullName||"mentor")}`;return`
        <div class="bg-slate-950/80 p-5 rounded-2xl border border-indigo-500/30 hover:border-indigo-400/60 transition flex flex-col justify-between space-y-3.5 shadow-lg">
          <div class="space-y-3">
            <div class="flex items-start gap-3.5">
              <div class="w-13 h-13 w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 p-0.5 shrink-0 shadow-md overflow-hidden">
                <img src="${escapeHtml(s)}" alt="${escapeHtml(t.fullName)}" class="w-full h-full object-cover rounded-[13px] bg-slate-900" />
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
            ${l.slice(0,4).map(n=>`
              <span class="px-2 py-0.5 rounded-lg bg-teal-950/70 text-teal-300 border border-teal-700/40 text-[10px] font-semibold">
                ${escapeHtml(n)}
              </span>
            `).join("")}
          </div>
        </div>
      `}).join("")},renderMemberCustomTasks(){const e=document.getElementById("memberCustomTasksList");if(!e)return;const a=typeof getActiveMember=="function"?getActiveMember():null;if(!a){e.innerHTML='<div class="text-slate-400 text-xs py-4">Giri\u015F edilm\u0259yib.</div>';return}const t=(getClubData().memberCustomTasks||[]).filter(s=>s.memberId===a.id||s.username===a.username),l=document.getElementById("memberCustomTasksCount");if(l&&(l.innerText=`${t.length} Tap\u015F\u0131r\u0131q`),t.length===0){e.innerHTML=`
        <div class="col-span-full py-8 text-center bg-slate-950/60 rounded-2xl border border-dashed border-slate-800 text-slate-400">
          <i class="fa-solid fa-list-check text-2xl text-slate-600 mb-2 block"></i>
          <p class="text-xs">H\u0259l\u0259lik he\xE7 bir f\u0259rdi tap\u015F\u0131r\u0131q \u0259lav\u0259 etm\u0259misiniz.</p>
          <button onclick="MembersPortal.openCreateCustomTaskModal()" class="mt-2 text-teal-400 hover:text-teal-300 text-xs font-semibold underline">
            + \u0130lk F\u0259rdi Tap\u015F\u0131r\u0131\u011F\u0131n\u0131z\u0131 \u018Flav\u0259 Edin
          </button>
        </div>
      `;return}e.innerHTML=t.map(s=>{const n=s.status==="Tamamland\u0131";return`
        <div class="bg-slate-950/80 p-4 rounded-2xl border ${n?"border-emerald-500/30":"border-slate-800"} space-y-3 shadow-lg hover:border-teal-500/40 transition">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${n?"bg-emerald-950 text-emerald-300 border border-emerald-800":"bg-teal-950 text-teal-300 border border-teal-800"}">
                ${escapeHtml(s.category||"F\u0259rdi T\u0259dqiqat")}
              </span>
              <h5 class="text-sm font-bold text-white mt-1.5 leading-snug">${escapeHtml(s.title)}</h5>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${n?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/30":"bg-amber-500/20 text-amber-300 border border-amber-500/30"}">
              ${n?"Tamamland\u0131":"\u0130crada"}
            </span>
          </div>

          ${s.description?`
            <p class="text-xs text-slate-300 leading-relaxed bg-slate-900/50 p-2.5 rounded-xl border border-slate-800/80">
              ${escapeHtml(s.description)}
            </p>
          `:""}

          <div class="flex items-center gap-2 flex-wrap text-[11px] pt-1">
            ${s.docUrl?`
              <span class="px-2 py-0.5 rounded bg-slate-900 text-teal-300 border border-slate-800 flex items-center gap-1">
                <i class="fa-solid fa-file-code"></i> ${escapeHtml(s.docUrl)}
              </span>
            `:""}
            ${s.videoUrl?`
              <a href="${s.videoUrl}" target="_blank" rel="noopener noreferrer" class="px-2 py-0.5 rounded bg-rose-950/60 text-rose-300 border border-rose-800/60 flex items-center gap-1 hover:underline">
                <i class="fa-solid fa-play"></i> 360p Video
              </a>
            `:""}
            <span class="text-[10px] text-slate-500 ml-auto">
              <i class="fa-regular fa-clock mr-1"></i>${s.createdAt||""}
            </span>
          </div>

          <div class="pt-2 border-t border-slate-800/80 flex items-center justify-between">
            <button onclick="MembersPortal.toggleCustomTaskStatus('${s.id}')" class="px-2.5 py-1 rounded-lg ${n?"bg-slate-800 text-slate-300 hover:bg-slate-700":"bg-emerald-600 hover:bg-emerald-500 text-white"} text-[11px] font-semibold transition">
              ${n?'<i class="fa-solid fa-rotate-left mr-1"></i> \u0130craya Qaytar':'<i class="fa-solid fa-check mr-1"></i> Tamamla'}
            </button>
            <button onclick="MembersPortal.deleteCustomTask('${s.id}')" class="p-1 text-slate-500 hover:text-rose-400 transition" title="Sil">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </div>
        </div>
      `}).join("")},openCreateCustomTaskModal(){const e=document.getElementById("memberCustomTaskModal");if(!e)return;const a=document.getElementById("memberCustomTaskForm");a&&a.reset(),e.classList.remove("hidden")},handleSaveCustomTask(e){e&&e.preventDefault();const a=typeof getActiveMember=="function"?getActiveMember():null;if(!a){showToast("Z\u0259hm\u0259t olmasa \u0259vv\u0259lc\u0259 \xFCzv hesab\u0131n\u0131za daxil olun.","warning");return}const r=(document.getElementById("customTaskTitle")?.value||"").trim(),o=document.getElementById("customTaskCategory")?.value||"F\u0259rdi T\u0259dqiqat \u0130\u015Fi",t=document.getElementById("customTaskStatus")?.value||"\u0130crada",l=(document.getElementById("customTaskDescription")?.value||"").trim(),s=(document.getElementById("customTaskDoc")?.value||"").trim(),n=(document.getElementById("customTaskVideo")?.value||"").trim();if(!r){showToast("Tap\u015F\u0131r\u0131q ba\u015Fl\u0131\u011F\u0131n\u0131 daxil edin.","warning");return}const d=getClubData();d.memberCustomTasks=d.memberCustomTasks||[];const i={id:"ctask-"+Date.now(),memberId:a.id,memberName:a.fullName,username:a.username,faculty:a.faculty,title:r,category:o,status:t,description:l,docUrl:s,videoUrl:n,createdAt:new Date().toLocaleDateString("az-AZ",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})},m="evt-ctask-"+Date.now()+"-"+Math.random().toString(36).slice(2,6);typeof window.recordProfileChangeLog=="function"&&window.recordProfileChangeLog(d,{eventId:m,timestamp:Date.now(),actorRole:"member",actorName:a.fullName,actorUsername:a.username,actionLabel:`Yeni f\u0259rdi tap\u015F\u0131r\u0131q \u0259lav\u0259 etdi: "${r}"`,changedFields:["F\u0259rdi Tap\u015F\u0131r\u0131q"]}),d.memberCustomTasks.unshift(i),saveClubData(d),document.getElementById("memberCustomTaskModal")?.classList.add("hidden"),this.renderMemberCustomTasks(),showToast("F\u0259rdi tap\u015F\u0131r\u0131\u011F\u0131n\u0131z u\u011Furla \u0259lav\u0259 edildi v\u0259 Admin panelin\u0259 canl\u0131 sinxronla\u015Fd\u0131r\u0131ld\u0131!","success"),typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({eventId:m,action:"CUSTOM_TASK_ADDED",memberId:a.id,username:a.username,task:i,actorRole:"member",actorName:a.fullName,actorUsername:a.username,changedFields:["F\u0259rdi Tap\u015F\u0131r\u0131q"]})},toggleCustomTaskStatus(e){const a=getClubData();a.memberCustomTasks=a.memberCustomTasks||[];const r=a.memberCustomTasks.find(o=>o.id===e);r&&(r.status=r.status==="Tamamland\u0131"?"\u0130crada":"Tamamland\u0131",saveClubData(a),this.renderMemberCustomTasks(),showToast(`Status yenil\u0259ndi: ${r.status}`,"info"),window.SyncEngine&&window.SyncEngine.broadcast("CUSTOM_TASK_STATUS",{taskId:e,status:r.status}))},deleteCustomTask(e){if(!confirm("Bu tap\u015F\u0131r\u0131\u011F\u0131 silm\u0259k ist\u0259diyiniz\u0259 \u0259minsiniz?"))return;const a=getClubData();a.memberCustomTasks=(a.memberCustomTasks||[]).filter(r=>r.id!==e),saveClubData(a),this.renderMemberCustomTasks(),showToast("Tap\u015F\u0131r\u0131q silindi.","info"),window.SyncEngine&&window.SyncEngine.broadcast("CUSTOM_TASK_DELETED",{taskId:e})},renderMemberNotes(){const e=document.getElementById("memberNotesList");if(!e)return;const a=typeof getActiveMember=="function"?getActiveMember():null;if(!a){e.innerHTML='<div class="text-slate-400 text-xs py-4">Giri\u015F edilm\u0259yib.</div>';return}const t=(getClubData().memberNotes||[]).filter(l=>l.memberId===a.id||l.username===a.username);if(t.length===0){e.innerHTML=`
        <div class="py-8 text-center bg-slate-950/60 rounded-2xl border border-dashed border-slate-800 text-slate-400">
          <i class="fa-solid fa-book-journal-whills text-2xl text-slate-600 mb-2 block"></i>
          <p class="text-xs">H\u0259l\u0259lik laboratoriya qeydiniz yoxdur.</p>
          <button onclick="MembersPortal.openCreateNoteModal()" class="mt-2 text-cyan-400 hover:text-cyan-300 text-xs font-semibold underline">
            + \u0130lk Laboratoriya Qeydinizi Yaz\u0131n
          </button>
        </div>
      `;return}e.innerHTML=t.map(l=>`
      <div class="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition space-y-2.5 shadow-lg">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
              ${escapeHtml(l.category||"Hesablama Biologiyas\u0131")}
            </span>
            <h5 class="text-sm font-bold text-white mt-1 leading-snug">${escapeHtml(l.title)}</h5>
          </div>
          <button onclick="MembersPortal.deleteNote('${l.id}')" class="p-1 text-slate-500 hover:text-rose-400 transition" title="Qeydi Sil">
            <i class="fa-regular fa-trash-can text-xs"></i>
          </button>
        </div>

        <div class="bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 text-xs text-slate-200 whitespace-pre-wrap font-mono leading-relaxed max-h-48 overflow-y-auto">
          ${escapeHtml(l.content)}
        </div>

        <div class="flex items-center justify-between text-[10px] text-slate-500 pt-1">
          <span><i class="fa-regular fa-calendar-check mr-1"></i>${l.createdAt||""}</span>
          <span class="text-teal-400/80 font-mono"><i class="fa-solid fa-shield-halved mr-1"></i>S\u0259dr\u0259 sinxronla\u015Fd\u0131r\u0131l\u0131b</span>
        </div>
      </div>
    `).join("")},openCreateNoteModal(){const e=document.getElementById("memberNoteModal");if(!e)return;const a=document.getElementById("memberNoteForm");a&&a.reset(),e.classList.remove("hidden")},handleSaveNote(e){e&&e.preventDefault();const a=typeof getActiveMember=="function"?getActiveMember():null;if(!a){showToast("Z\u0259hm\u0259t olmasa \u0259vv\u0259lc\u0259 \xFCzv hesab\u0131n\u0131za daxil olun.","warning");return}if(window.ClubSecurity){const m=window.ClubSecurity.checkRateLimit("note_submission",{maxAttempts:5,lockoutMs:15e3});if(!m.allowed){showToast(m.reason,"error");return}}const r=(document.getElementById("memberNoteTitle")?.value||"").trim(),o=document.getElementById("memberNoteCategory")?.value||"Hesablama Biologiyas\u0131",t=(document.getElementById("memberNoteContent")?.value||"").trim();if(!r||!t){showToast("Ba\u015Fl\u0131q v\u0259 m\u0259zmun daxil edin.","warning");return}const l=window.ClubSecurity?window.ClubSecurity.sanitizeText(r):r,s=window.ClubSecurity?window.ClubSecurity.sanitizeHtml(t):t,n=getClubData();n.memberNotes=n.memberNotes||[];const d={id:"note-"+Date.now(),memberId:a.id,memberName:a.fullName,username:a.username,title:l,category:o,content:s,createdAt:new Date().toLocaleDateString("az-AZ",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})},i="evt-note-"+Date.now()+"-"+Math.random().toString(36).slice(2,6);if(typeof window.recordProfileChangeLog=="function"&&window.recordProfileChangeLog(n,{eventId:i,timestamp:Date.now(),actorRole:"member",actorName:a.fullName,actorUsername:a.username,actionLabel:`Yeni laboratoriya qeydi \u0259lav\u0259 etdi: "${l}"`,changedFields:["Laboratoriya Qeydi"]}),n.memberNotes.unshift(d),saveClubData(n),window.ClubDatabase&&window.ClubDatabase.db)try{window.ClubDatabase.db.transaction(["notes"],"readwrite").objectStore("notes").put(d)}catch{}document.getElementById("memberNoteModal")?.classList.add("hidden"),this.renderMemberNotes(),showToast("Laboratoriya qeydiniz saxlan\u0131ld\u0131 v\u0259 Admin panelin\u0259 canl\u0131 sinxronla\u015Fd\u0131r\u0131ld\u0131!","success"),typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({eventId:i,action:"MEMBER_NOTE_ADDED",memberId:a.id,username:a.username,note:d,actorRole:"member",actorName:a.fullName,actorUsername:a.username,changedFields:["Laboratoriya Qeydi"]})},deleteNote(e){if(!confirm("Bu qeydi silm\u0259k ist\u0259diyiniz\u0259 \u0259minsiniz?"))return;const a=getClubData();a.memberNotes=(a.memberNotes||[]).filter(r=>r.id!==e),saveClubData(a),this.renderMemberNotes(),showToast("Qeyd silindi.","info"),window.SyncEngine&&window.SyncEngine.broadcast("MEMBER_NOTE_DELETED",{noteId:e})},openChangePasswordModal(){const e=document.getElementById("memberChangePasswordModal");if(!e)return;const a=document.getElementById("memberNewPass");a&&(a.value=""),e.classList.remove("hidden")},async handleChangePassword(e){e&&e.preventDefault();const a=typeof getActiveMember=="function"?getActiveMember():null;if(!a)return;const r=(document.getElementById("memberNewPass")?.value||"").trim();if(r.length<5){showToast("\u015Eifr\u0259 \u0259n az\u0131 5 simvol olmal\u0131d\u0131r.","warning");return}const o=getClubData();o.members=o.members||[];const t=o.members.find(l=>l.id===a.id||l.username&&a.username&&l.username.toLowerCase()===a.username.toLowerCase());if(t){let l="",s="",n="",d=null;if(window.CMSSCryptoVault&&typeof window.CMSSCryptoVault.hashPasswordWithSalt=="function"){const u=await window.CMSSCryptoVault.hashPasswordWithSalt(r);l=u.authSalt,s=u.authHash,n=await window.CMSSCryptoVault.hashLoginIdentifier(t.username||t.email||""),d=await window.CMSSCryptoVault.sealForAdmin({roleType:"member",id:t.id,fullName:t.fullName||"",username:t.username||"",password:r,email:t.email||"",phone:t.phone||""}),t.authSalt=l,t.authHash=s,t.loginHash=n,d&&(t.encVault=d),t.password=""}const i=(o.applications||[]).find(u=>u.memberId===t.id||u.username&&t.username&&u.username.toLowerCase()===t.username.toLowerCase());i&&(s&&(i.authSalt=l,i.authHash=s,i.loginHash=n,d&&(i.encVault=d)),i.password="");const m="evt-pass-"+Date.now()+"-"+Math.random().toString(36).slice(2,6);typeof window.recordProfileChangeLog=="function"&&window.recordProfileChangeLog(o,{eventId:m,timestamp:Date.now(),actorRole:"member",actorName:t.fullName,actorUsername:t.username,actionLabel:"Giri\u015F \u015Fifr\u0259sini kriptoqrafik olaraq yenil\u0259di",changedFields:["Giri\u015F \u015Fifr\u0259si (\u015Eifr\u0259l\u0259nib)"]}),saveClubData(o);const b=Object.assign({},t,{password:""});localStorage.setItem("wcu_active_member",JSON.stringify(b)),document.getElementById("memberChangePasswordModal")?.classList.add("hidden"),showToast("\u015Eifr\u0259niz kriptoqrafik olaraq yenil\u0259ndi v\u0259 Admin Seyfin\u0259 \u015Fifr\u0259li \u015F\u0259kild\u0259 sinxronla\u015Fd\u0131r\u0131ld\u0131!","success"),typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({eventId:m,action:"MEMBER_PASSWORD_CHANGED",memberId:t.id,username:t.username,authSalt:l,authHash:s,loginHash:n,encVault:d,actorRole:"member",actorName:t.fullName,actorUsername:t.username,actionLabel:"Giri\u015F \u015Fifr\u0259sini yenil\u0259di",changedFields:["Giri\u015F \u015Fifr\u0259si"]})}},getProfileEditLimitStatus(e){if(!e||!e.lastProfileEditedAt)return{allowed:!0,hoursLeft:0,minsLeft:0,lastEditedStr:""};const a=new Date(e.lastProfileEditedAt).getTime();if(isNaN(a))return{allowed:!0,hoursLeft:0,minsLeft:0,lastEditedStr:""};const r=Date.now()-a,o=1440*60*1e3;if(r>=o)return{allowed:!0,hoursLeft:0,minsLeft:0,lastEditedStr:new Date(a).toLocaleString("az-AZ")};const t=o-r,l=Math.floor(t/(1e3*60*60)),s=Math.ceil(t%(1e3*60*60)/(1e3*60));return{allowed:!1,hoursLeft:l,minsLeft:s,lastEditedStr:new Date(a).toLocaleString("az-AZ")}},renderMemberDossier(){const e=typeof getActiveMember=="function"?getActiveMember():null,a=document.getElementById("memberDossierOverviewGrid"),r=document.getElementById("memberDossierLimitBadge");if(!e||!a)return;const t=(getClubData().applications||[]).find(g=>e.id&&g.memberId===e.id||e.username&&g.username&&g.username.toLowerCase()===e.username.toLowerCase()||e.email&&g.email&&g.email.toLowerCase()===e.email.toLowerCase())||{},l=this.getProfileEditLimitStatus(e);r&&(l.allowed?r.innerHTML=`
          <span class="px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5 shadow-sm">
            <i class="fa-solid fa-circle-check text-emerald-400"></i> Bu g\xFCn redakt\u0259 h\xFCququnuz aktivdir (G\xFCnd\u0259 1 d\u0259f\u0259)
          </span>
        `:r.innerHTML=`
          <span class="px-3 py-1.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1.5 shadow-sm">
            <i class="fa-solid fa-clock-rotate-left text-amber-400"></i> G\xFCnd\u0259lik limit dolub | Qalan: ${l.hoursLeft}s ${l.minsLeft}d
          </span>
        `);const s=e.fullName||t.fullName||"Qeyd edilm\u0259yib",n=e.faculty||t.faculty||"Qeyd edilm\u0259yib",d=e.major||t.major||"Qeyd edilm\u0259yib",i=e.course||t.course||"Qeyd edilm\u0259yib",m=e.studyLang||t.studyLang||"Az\u0259rbaycan b\xF6lm\u0259si",b=e.gpa||t.gpa||"",u=e.phone||t.phone||"Qeyd edilm\u0259yib",y=e.email||t.email||"Qeyd edilm\u0259yib",v=e.profileUrl||t.profileUrl||"",T=e.programmingSkill||t.programmingSkill||"M\u0259lumat daxil edilm\u0259yib",p=e.tools&&e.tools.length?e.tools:t.tools||[],h=e.bioTools&&e.bioTools.length?e.bioTools:t.bioTools||[],f=e.bioKnowledge||t.bioKnowledge||"M\u0259lumat yoxdur",S=e.osType||t.osType||"Windows",k=e.researchTracks&&e.researchTracks.length?e.researchTracks:t.researchTracks||[],w=e.roleInterest||t.roleInterest||"Aktiv T\u0259l\u0259b\u0259",P=e.weeklyTime||t.weeklyTime||"H\u0259ft\u0259d\u0259 2\u20134 saat",$=e.motivation||t.motivation||"Motivasiya m\u0259tni yaz\u0131lmay\u0131b.",M=e.yearGoal||t.yearGoal||"";a.innerHTML=`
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
            <span class="text-teal-300 font-semibold break-words-anywhere">${escapeHtml(n)}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[11px]">\u0130xtisas v\u0259 Kurs / M\u0259zun Statusu:</span>
            <span class="text-white font-medium break-words-anywhere">${escapeHtml(d)} | ${escapeHtml(i)}${/m[əe]zun/i.test(i)?' <span class="inline-flex items-center gap-1 ml-1 px-1.5 py-0.5 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[10px] font-bold"><i class="fa-solid fa-user-graduate text-[9px]"></i>M\u0259zun</span>':""}</span>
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
            <span class="text-cyan-300 font-semibold">${escapeHtml(T)}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[11px]">B\u0259l\u0259d Oldu\u011Fu Dill\u0259r & Al\u0259tl\u0259r:</span>
            <div class="flex flex-wrap gap-1 mt-1">
              ${p.length?p.map(g=>`<span class="px-2 py-0.5 rounded-lg bg-teal-50 text-teal-800 border border-teal-200 text-[10px] font-semibold">${escapeHtml(g)}</span>`).join(""):'<span class="text-slate-500">Qeyd edilm\u0259yib</span>'}
            </div>
          </div>
          <div class="text-slate-300 pt-1">
            <span>\u018Fm\u0259liyyat Sistemi: <strong>${escapeHtml(S)}</strong></span>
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
              ${h.length?h.map(g=>`<span class="px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-800/60 text-[10px] font-medium">${escapeHtml(g)}</span>`).join(""):'<span class="text-slate-500">Qeyd edilm\u0259yib</span>'}
            </div>
          </div>
          <div>
            <span class="text-slate-400 block text-[11px]">\u0130xtisasla\u015Fma \u0130stiqam\u0259tl\u0259ri:</span>
            <div class="flex flex-wrap gap-1 mt-1">
              ${k.length?k.map(g=>`<span class="px-2 py-0.5 rounded bg-teal-950/60 text-teal-300 border border-teal-800/60 text-[10px] font-medium">${escapeHtml(g)}</span>`).join(""):'<span class="text-slate-500">\xDCmumi</span>'}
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
            <span class="text-white font-medium">${escapeHtml(u)}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[11px]">E-po\xE7t \xDCnvan\u0131:</span>
            <span class="text-slate-300 font-mono text-[11px] break-words-anywhere">${escapeHtml(y)}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[11px]">Klub Rolu & Vaxt:</span>
            <span class="text-amber-300 font-medium">${escapeHtml(w)} | ${escapeHtml(P)}</span>
          </div>
          ${v?`
          <div class="pt-1">
            <a href="${escapeHtml(v)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 underline font-mono text-[11px]">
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
              "${escapeHtml($)}"
            </p>
          </div>
          ${M?`
          <div>
            <span class="text-slate-400 block text-[11px] mb-1">1 \u0130llik F\u0259rdi Elmi H\u0259d\u0259finiz:</span>
            <p class="text-amber-200 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800 leading-relaxed break-words-anywhere">
              ${escapeHtml(M)}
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
    `},handleProfileEditPhotoSelect(e){const a=e.target.files&&e.target.files[0];if(!a)return;if(!a.type.startsWith("image/")){showToast("Z\u0259hm\u0259t olmasa \u015F\u0259kil fayl\u0131 se\xE7in (PNG, JPG, WEBP).","warning");return}const r=new FileReader;r.onload=o=>{const t=new Image;t.onload=()=>{const l=document.createElement("canvas"),s=256;let n=t.width,d=t.height;n>d?n>s&&(d=Math.round(d*s/n),n=s):d>s&&(n=Math.round(n*s/d),d=s),l.width=n,l.height=d,l.getContext("2d").drawImage(t,0,0,n,d);const m=l.toDataURL("image/jpeg",.82);window._tempProfileEditPhoto=m;const b=document.getElementById("mepPhotoPreviewBox");b&&(b.innerHTML=`<img src="${m}" class="w-full h-full object-cover rounded-xl" />`)},t.src=o.target.result},r.readAsDataURL(a)},openEditProfileModal(){const e=typeof getActiveMember=="function"?getActiveMember():null;if(!e){showToast("Z\u0259hm\u0259t olmasa \u0259vv\u0259lc\u0259 \xFCzv hesab\u0131n\u0131za daxil olun.","warning");return}const a=document.getElementById("memberEditProfileModal");if(!a)return;window._tempProfileEditPhoto=e.photo||"";const o=(getClubData().applications||[]).find(p=>e.id&&p.memberId===e.id||e.username&&p.username&&p.username.toLowerCase()===e.username.toLowerCase()||e.email&&p.email&&p.email.toLowerCase()===e.email.toLowerCase())||{},t=this.getProfileEditLimitStatus(e),l=document.getElementById("mepEligibilityAlertBox"),s=document.getElementById("btnSaveMemberProfile"),n=document.getElementById("memberEditProfileForm");l&&(t.allowed?l.innerHTML=`
          <div class="p-3.5 rounded-2xl bg-emerald-950/70 border border-emerald-500/50 text-emerald-300 text-xs flex items-start gap-3 shadow-md">
            <i class="fa-solid fa-circle-check text-emerald-400 text-base shrink-0 mt-0.5"></i>
            <div>
              <strong class="font-bold text-emerald-200">G\xFCnd\u0259lik Redakt\u0259 H\xFCququnuz Aktivdir:</strong>
              <p class="mt-0.5 text-slate-300">Bu g\xFCn m\u0259lumatlar\u0131n\u0131z\u0131 redakt\u0259 ed\u0259 bil\u0259rsiniz. D\u0259yi\u015Fiklikl\u0259ri yadda saxlad\u0131qdan sonra n\xF6vb\u0259ti redakt\u0259 h\xFCququ 24 saat sonra a\xE7\u0131lacaq. D\u0259yi\u015Fiklikl\u0259r h\u0259m\xE7inin Admin panelind\u0259 canl\u0131 yenil\u0259nir.</p>
            </div>
          </div>
        `:l.innerHTML=`
          <div class="p-3.5 rounded-2xl bg-amber-950/70 border border-amber-500/50 text-amber-300 text-xs flex items-start gap-3 shadow-md">
            <i class="fa-solid fa-clock-rotate-left text-amber-400 text-base shrink-0 mt-0.5"></i>
            <div>
              <strong class="font-bold text-amber-200">G\xFCnd\u0259lik Limit Aktivdir (Son redakt\u0259: ${t.lastEditedStr||"Bu g\xFCn"}):</strong>
              <p class="mt-0.5 text-slate-300">Qaydalara \u0259sas\u0259n, m\u0259lumatlar\u0131n\u0131z\u0131 g\xFCnd\u0259 \u0259n \xE7ox 1 d\u0259f\u0259 yenil\u0259y\u0259 bil\u0259rsiniz. N\xF6vb\u0259ti redakt\u0259 \xFC\xE7\xFCn qalan vaxt: <span class="font-bold text-amber-300 underline">${t.hoursLeft} saat ${t.minsLeft} d\u0259qiq\u0259</span>. Hal-haz\u0131rda yaln\u0131z n\u0259z\u0259rd\u0259n ke\xE7ir\u0259 bil\u0259rsiniz.</p>
            </div>
          </div>
        `);const d=(p,h)=>{const f=document.getElementById(p);f&&(f.value=h||"")};d("mepFullName",e.fullName||o.fullName||""),d("mepPatronymic",e.patronymic||o.patronymic||""),d("mepEmail",e.email||o.email||""),d("mepPhone",e.phone||o.phone||""),d("mepProfileUrl",e.profileUrl||o.profileUrl||""),d("mepMajor",e.major||o.major||"");const i=document.getElementById("mepCourse");typeof window.setCourseSelectValue=="function"?window.setCourseSelectValue(i,e.course||o.course||"Bakalavr (I kurs)"):d("mepCourse",e.course||o.course||"Bakalavr (I kurs)"),d("mepStudyLang",e.studyLang||o.studyLang||"Az\u0259rbaycan b\xF6lm\u0259si"),d("mepGpa",e.gpa||o.gpa||""),d("mepBioKnowledge",e.bioKnowledge||o.bioKnowledge||"G\xFCcl\xFC biologiya bazam var (Genetika, Molekulyar biologiya)"),d("mepOsType",e.osType||o.osType||"Windows"),d("mepRoleInterest",e.roleInterest||o.roleInterest||"Aktiv T\u0259l\u0259b\u0259 / T\u0259lim v\u0259 Seminar \u0130\u015Ftirak\xE7\u0131s\u0131"),d("mepWeeklyTime",e.weeklyTime||o.weeklyTime||"H\u0259ft\u0259d\u0259 2\u20134 saat"),d("mepMotivation",e.motivation||o.motivation||""),d("mepYearGoal",e.yearGoal||o.yearGoal||""),d("mepNewPassword","");const m=document.getElementById("mepFaculty");if(m){const p=e.faculty||o.faculty||"(WCU) - Y\xFCks\u0259k Texnologiyalar v\u0259 T\u0259bi\u0259t Elml\u0259ri M\u0259kt\u0259bi";if(m.value=p,!m.value){let h=!1;for(let f of m.options)if(f.value===p||f.text===p){m.value=f.value,h=!0;break}if(!h&&p){const f=document.createElement("option");f.value=p,f.textContent=p,m.appendChild(f),m.value=p}}}const b=e.programmingSkill||o.programmingSkill||"He\xE7 biri (S\u0131f\u0131rdan \xF6yr\u0259nm\u0259k ist\u0259yir\u0259m)";document.querySelectorAll('input[name="mepProgSkill"]').forEach(p=>{p.checked=p.value===b||p.value.includes(b.slice(0,8))});const u=e.tools&&e.tools.length?e.tools:o.tools||[];document.querySelectorAll('input[name="mepToolsCheck"]').forEach(p=>{p.checked=u.includes(p.value)});const y=e.bioTools&&e.bioTools.length?e.bioTools:o.bioTools||[];document.querySelectorAll('input[name="mepBioToolsCheck"]').forEach(p=>{p.checked=y.includes(p.value)});const v=e.researchTracks&&e.researchTracks.length?e.researchTracks:o.researchTracks||[];document.querySelectorAll('input[name="mepTracksCheck"]').forEach(p=>{p.checked=v.includes(p.value)});const T=document.getElementById("mepPhotoPreviewBox");if(T){const p=e.photo||o.photo||"";p?T.innerHTML=`<img src="${p}" class="w-full h-full object-cover rounded-xl" />`:T.innerHTML='<i class="fa-solid fa-camera text-sm"></i>'}if(n){n.querySelectorAll("input:not(#mepEmail), select, textarea").forEach(f=>{f.disabled=!t.allowed});const h=document.getElementById("mepEmail");h&&(h.disabled=!0)}s&&(t.allowed?(s.disabled=!1,s.innerHTML='<i class="fa-solid fa-floppy-disk"></i> Yadda Saxla v\u0259 Yenil\u0259 (G\xFCnd\u0259 1 D\u0259f\u0259)',s.className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"):(s.disabled=!0,s.innerHTML=`<i class="fa-solid fa-lock"></i> G\xFCnd\u0259lik Limit Dolub (${t.hoursLeft}s ${t.minsLeft}d)`,s.className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-800 text-slate-400 border border-slate-700 font-bold text-xs flex items-center justify-center gap-2 cursor-not-allowed opacity-75")),a.classList.remove("hidden")},closeEditProfileModal(){const e=document.getElementById("memberEditProfileModal");e&&e.classList.add("hidden")},async submitProfileEdit(e){if(e&&e.preventDefault(),this._submittingProfileEdit)return;const a=typeof getActiveMember=="function"?getActiveMember():null;if(!a)return;const r=this.getProfileEditLimitStatus(a);if(!r.allowed){showToast(`G\xFCnd\u0259lik limit dolub! M\u0259lumatlar\u0131 g\xFCnd\u0259 yaln\u0131z 1 d\u0259f\u0259 yenil\u0259m\u0259k olar. N\xF6vb\u0259ti redakt\u0259 \xFC\xE7\xFCn ${r.hoursLeft} saat ${r.minsLeft} d\u0259qiq\u0259 g\xF6zl\u0259m\u0259lisiniz.`,"warning");return}const o=(document.getElementById("mepFullName")?.value||"").trim(),t=(document.getElementById("mepPatronymic")?.value||"").trim(),l=(document.getElementById("mepPhone")?.value||"").trim(),s=(document.getElementById("mepProfileUrl")?.value||"").trim(),n=typeof window.normalizeOptionalUrl=="function"?window.normalizeOptionalUrl(s):s,d=document.getElementById("mepFaculty")?.value||a.faculty||"",i=(document.getElementById("mepMajor")?.value||"").trim(),m=document.getElementById("mepCourse")?.value||"",b=document.getElementById("mepStudyLang")?.value||"Az\u0259rbaycan b\xF6lm\u0259si",u=(document.getElementById("mepGpa")?.value||"").trim(),y=document.getElementById("mepBioKnowledge")?.value||"",v=document.getElementById("mepOsType")?.value||"Windows",T=document.getElementById("mepRoleInterest")?.value||"",p=document.getElementById("mepWeeklyTime")?.value||"",h=(document.getElementById("mepMotivation")?.value||"").trim(),f=(document.getElementById("mepYearGoal")?.value||"").trim(),S=(document.getElementById("mepNewPassword")?.value||"").trim(),k=document.querySelector('input[name="mepProgSkill"]:checked')?.value||"He\xE7 biri (S\u0131f\u0131rdan \xF6yr\u0259nm\u0259k ist\u0259yir\u0259m)",w=[];document.querySelectorAll('input[name="mepToolsCheck"]:checked').forEach(M=>w.push(M.value));const P=[];document.querySelectorAll('input[name="mepBioToolsCheck"]:checked').forEach(M=>P.push(M.value));const $=[];if(document.querySelectorAll('input[name="mepTracksCheck"]:checked').forEach(M=>$.push(M.value)),!o||!i||!d){showToast("Z\u0259hm\u0259t olmasa t\u0259l\u0259b olunan b\xFCt\xFCn xanalar\u0131 doldurun.","warning");return}if(S&&S.length<4){showToast("Giri\u015F \u015Fifr\u0259si \u0259n az\u0131 4 simvol olmal\u0131d\u0131r.","warning");return}this._submittingProfileEdit=!0;try{const M=new Date().toISOString(),g=getClubData();g.members=g.members||[],g.applications=g.applications||[];const I=g.members.findIndex(E=>E.id===a.id||E.username&&E.username.toLowerCase()===a.username.toLowerCase()),c=I!==-1?g.members[I]:a,C=[];if((c.fullName||"")!==o&&C.push("Ad/Soyad"),(c.phone||"")!==l&&C.push("Telefon"),(c.faculty||"")!==d&&C.push("Universitet/Fak\xFClt\u0259"),(c.major||"")!==i&&C.push("\u0130xtisas"),(c.course||"")!==m&&C.push("Kurs / M\u0259zun statusu"),(c.gpa||"")!==u&&C.push("GPA"),(c.profileUrl||"")!==n&&C.push("Profil Linki"),(c.motivation||"")!==h&&C.push("Motivasiya"),(c.yearGoal||"")!==f&&C.push("1 \u0130llik H\u0259d\u0259f"),window._tempProfileEditPhoto&&window._tempProfileEditPhoto!==(c.photo||"")&&C.push("Profil \u015E\u0259kli"),S&&C.push("Giri\u015F \u015Eifr\u0259si"),C.length===0&&C.push("Anket m\u0259lumatlar\u0131"),c.fullName=o,c.patronymic=t,c.phone=l,c.profileUrl=n,c.faculty=d,c.major=i,c.course=m,c.studyLang=b,c.gpa=u,c.programmingSkill=k,c.tools=w,c.bioTools=P,c.bioKnowledge=y,c.osType=v,c.researchTracks=$,c.roleInterest=T,c.weeklyTime=p,c.motivation=h,c.yearGoal=f,c.lastProfileEditedAt=M,window._tempProfileEditPhoto&&(c.photo=window._tempProfileEditPhoto),S){if(window.CMSSCryptoVault){const E=await window.CMSSCryptoVault.hashPasswordWithSalt(S);c.authSalt=E.authSalt,c.authHash=E.authHash,c.loginHash=await window.CMSSCryptoVault.hashLoginIdentifier(c.username),c.encVault=await window.CMSSCryptoVault.sealForAdmin({id:c.id,roleType:"member",fullName:c.fullName,username:c.username,password:S,email:c.email||"",phone:c.phone||""})}c.password=""}I!==-1&&(g.members[I]=c);const D=g.applications.findIndex(E=>c.id&&E.memberId===c.id||c.username&&E.username&&E.username.toLowerCase()===c.username.toLowerCase()||c.email&&E.email&&E.email.toLowerCase()===c.email.toLowerCase());let x=null;D!==-1?(x=g.applications[D],x.fullName=o,x.patronymic=t,x.phone=l,x.profileUrl=n,x.faculty=d,x.major=i,x.course=m,x.studyLang=b,x.gpa=u,x.programmingSkill=k,x.tools=w,x.bioTools=P,x.bioKnowledge=y,x.osType=v,x.researchTracks=$,x.roleInterest=T,x.weeklyTime=p,x.motivation=h,x.yearGoal=f,x.lastProfileEditedAt=M,window._tempProfileEditPhoto&&(x.photo=window._tempProfileEditPhoto),S&&(x.authSalt=c.authSalt||x.authSalt,x.authHash=c.authHash||x.authHash,x.loginHash=c.loginHash||x.loginHash,c.encVault&&(x.encVault=c.encVault),x.password=""),g.applications[D]=x):(x={id:"app-"+Date.now(),memberId:c.id,fullName:o,patronymic:t,email:c.email,phone:l,profileUrl:n,photo:c.photo||"",faculty:d,major:i,course:m,studyLang:b,gpa:u,username:c.username,password:"",authSalt:c.authSalt||"",authHash:c.authHash||"",loginHash:c.loginHash||"",encVault:c.encVault||null,programmingSkill:k,tools:w,bioTools:P,bioKnowledge:y,osType:v,researchTracks:$,roleInterest:T,weeklyTime:p,motivation:h,yearGoal:f,dateApplied:c.registeredAt||new Date().toISOString().slice(0,10),status:c.status||"G\xF6zl\u0259yir",adminNotes:"",lastProfileEditedAt:M},g.applications.unshift(x));const B="evt-memprof-"+Date.now()+"-"+Math.random().toString(36).slice(2,6);typeof window.recordProfileChangeLog=="function"&&window.recordProfileChangeLog(g,{eventId:B,timestamp:Date.now(),actorRole:"member",actorName:c.fullName,actorUsername:c.username,actionLabel:"\xDCzv profil m\u0259lumatlar\u0131n\u0131 yenil\u0259di",changedFields:C}),saveClubData(g),localStorage.setItem("wcu_active_member",JSON.stringify({...c,password:""})),window.ClubDatabase&&(window.ClubDatabase.provisionMember(c),typeof window.ClubDatabase.saveApplication=="function"&&window.ClubDatabase.saveApplication(x));const A={eventId:B,action:"UPDATE_MEMBER_DOSSIER",memberId:c.id,username:c.username,actorRole:"member",actorName:c.fullName,actorUsername:c.username,actionLabel:"\xDCzv profil m\u0259lumatlar\u0131n\u0131 yenil\u0259di",changedFields:C,member:{...c,photo:"",password:""},application:{...x,photo:"",password:""},timestamp:Date.now()};typeof window.publishCloudSyncEvent=="function"?window.publishCloudSyncEvent(A):window.SyncEngine&&window.SyncEngine.broadcast("UPDATE_MEMBER_DOSSIER",A),window.CMSS&&window.CMSS.sync&&typeof window.CMSS.sync.postBackendSync=="function"&&window.CMSS.sync.postBackendSync(A),this.closeEditProfileModal(),this.renderMemberDashboard(),typeof window.refreshAllVisiblePortals=="function"?window.refreshAllVisiblePortals("member_profile_updated"):window.PresidentPortal&&typeof window.PresidentPortal.renderApplicationsTable=="function"&&(window.PresidentPortal.renderApplicationsTable(),window.PresidentPortal.renderMembersAccountsTable(),PresidentPortal.renderProfileChangeLog&&PresidentPortal.renderProfileChangeLog()),showToast("M\u0259lumatlar\u0131n\u0131z u\u011Furla yenil\u0259ndi v\u0259 Admin, Koordinator, M\xFC\u0259llim v\u0259 \xDCzv panell\u0259rin\u0259 canl\u0131 sinxronla\u015Fd\u0131r\u0131ld\u0131!","success")}finally{this._submittingProfileEdit=!1}},renderDiscussions(){const e=document.getElementById("memberDiscussionsContainer");if(!e)return;const r=getClubData().discussions||[];if(r.length===0){e.innerHTML='<div class="text-slate-400 text-xs py-4 text-center">H\u0259l\u0259lik he\xE7 bir m\xFCzakir\u0259 yoxdur. \u0130lk sual\u0131 v\u0259 ya m\xF6vzunu siz ba\u015Flay\u0131n!</div>';return}e.innerHTML=r.map(o=>`
      <div class="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3 transition hover:border-slate-700">
        <div class="flex items-start justify-between">
          <div class="flex items-center gap-2.5">
            <span class="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-lg border border-slate-700">
              ${o.avatar||""}
            </span>
            <div>
              <div class="flex items-center gap-2">
                <span class="font-semibold text-white text-sm">${escapeHtml(o.author)}</span>
                <span class="text-[11px] px-2 py-0.5 rounded-full ${o.role==="S\u0259dr"?"bg-amber-500/20 text-amber-300 border border-amber-500/30":"bg-teal-500/20 text-teal-300 border border-teal-500/30"}">${escapeHtml(o.role)}</span>
              </div>
              <span class="text-[11px] text-slate-400">${o.date}</span>
            </div>
          </div>
        </div>

        <div>
          <h5 class="font-bold text-slate-100 text-sm mb-1">${escapeHtml(o.title)}</h5>
          <p class="text-slate-300 text-xs leading-relaxed">${escapeHtml(o.content)}</p>
        </div>

        ${o.replies&&o.replies.length>0?`
          <div class="pl-4 border-l-2 border-slate-800 space-y-2 pt-2">
            ${o.replies.map(t=>`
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
          <input type="text" id="replyInput_${o.id}" placeholder="Cavab yaz\u0131n..." class="flex-1 bg-slate-950/80 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-teal-500" />
          <button onclick="MembersPortal.addReply('${o.id}')" class="px-3 py-1.5 bg-teal-600/80 hover:bg-teal-500 text-white rounded-lg text-xs font-medium transition">
            Cavabla
          </button>
        </div>
      </div>
    `).join("")},addDiscussion(e,a){if(!e.trim()||!a.trim()){showToast("Z\u0259hm\u0259t olmasa ba\u015Fl\u0131q v\u0259 m\u0259tn daxil edin.","warning");return}const r=getClubData();r.discussions=r.discussions||[];const o=typeof getActiveMember=="function"?getActiveMember():null,t=typeof isPresidentLoggedIn=="function"&&isPresidentLoggedIn(),l=t?"Sistem \u0130dar\u0259\xE7isi (S\xFCleyman Hac\u0131zad\u0259)":o?o.fullName:"Klub \xDCzv\xFC",s=t?"S\u0259dr":"\xDCzv";r.discussions.unshift({id:"disc-"+Date.now(),author:l,role:s,avatar:"",date:new Date().toLocaleTimeString("az-AZ",{hour:"2-digit",minute:"2-digit"}),title:e.trim(),content:a.trim(),replies:[]}),saveClubData(r),this.renderDiscussions(),showToast("M\xFCzakir\u0259 u\u011Furla d\u0259rc olundu!","success"),window.SyncEngine&&window.SyncEngine.broadcast("DISCUSSION_ADDED")},addReply(e){const a=document.getElementById("replyInput_"+e);if(!a||!a.value.trim())return;const r=getClubData(),o=(r.discussions||[]).find(n=>n.id===e);if(!o)return;const t=typeof getActiveMember=="function"?getActiveMember():null,s=typeof isPresidentLoggedIn=="function"&&isPresidentLoggedIn()?"Sistem \u0130dar\u0259\xE7isi (S\xFCleyman Hac\u0131zad\u0259)":t?t.fullName:"Klub \xDCzv\xFC";o.replies=o.replies||[],o.replies.push({author:s,date:new Date().toLocaleTimeString("az-AZ",{hour:"2-digit",minute:"2-digit"}),text:a.value.trim()}),saveClubData(r),a.value="",this.renderDiscussions(),showToast("Cavab\u0131n\u0131z \u0259lav\u0259 edildi!","success"),window.SyncEngine&&window.SyncEngine.broadcast("DISCUSSION_REPLY_ADDED")},renderProgressTracker(){const e=document.getElementById("memberChecklistContainer");if(!e)return;const a=[{id:"step1",label:"Klub S\u0259n\u0259dl\u0259ri (PDF) v\u0259 28 H\u0259ft\u0259lik Sillabus il\u0259 tan\u0131\u015Fl\u0131q",defaultChecked:!0},{id:"step2",label:"M\u0259rh\u0259l\u0259 1: Python, Biopython, R v\u0259 BioMeet onlayn t\u0259dris d\u0259rsl\u0259rind\u0259 i\u015Ftirak",defaultChecked:!0},{id:"step3",label:"NCBI, UniProt, PDB v\u0259 3D Struktur Biologiyas\u0131 (Carbox / CarboxMol) t\u0259cr\xFCb\u0259si",defaultChecked:!1},{id:"step4",label:"M\u0259rh\u0259l\u0259 2: \u0130lk m\u0259zunlar aras\u0131nda \u0130lk CarboxMol Scientific Society (CMSS) Hakatonunda i\u015Ftirak",defaultChecked:!1},{id:"step5",label:"M\u0259rh\u0259l\u0259 3: Aliml\u0259rl\u0259 birg\u0259 elmi m\u0259qal\u0259l\u0259rin yaz\u0131lmas\u0131na haz\u0131rl\u0131q qrupuna qo\u015Fulmaq",defaultChecked:!1},{id:"step6",label:"M\u0259rh\u0259l\u0259 4 (Sirkulyar): Elmi i\u015F\xE7il\u0259r, \xFCzvl\u0259r v\u0259 m\xFC\u0259lliml\u0259rl\u0259 Journal Club sessiyalar\u0131",defaultChecked:!1}],r=JSON.parse(localStorage.getItem("wcu_member_progress")||"{}");e.innerHTML=a.map(o=>{const t=r[o.id]!==void 0?r[o.id]:o.defaultChecked;return`
        <label class="flex items-center gap-3 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800/80 hover:border-teal-500/40 cursor-pointer transition">
          <input type="checkbox" onchange="MembersPortal.toggleProgress('${o.id}', this.checked)" ${t?"checked":""} class="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 bg-slate-800 border-slate-700" />
          <span class="text-xs text-slate-200 ${t?"line-through text-slate-400":""}">${o.label}</span>
        </label>
      `}).join(""),this.updateProgressBar()},toggleProgress(e,a){const r=JSON.parse(localStorage.getItem("wcu_member_progress")||"{}");r[e]=a,localStorage.setItem("wcu_member_progress",JSON.stringify(r)),this.renderProgressTracker()},updateProgressBar(){const e=JSON.parse(localStorage.getItem("wcu_member_progress")||"{}"),a=6;let r=0;const o={step1:!0,step2:!0};for(let n=1;n<=a;n++){const d="step"+n;(e[d]!==void 0?e[d]:o[d])&&r++}const t=Math.round(r/a*100),l=document.getElementById("memberProgressBar"),s=document.getElementById("memberProgressPercent");l&&(l.style.width=t+"%"),s&&(s.innerText=`${r}/${a} Tap\u015F\u0131r\u0131q (${t}%)`)},renderTasks(e="all"){const a=document.getElementById("memberTasksContainer");if(!a)return;let o=getClubData().tasks||[];e!=="all"&&(e==="track:trek_a"?o=o.filter(n=>!n.trackScope||n.trackScope==="all"||n.trackScope==="trek_a"):e==="track:trek_b"?o=o.filter(n=>!n.trackScope||n.trackScope==="all"||n.trackScope==="trek_b"):o=o.filter(n=>(n.category||"").toLowerCase().includes(e.toLowerCase())));const t=typeof getActiveMember=="function"?getActiveMember():null,l=n=>String(n||"").trim().toLowerCase().replace(/^@/,"");if(t){const n=l(t.id),d=l(t.username),i=l(t.email);o=o.filter(m=>{if(!m.assignedTo||m.assignedTo==="all")return!0;const b=l(m.assignedTo),u=l(m.assignedToUsername);return n&&b===n||d&&(b===d||u===d)||i&&b===i})}const s=document.getElementById("memberTasksAccordionCount");if(s&&(s.innerText=`${o.length} Tap\u015F\u0131r\u0131q`),o.length===0){a.innerHTML=`
        <div class="col-span-full py-12 text-center text-slate-400 bg-slate-900/40 rounded-2xl border border-slate-800">
          <i class="fa-solid fa-flask-vial text-4xl mb-3 text-slate-500 block"></i>
          Bu kateqoriyada aktiv tap\u015F\u0131r\u0131q tap\u0131lmad\u0131.
        </div>
      `;return}a.innerHTML=o.map(n=>{const d=n.submissions||[],i=t?d.find(b=>!!(t.id&&b.memberId&&l(b.memberId)===l(t.id)||t.username&&b.studentUsername&&l(b.studentUsername)===l(t.username)||t.email&&b.studentEmail&&l(b.studentEmail)===l(t.email)||t.fullName&&b.studentName&&l(b.studentName)===l(t.fullName))):null,m=n.assignedTo&&n.assignedTo!=="all";return`
        <div class="glass-panel p-6 rounded-3xl border transition duration-300 flex flex-col justify-between space-y-5 group shadow-lg ${m?"bg-gradient-to-b from-amber-950/20 to-slate-900/90 border-amber-500/40 hover:border-amber-400":"border-slate-800 hover:border-teal-500/50"}">
          <div class="space-y-3.5">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="text-[11px] font-bold uppercase tracking-wider text-teal-400 px-2.5 py-1 rounded-md bg-teal-950/80 border border-teal-800/60">
                ${escapeHtml(n.category)}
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
                ${n.trackScope==="trek_a"?`
                  <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">Trek A</span>
                `:n.trackScope==="trek_b"?`
                  <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">Trek B</span>
                `:""}
                <span class="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                  ${escapeHtml(n.difficulty||"Orta")}
                </span>
              </div>
            </div>

            <h4 class="text-base sm:text-lg font-bold text-white group-hover:text-teal-300 transition leading-snug">
              ${escapeHtml(n.title)}
            </h4>

            <p class="text-xs text-slate-300 leading-relaxed line-clamp-3">
              ${escapeHtml(n.summary)}
            </p>

            <div class="flex items-center gap-4 text-xs text-slate-400 pt-2 border-t border-slate-800/60 flex-wrap">
              <span><i class="fa-regular fa-clock text-amber-400 mr-1.5"></i> Son Tarix: <strong class="text-slate-200">${escapeHtml(n.deadline)}</strong></span>
              <span><i class="fa-solid fa-users text-teal-400 mr-1.5"></i> ${m?'<strong class="text-amber-300">Yaln\u0131z Sizin Panel\u0259 T\u0259yin Edilib</strong>':escapeHtml(n.targetGroup||"B\xFCt\xFCn \xDCzvl\u0259r")}</span>
              ${n.assignedBy?`<span><i class="fa-solid fa-chalkboard-user text-indigo-400 mr-1.5"></i> T\u0259yin ed\u0259n: <strong class="text-indigo-300">${escapeHtml(n.assignedBy)}</strong></span>`:""}
            </div>

            <div class="flex items-center gap-2 flex-wrap pt-1 text-[11px]">
              ${n.document?`
                <button onclick="event.stopPropagation(); inAppDocViewer.openTaskDoc('${n.id}')" class="px-2.5 py-1 rounded-lg bg-teal-950/80 hover:bg-teal-900 text-teal-300 border border-teal-800 flex items-center gap-1.5 transition font-semibold" title="S\u0259n\u0259di y\xFCkl\u0259m\u0259d\u0259n birba\u015Fa saytda a\xE7">
                  <i class="fa-solid fa-file-lines text-teal-400"></i> ${escapeHtml(n.document.name||"S\u0259n\u0259di A\xE7")}
                </button>
              `:""}
              ${n.imageUrl?'<span class="px-2.5 py-1 rounded-lg bg-slate-900 text-slate-300 border border-slate-800 flex items-center gap-1.5"><i class="fa-solid fa-image text-cyan-400"></i> \u015E\u0259kil</span>':""}
              ${n.videoUrl?'<span class="px-2.5 py-1 rounded-lg bg-emerald-950/80 text-emerald-300 border border-emerald-800 flex items-center gap-1.5 font-medium"><i class="fa-solid fa-play text-rose-400"></i> 360p Video (Max 5 d\u0259q)</span>':""}
              ${n.starterCode?'<span class="px-2.5 py-1 rounded-lg bg-slate-900 text-slate-300 border border-slate-800 flex items-center gap-1.5"><i class="fa-solid fa-code text-emerald-400"></i> Kod</span>':""}
            </div>
          </div>

          ${i?`
            <div class="bg-slate-900/90 p-3 rounded-2xl border border-slate-800 text-xs space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-slate-400">T\u0259hvil Statusu:</span>
                <span class="px-2 py-0.5 rounded text-[11px] font-bold ${(i.status||"").includes("T\u0259sdiq")||(i.status||"").includes("Qiym\u0259t")?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/30":"bg-amber-500/20 text-amber-300 border border-amber-500/30"}">${escapeHtml(i.status||"T\u0259hvil Verildi")}</span>
              </div>
              ${i.grade!==void 0&&i.grade!==null&&i.grade!==""?`
                <div class="flex items-center justify-between text-teal-300 font-bold bg-teal-950/40 px-2.5 py-1 rounded-lg border border-teal-800/50">
                  <span class="flex items-center gap-1.5"><i class="fa-solid fa-award text-amber-400"></i> Qiym\u0259t:</span>
                  <span class="text-sm font-black text-emerald-400">${escapeHtml(i.grade)} / 100</span>
                </div>
              `:""}
              ${i.feedback?`
                <div class="text-[11px] text-indigo-200 bg-indigo-950/40 p-2.5 rounded-xl border border-indigo-900/50 space-y-1">
                  <div class="font-bold text-indigo-300 flex items-center justify-between">
                    <span class="flex items-center gap-1"><i class="fa-solid fa-chalkboard-user"></i> M\xFC\u0259llim R\u0259yi:</span>
                    <span class="text-[10px] text-slate-400 font-normal">${escapeHtml(i.reviewedBy||"Mentor")}</span>
                  </div>
                  <p class="text-slate-200 leading-relaxed italic">"${escapeHtml(i.feedback)}"</p>
                </div>
              `:""}
              ${i.presidentFeedback?`
                <div class="text-[11px] text-amber-200 bg-amber-950/30 p-2.5 rounded-xl border border-amber-900/40 space-y-1">
                  <div class="font-bold text-amber-300 flex items-center gap-1">
                    <i class="fa-solid fa-crown text-amber-400"></i> Sistem \u0130dar\u0259\xE7isinin Supervizor R\u0259yi:
                  </div>
                  <p class="text-slate-200 leading-relaxed italic">"${escapeHtml(i.presidentFeedback)}"</p>
                </div>
              `:""}
              <div class="text-[10px] text-slate-500 pt-1 flex items-center justify-between">
                <span>T\u0259hvil tarixi: ${i.submittedAt?i.submittedAt.split("T")[0]:i.submissionDate||"Yeni"}</span>
                ${i.solutionUrl?`<a href="${escapeHtml(i.solutionUrl)}" target="_blank" rel="noopener noreferrer" class="text-teal-400 hover:underline flex items-center gap-1"><i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i> H\u0259ll\u0259 Bax</a>`:""}
              </div>
            </div>
          `:""}

          <div class="pt-3 border-t border-slate-800 flex items-center gap-2">
            <button onclick="MembersPortal.viewTaskDetail('${n.id}')" class="flex-1 py-2.5 px-3 rounded-xl bg-teal-600/20 hover:bg-teal-600/30 text-teal-300 border border-teal-500/40 text-xs font-bold flex items-center justify-center gap-1.5 transition">
              <i class="fa-solid fa-circle-info"></i> \u0130zah & Video Bax
            </button>
            <button onclick="MembersPortal.openSubmitModal('${n.id}')" class="py-2.5 px-4 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-lg shadow-teal-500/20">
              <i class="fa-solid fa-paper-plane"></i> T\u0259hvil Ver
            </button>
          </div>
        </div>
      `}).join("")},viewTaskDetail(e){const r=(getClubData().tasks||[]).find(l=>l.id===e);if(!r)return;const o=document.getElementById("memberTaskDetailModal"),t=document.getElementById("memberTaskDetailContent");!o||!t||(t.innerHTML=`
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
                  <span class="text-[11px] text-slate-400">${r.document.size?r.document.size+" | ":""}Saytdaxili & PWA Y\xFCkl\u0259m\u0259siz Bax\u0131\u015F</span>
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
                <i class="fa-solid fa-gauge-high"></i> 360p Eko-Format | Maks. 5 D\u0259qiq\u0259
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
    `,o.classList.remove("hidden"))},openSubmitModal(e){const r=(getClubData().tasks||[]).find(s=>s.id===e);if(!r)return;const o=document.getElementById("memberTaskSubmitModal"),t=document.getElementById("taskSubmitModalTitle");if(!o)return;document.getElementById("taskSubmitTaskId").value=r.id,t&&(t.innerText="H\u0259lli T\u0259hvil Ver: "+r.title);const l=typeof getActiveMember=="function"?getActiveMember():null;if(l){const s=document.getElementById("taskSubmitStudentName"),n=document.getElementById("taskSubmitStudentEmail"),d=document.getElementById("taskSubmitStudentFaculty");s&&(s.value=l.fullName||""),n&&(n.value=l.email||""),d&&(d.value=`${l.faculty||""} - ${l.major||""} (${l.course||""})`)}o.classList.remove("hidden")},submitTaskSolution(e){if(e&&e.preventDefault(),window.ClubSecurity){const w=window.ClubSecurity.checkRateLimit("task_submission",{maxAttempts:5,lockoutMs:2e4});if(!w.allowed){showToast(w.reason,"error");return}}const a=document.getElementById("taskSubmitTaskId").value,r=document.getElementById("taskSubmitStudentName").value.trim(),o=document.getElementById("taskSubmitStudentEmail").value.trim(),t=document.getElementById("taskSubmitStudentFaculty").value.trim(),l=document.getElementById("taskSubmitSolutionUrl").value.trim(),s=document.getElementById("taskSubmitNotes").value.trim(),n=document.getElementById("taskSubmitDocName")?.value.trim()||"",d=document.getElementById("taskSubmitVideoUrl")?.value.trim()||"";if(!r||!o||!l&&!s){showToast("Z\u0259hm\u0259t olmasa ad, e-po\xE7t v\u0259 \u0259n az\u0131 H\u0259ll Linki v\u0259 ya \u0130zah/Cavab xanas\u0131n\u0131 doldurun.","warning");return}const i=typeof getActiveMember=="function"?getActiveMember():null,m=window.ClubSecurity?window.ClubSecurity.sanitizeText(r):r,b=window.ClubSecurity?window.ClubSecurity.sanitizeText(o):o,u=window.ClubSecurity?window.ClubSecurity.sanitizeText(t):t,y=window.ClubSecurity?window.ClubSecurity.sanitizeText(l):l,v=window.ClubSecurity?window.ClubSecurity.sanitizeText(s):s,T=window.ClubSecurity?window.ClubSecurity.sanitizeText(n):n,p=window.ClubSecurity?window.ClubSecurity.sanitizeText(d):d,h=getClubData(),f=(h.tasks||[]).find(w=>w.id===a);if(!f)return;const S=new Date().toISOString();f.submissions=f.submissions||[];const k={id:"sub-"+Date.now(),memberId:i&&i.id||"",studentUsername:i&&i.username||"",studentName:m,studentEmail:b,studentFaculty:u||"Q\u0259rbi Kaspi Universiteti",submittedAt:S,submissionDate:new Date().toLocaleDateString("az-AZ",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}),solutionUrl:y,attachedDocName:T,attachedVideoUrl:p,notes:v,status:"G\xF6zl\u0259yir",grade:"",feedback:"",reviewedBy:"",reviewedAt:"",presidentFeedback:"",feedbackDate:""};if(f.submissions.unshift(k),saveClubData(h),window.ClubDatabase&&window.ClubDatabase.db)try{window.ClubDatabase.db.transaction(["submissions"],"readwrite").objectStore("submissions").put({...k,memberId:i&&i.id||"anonymous",taskId:a})}catch{}window.CMSS&&window.CMSS.sync&&window.CMSS.sync.hasServerApi&&window.CMSS.sync.hasServerApi()&&window.CMSS&&window.CMSS.sync&&typeof window.CMSS.sync.postBackendSync=="function"&&window.CMSS.sync.postBackendSync({action:"TASK_SUBMISSION_ADDED",taskId:a,submission:k,studentName:m,solutionUrl:y}),this.renderTasks(),window.TeacherPortal&&(typeof window.TeacherPortal.renderMetrics=="function"&&window.TeacherPortal.renderMetrics(),typeof window.TeacherPortal.renderAssignedTasks=="function"&&window.TeacherPortal.renderAssignedTasks(),typeof window.TeacherPortal.renderSubmissions=="function"&&window.TeacherPortal.renderSubmissions(window.TeacherPortal.currentFilter||"all")),window.PresidentPortal&&window.PresidentPortal.renderTasksList&&(window.PresidentPortal.renderTasksList(),window.PresidentPortal.renderMetrics()),document.getElementById("taskSubmitForm").reset(),document.getElementById("memberTaskSubmitModal").classList.add("hidden"),showToast("Tap\u015F\u0131r\u0131\u011F\u0131n\u0131z u\u011Furla t\u0259hvil verildi! M\xFC\u0259llim / Mentor v\u0259 S\u0259dr yoxlad\u0131qdan sonra qiym\u0259t v\u0259 r\u0259y panelinizd\u0259 g\xF6r\xFCn\u0259c\u0259k.","success"),window.SyncEngine&&window.SyncEngine.broadcast("TASK_SUBMISSION_ADDED",{taskId:a,submission:k,studentName:m}),typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({action:"TASK_SUBMISSION_ADDED",taskId:a,taskTitle:f.title||"",submission:k,studentName:m,actorRole:"member",actorName:m,actorUsername:i&&i.username||""})},copyCode(e){const a=document.getElementById(e);a&&navigator.clipboard.writeText(a.innerText).then(()=>{showToast("Kod m\xFCbadil\u0259 buferin\u0259 kopyaland\u0131!","success")})}};window.MembersPortal=MembersPortal;
