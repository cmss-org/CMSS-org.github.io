function escapeTeacherHtml(t){return t?String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}function formatPublicStudentName(t){if(!t)return"Klub \xDCzv\xFC";const o=String(t).replace(/\s*\([^)]*\)\s*/g," ").replace(/\s+/g," ").trim(),n=o.split(" ").filter(Boolean);return n.length>=2?`${n[0]} ${n[1]}`:o||"Klub \xDCzv\xFC"}const TeacherPortal={currentFilter:"all",colleagueSearchQuery:"",colleagueUniFilter:"all",getActiveTeacher(){if(typeof getActiveTeacher=="function")return getActiveTeacher();const t=localStorage.getItem("wcu_active_teacher_id");if(!t)return null;const o=typeof getClubData=="function"?getClubData():null;return!o||!Array.isArray(o.teachers)?null:o.teachers.find(n=>n.id===t||n.username===t)||null},renderTeacherDashboard(){const t=this.getActiveTeacher(),o=document.getElementById("teacherLoginGateway"),n=document.getElementById("teacherActiveDashboard");if(!t)o&&o.classList.remove("hidden"),n&&n.classList.add("hidden"),typeof updateAuthUI=="function"&&updateAuthUI();else{o&&o.classList.add("hidden"),n&&n.classList.remove("hidden");const a=t;this.renderHeader(a),window.BioMeetEngine&&typeof window.BioMeetEngine.renderMeetingRequestsForPortal=="function"&&window.BioMeetEngine.renderMeetingRequestsForPortal("teacherPortalMeetingRequestsContainer","teacher")}this.renderMetrics(),this.renderAssignedTasks(),this.renderSubmissions(this.currentFilter),this.renderAnnouncements(),this.renderColleaguesRoster(),this.renderStudentsRoster(),this.renderLiveUpdatesFeed(),window.BioMeetEngine&&typeof window.BioMeetEngine.renderPortalMeetings=="function"&&window.BioMeetEngine.renderPortalMeetings("teacher")},renderLiveUpdatesFeed(){const t=document.getElementById("teacherLiveUpdatesContainer"),o=document.getElementById("teacherLiveUpdatesBadge");if(!t)return;const n=typeof getClubData=="function"?getClubData():{},a=(Array.isArray(n.profileChangeLog)?n.profileChangeLog:[]).filter(s=>s&&s.actionLabel&&!/şifrə/i.test(s.actionLabel));if(o&&(o.innerText=`${a.length} Yenil\u0259nm\u0259`),a.length===0){t.innerHTML=`
        <div class="py-5 text-center text-slate-400 text-xs bg-slate-950/60 rounded-2xl border border-dashed border-slate-800">
          \xDCzvl\u0259r, m\xFC\u0259lliml\u0259r v\u0259 ya koordinatorlar \xF6z panell\u0259rind\u0259 yenilik etdikd\u0259 burada canl\u0131 g\xF6r\xFCn\u0259c\u0259k.
        </div>
      `;return}t.innerHTML=a.slice(0,15).map(s=>{const i=s.actorRole==="teacher"?"bg-indigo-500/20 text-indigo-300 border-indigo-500/35":s.actorRole==="coordinator"?"bg-purple-500/20 text-purple-300 border-purple-500/35":"bg-teal-500/20 text-teal-300 border-teal-500/35",l=s.actorRole==="teacher"?"M\xFC\u0259llim":s.actorRole==="coordinator"?"Koordinator":"\xDCzv",e=s.timestamp?new Date(s.timestamp).toLocaleString("az-AZ",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}):"",c=(s.changedFields||[]).filter(d=>!/şifrə|login/i.test(String(d||""))).map(d=>`<span class="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-cyan-500/15 text-cyan-200 border border-cyan-500/30">${escapeTeacherHtml(d)}</span>`).join("");return`
        <div class="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div class="space-y-1 min-w-0">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${i}">${l}</span>
              <strong class="text-xs font-bold text-white">${escapeTeacherHtml(s.actorName||"\u0130stifad\u0259\xE7i")}</strong>
            </div>
            <p class="text-[11px] text-slate-300">${escapeTeacherHtml(s.actionLabel)}</p>
            ${c?`<div class="flex flex-wrap gap-1">${c}</div>`:""}
          </div>
          <span class="text-[10px] font-mono text-slate-400 shrink-0">${escapeTeacherHtml(e)}</span>
        </div>
      `}).join("")},async openAssignTaskModal(t="all"){const o=typeof isPresidentLoggedIn=="function"&&isPresidentLoggedIn();if(!this.getActiveTeacher()&&!o){typeof showToast=="function"&&showToast("Tap\u015F\u0131r\u0131q t\u0259yin etm\u0259k \xFC\xE7\xFCn m\xFC\u0259llim hesab\u0131n\u0131za daxil olun.","warning"),typeof openTeacherLoginModal=="function"&&openTeacherLoginModal();return}window.CMSS&&window.CMSS.loader&&typeof window.CMSS.loader.load=="function"&&await window.CMSS.loader.load("president").catch(()=>{}),window.PresidentPortal&&typeof window.PresidentPortal.openCreateTaskModal=="function"&&window.PresidentPortal.openCreateTaskModal(t||"all")},async openEditAssignedTaskModal(t){window.CMSS&&window.CMSS.loader&&typeof window.CMSS.loader.load=="function"&&await window.CMSS.loader.load("president").catch(()=>{}),window.PresidentPortal&&typeof window.PresidentPortal.openEditTaskModal=="function"&&window.PresidentPortal.openEditTaskModal(t)},async deleteAssignedTask(t){window.CMSS&&window.CMSS.loader&&typeof window.CMSS.loader.load=="function"&&await window.CMSS.loader.load("president").catch(()=>{}),window.PresidentPortal&&typeof window.PresidentPortal.deleteTask=="function"&&window.PresidentPortal.deleteTask(t)},renderAssignedTasks(){const t=document.getElementById("teacherAssignedTasksContainer"),o=document.getElementById("teacherAssignedTasksCountBadge");if(!t)return;const n=typeof getClubData=="function"?getClubData():{},a=Array.isArray(n.tasks)?n.tasks:[];if(o&&(o.innerText=`${a.length} Tap\u015F\u0131r\u0131q`),a.length===0){t.innerHTML=`
        <div class="col-span-full py-10 text-center text-slate-400 bg-slate-900/40 rounded-2xl border border-slate-800 space-y-2">
          <i class="fa-solid fa-flask-vial text-3xl text-slate-600 block"></i>
          <p class="font-bold text-slate-300 text-xs sm:text-sm">H\u0259l\u0259 he\xE7 bir tap\u015F\u0131r\u0131q t\u0259yin edilm\u0259yib.</p>
          <p class="text-[11px] text-slate-500 max-w-md mx-auto">Yuxar\u0131dak\u0131 <strong>"Yeni Tap\u015F\u0131r\u0131q T\u0259yin Et"</strong> d\xFCym\u0259si v\u0259 ya a\u015Fa\u011F\u0131dak\u0131 t\u0259l\u0259b\u0259 siyah\u0131s\u0131ndan h\u0259r bir t\u0259l\u0259b\u0259y\u0259 ayr\u0131ca f\u0259rdi tap\u015F\u0131r\u0131q g\xF6nd\u0259r\u0259 bil\u0259rsiniz.</p>
        </div>
      `;return}t.innerHTML=a.map(s=>{const i=s.assignedTo&&s.assignedTo!=="all",l=i?formatPublicStudentName(s.assignedToName||"Se\xE7ilmi\u015F T\u0259l\u0259b\u0259"):"B\xFCt\xFCn CMSS \xDCzvl\u0259ri",e=Array.isArray(s.submissions)?s.submissions:[],r=e.filter(d=>d.status==="Qiym\u0259tl\u0259ndirildi").length,c=e.length-r;return`
        <div class="glass-panel p-5 rounded-2xl border ${i?"border-amber-500/40 bg-gradient-to-br from-slate-900 via-amber-950/15 to-slate-900":"border-slate-800 bg-slate-900/70"} hover:border-indigo-500/40 transition flex flex-col justify-between space-y-3.5">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${i?"bg-amber-500/15 text-amber-300 border-amber-500/40":"bg-teal-500/15 text-teal-300 border-teal-500/40"}">
                ${i?`F\u0259rdi: ${escapeTeacherHtml(l)}`:"B\xFCt\xFCn T\u0259l\u0259b\u0259l\u0259r"}
              </span>
              <span class="text-[10px] font-mono text-slate-400">
                <i class="fa-regular fa-clock text-amber-400 mr-1"></i>${escapeTeacherHtml(s.deadline||"N\xF6vb\u0259ti d\u0259rs\u0259d\u0259k")}
              </span>
            </div>
            <div>
              <h4 class="text-sm font-extrabold text-white leading-snug line-clamp-2">${escapeTeacherHtml(s.title)}</h4>
              <p class="text-[11px] text-slate-400 line-clamp-2 mt-1 leading-relaxed">${escapeTeacherHtml(s.summary||"")}</p>
            </div>
            <div class="flex items-center justify-between text-[11px] text-slate-400 bg-slate-950/70 px-3 py-2 rounded-xl border border-slate-800/80">
              <span><i class="fa-solid fa-paper-plane text-cyan-400 mr-1"></i> ${e.length} t\u0259hvil</span>
              <span class="${c>0?"text-amber-300 font-bold":"text-slate-500"}">${c} g\xF6zl\u0259yir</span>
              <span class="text-emerald-300 font-bold">${r} qiym\u0259tli</span>
            </div>
          </div>
          <div class="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs">
            <span class="text-[10px] text-slate-400 truncate">${escapeTeacherHtml(s.assignedBy||"Akademik Mentor")}</span>
            <div class="flex items-center gap-1.5 shrink-0">
              <button onclick="TeacherPortal.openEditAssignedTaskModal('${escapeTeacherHtml(s.id)}')" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-bold transition" title="Tap\u015F\u0131r\u0131\u011F\u0131 Redakt\u0259 Et">
                <i class="fa-solid fa-pen-to-square text-indigo-400"></i>
              </button>
              <button onclick="TeacherPortal.deleteAssignedTask('${escapeTeacherHtml(s.id)}')" class="px-2.5 py-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800/60 text-[11px] font-bold transition" title="Tap\u015F\u0131r\u0131\u011F\u0131 Sil">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
          </div>
        </div>
      `}).join("")},renderHeader(t){const o=document.getElementById("teacherActiveName"),n=document.getElementById("teacherActiveTitle"),a=document.getElementById("teacherActiveMeta"),s=document.getElementById("teacherActiveStatus"),i=document.getElementById("teacherActiveAvatar"),l=document.getElementById("teacherActiveBio"),e=document.getElementById("teacherActiveUniversity"),r=document.getElementById("teacherActiveSpecialties"),c=document.getElementById("teacherSpecialtiesContainer");if(o&&(o.innerText=t.fullName||"M\xFC\u0259llim / Mentor"),n&&(n.innerText=t.title||"Akademik Mentor"),a&&(a.innerText=`${t.university||"Universitet"} | ${t.department||"Akademik Kafedra"} | @${t.username||"muellim"}`),s&&(s.className="px-2.5 py-0.5 rounded-full text-[10px] font-bold border "+(t.status==="Aktiv"?"bg-emerald-500/20 text-emerald-300 border-emerald-500/30":"bg-amber-500/20 text-amber-300 border-amber-500/30"),s.innerText=t.status==="Aktiv"?"Aktiv Mentor":t.status),i&&(t.photo?i.src=t.photo:i.src=`https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(t.username||"teacher")}`),l&&(l.innerText=t.bio||"Bioinformatika sah\u0259sind\u0259 t\u0259l\u0259b\u0259l\u0259r\u0259 elmi d\u0259st\u0259k v\u0259 akademik r\u0259hb\u0259rlik g\xF6st\u0259rir."),e&&(e.innerText=t.university||"Universitet qeyd edilm\u0259yib"),r){const d=Array.isArray(t.specialties)?t.specialties.join(", "):t.specialties||"Bioinformatika";r.innerText=d}if(c){const d=Array.isArray(t.specialties)?t.specialties:["Bioinformatika","Genom Analizi"];c.innerHTML=d.map(m=>`
        <span class="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-xs font-semibold">
          <i class="fa-solid fa-dna mr-1 text-indigo-400"></i> ${escapeTeacherHtml(m)}
        </span>
      `).join("")}},renderMetrics(){const t=typeof getClubData=="function"?getClubData():{},o=window.CMSS&&window.CMSS.store&&typeof window.CMSS.store.getCanonicalCollections=="function"?window.CMSS.store.getCanonicalCollections():null,n=o?o.activeMembers:(t.members||[]).filter(u=>u.status==="Aktiv"||u.status==="T\u0259sdiql\u0259ndi"),a=t.tasks||[],s=t.teacherAnnouncements||[];let i=0,l=0,e=0;a.forEach(u=>{(u.submissions||[]).forEach(f=>{i++,f.status==="Qiym\u0259tl\u0259ndirildi"?e++:l++})});const r=document.getElementById("teacherMetricTeachers"),c=document.getElementById("teacherMetricStudents"),d=document.getElementById("teacherMetricPending"),m=document.getElementById("teacherMetricGraded"),p=document.getElementById("teacherMetricTasks"),g=document.getElementById("teacherMetricAnnouncements"),h=(t.teachers||[]).filter(u=>u.status==="Aktiv"||u.status==="T\u0259sdiql\u0259ndi");r&&(r.innerText=h.length||4),c&&(c.innerText=n.length),d&&(d.innerText=l),m&&(m.innerText=e),p&&(p.innerText=a.length),g&&(g.innerText=s.length)},renderSubmissions(t="all"){this.currentFilter=t;const o=document.getElementById("teacherSubmissionsContainer");if(!o)return;const a=(typeof getClubData=="function"?getClubData():{}).tasks||[];let s=[];if(a.forEach(i=>{(i.submissions||[]).forEach(l=>{s.push({taskId:i.id,taskTitle:i.title,taskCategory:i.category,taskDifficulty:i.difficulty,taskAssignedTo:i.assignedTo||"all",...l})})}),t==="pending"?s=s.filter(i=>i.status!=="Qiym\u0259tl\u0259ndirildi"):t==="graded"&&(s=s.filter(i=>i.status==="Qiym\u0259tl\u0259ndirildi")),s.sort((i,l)=>new Date(l.submittedAt||0)-new Date(i.submittedAt||0)),s.length===0){o.innerHTML=`
        <div class="col-span-full py-12 text-center text-slate-400 bg-slate-900/40 rounded-2xl border border-slate-800">
          <i class="fa-solid fa-clipboard-check text-4xl text-slate-600 mb-3 block"></i>
          <p class="font-bold text-slate-300">Bu kateqoriyada yoxlan\u0131lacaq t\u0259l\u0259b\u0259 h\u0259lli yoxdur.</p>
          <p class="text-xs text-slate-500 mt-1">T\u0259l\u0259b\u0259l\u0259r tap\u015F\u0131r\u0131qlar\u0131 t\u0259qdim etdikc\u0259 burada d\u0259rhal canl\u0131 olaraq g\xF6r\xFCn\u0259c\u0259kdir.</p>
        </div>
      `;return}o.innerHTML=s.map((i,l)=>{const e=i.status==="Qiym\u0259tl\u0259ndirildi",r=e?`<span class="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-black">
             <i class="fa-solid fa-star text-emerald-400 mr-1"></i> ${i.grade||100} / 100 bal
           </span>`:`<span class="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold animate-pulse">
             <i class="fa-solid fa-hourglass-half text-amber-400 mr-1"></i> Yoxlama G\xF6zl\u0259yir
           </span>`,c=i.taskAssignedTo&&i.taskAssignedTo!=="all";return`
        <div class="glass-panel p-5 rounded-2xl border ${c?"border-amber-500/35 hover:border-amber-400/60":"border-slate-800 hover:border-indigo-500/40"} transition space-y-4 bg-slate-900/70">
          <div class="flex items-start justify-between gap-3">
            <div>
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[10px] font-bold uppercase tracking-wider text-teal-400 px-2 py-0.5 rounded bg-teal-950/80 border border-teal-800/80">
                  ${escapeTeacherHtml(i.taskCategory||"Bioinformatika")}
                </span>
                ${c?'<span class="text-[10px] font-bold text-amber-300 px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/40"><i class="fa-solid fa-bullseye mr-1"></i>F\u0259rdi Tap\u015F\u0131r\u0131q</span>':""}
              </div>
              <h4 class="text-sm sm:text-base font-bold text-white mt-1.5 leading-snug">
                ${escapeTeacherHtml(i.taskTitle)}
              </h4>
            </div>
            <div>${r}</div>
          </div>

          <!-- Student Info -->
          <div class="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80">
            <div class="w-9 h-9 rounded-lg bg-indigo-950/80 border border-indigo-700/50 flex items-center justify-center text-indigo-300 font-bold text-xs shrink-0">
              <i class="fa-solid fa-user-graduate"></i>
            </div>
            <div class="min-w-0 flex-1">
              <div class="text-xs font-bold text-white truncate">${escapeTeacherHtml(formatPublicStudentName(i.studentName))}</div>
              <div class="text-[11px] text-slate-400 truncate">Klub \xDCzv\xFC</div>
            </div>
            <div class="text-right text-[10px] text-slate-500 shrink-0 font-mono">
              ${i.submittedAt?i.submittedAt.split("T")[0]:i.submissionDate||"Yeni"}
            </div>
          </div>

          <!-- Student Solution Preview -->
          <div class="space-y-1.5">
            <span class="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5">
              <i class="fa-solid fa-code text-cyan-400"></i> T\u0259l\u0259b\u0259nin T\u0259qdim Etdiyi Kod / Cavab:
            </span>
            ${i.solutionUrl?`
              <div class="pb-1.5 flex items-center justify-between gap-2">
                <span class="text-[11px] text-slate-400">T\u0259qdim olunmu\u015F H\u0259ll Linki:</span>
                <a href="${escapeTeacherHtml(i.solutionUrl)}" target="_blank" rel="noopener noreferrer" class="text-teal-400 hover:text-teal-300 font-mono text-[11px] underline flex items-center gap-1 font-bold">
                  <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i> Linki A\xE7
                </a>
              </div>
            `:""}
            ${i.attachedDocName||i.attachedVideoUrl?`
              <div class="flex items-center gap-2 flex-wrap text-[11px] pb-1">
                ${i.attachedDocName?`<span class="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300"><i class="fa-solid fa-paperclip text-teal-400 mr-1"></i>${escapeTeacherHtml(i.attachedDocName)}</span>`:""}
                ${i.attachedVideoUrl?`<a href="${escapeTeacherHtml(i.attachedVideoUrl)}" target="_blank" rel="noopener noreferrer" class="px-2 py-0.5 rounded bg-rose-950/60 border border-rose-700/50 text-rose-300 hover:text-white"><i class="fa-solid fa-video mr-1"></i>Video \u0130zah</a>`:""}
              </div>
            `:""}
            <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 max-h-32 overflow-y-auto whitespace-pre-wrap leading-relaxed select-text">
              ${escapeTeacherHtml(i.solutionCode||i.answer||i.notes||(i.solutionUrl?"H\u0259ll yuxar\u0131dak\u0131 link vasit\u0259sil\u0259 t\u0259qdim edilib.":"H\u0259ll m\u0259tni daxil edilm\u0259yib."))}
            </div>
          </div>

          ${e&&i.feedback?`
            <!-- Existing Teacher Feedback -->
            <div class="p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/30 space-y-1">
              <div class="flex items-center justify-between text-[11px] font-bold text-indigo-300">
                <span><i class="fa-solid fa-comment-dots mr-1"></i> M\xFC\u0259llim R\u0259yi:</span>
                <span class="text-slate-400 font-normal">${escapeTeacherHtml(i.reviewedBy||"M\xFC\u0259llim")}</span>
              </div>
              <p class="text-xs text-slate-200 leading-relaxed">${escapeTeacherHtml(i.feedback)}</p>
            </div>
          `:""}

          <!-- Action Button -->
          <div class="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
            <span class="text-[11px] text-slate-400">
              ${e?'<i class="fa-solid fa-check-double text-emerald-400 mr-1"></i> Yoxlan\u0131l\u0131b':'<i class="fa-solid fa-clock text-amber-400 mr-1"></i> R\u0259y verilm\u0259lidir'}
            </span>
            <button onclick="TeacherPortal.openGradeModal('${escapeTeacherHtml(i.taskId)}', '${escapeTeacherHtml(i.id)}')" class="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-bold text-xs shadow-md flex items-center gap-1.5 transition">
              <i class="fa-solid fa-pen-to-square text-xs"></i> ${e?"R\u0259yi Yenil\u0259 / Bal D\u0259yi\u015F":"Yoxla v\u0259 R\u0259y Yaz"}
            </button>
          </div>
        </div>
      `}).join("")},openGradeModal(t,o){const n=typeof isPresidentLoggedIn=="function"&&isPresidentLoggedIn();if(!this.getActiveTeacher()&&!n){typeof showToast=="function"&&showToast("T\u0259l\u0259b\u0259 h\u0259llini qiym\u0259tl\u0259ndirm\u0259k \xFC\xE7\xFCn z\u0259hm\u0259t olmasa m\xFC\u0259llim hesab\u0131n\u0131za daxil olun.","warning"),typeof openTeacherLoginModal=="function"&&openTeacherLoginModal();return}const i=((typeof getClubData=="function"?getClubData():{}).tasks||[]).find(u=>u.id===t);if(!i)return;const l=(i.submissions||[]).find(u=>u.id===o);if(!l)return;const e=document.getElementById("gradeSubmissionModal");if(!e)return;const r=document.getElementById("gradeModalTaskTitle"),c=document.getElementById("gradeModalStudent"),d=document.getElementById("gradeModalCode"),m=document.getElementById("gradeModalInputScore"),p=document.getElementById("gradeModalInputFeedback"),g=document.getElementById("gradeModalTaskId"),h=document.getElementById("gradeModalSubmissionId");if(r&&(r.innerText=i.title),c&&(c.innerText=formatPublicStudentName(l.studentName)),d){const u=l.solutionCode||l.answer||l.notes||"",f=[];l.solutionUrl&&f.push(`H\u0259ll Linki: ${l.solutionUrl}`),l.attachedDocName&&f.push(`S\u0259n\u0259d: ${l.attachedDocName}`),l.attachedVideoUrl&&f.push(`Video: ${l.attachedVideoUrl}`),u&&f.push(u),d.innerText=f.length?f.join(`

`):"H\u0259ll m\u0259tni daxil edilm\u0259yib."}m&&(m.value=l.grade!==void 0&&l.grade!==null&&l.grade!==""?l.grade:""),p&&(p.value=l.feedback||""),g&&(g.value=t),h&&(h.value=o),e.classList.remove("hidden")},closeGradeModal(){const t=document.getElementById("gradeSubmissionModal");t&&t.classList.add("hidden")},submitGrade(t){t&&t.preventDefault();const o=document.getElementById("gradeModalTaskId")?.value,n=document.getElementById("gradeModalSubmissionId")?.value,a=parseInt(document.getElementById("gradeModalInputScore")?.value,10),s=(document.getElementById("gradeModalInputFeedback")?.value||"").trim();if(isNaN(a)||a<0||a>100){typeof showToast=="function"&&showToast("Z\u0259hm\u0259t olmasa 0 il\u0259 100 aras\u0131nda d\xFCzg\xFCn bal daxil edin.","error");return}const i=typeof getClubData=="function"?getClubData():null;if(!i)return;const l=(i.tasks||[]).find(d=>d.id===o);if(!l)return;const e=(l.submissions||[]).find(d=>d.id===n);if(!e)return;const r=this.getActiveTeacher()||{fullName:"Klub M\xFC\u0259llimi"},c=typeof ClubSecurity<"u"&&ClubSecurity.sanitizeText?ClubSecurity.sanitizeText(s):s.replace(/[<>]/g,"");e.grade=a,e.feedback=c,e.reviewedBy=r.fullName,e.reviewedAt=new Date().toISOString(),e.status="Qiym\u0259tl\u0259ndirildi",typeof saveClubData=="function"&&saveClubData(i),window.SyncEngine&&window.SyncEngine.broadcast("SUBMISSION_GRADED",{taskId:o,submissionId:n,submission:e,grade:a,feedback:c,teacherName:r.fullName,status:"Qiym\u0259tl\u0259ndirildi"}),typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({action:"SUBMISSION_GRADED",taskId:o,submissionId:n,submission:e,grade:a,feedback:c,teacherName:r.fullName,reviewedAt:e.reviewedAt,status:"Qiym\u0259tl\u0259ndirildi",actorRole:"teacher",actorName:r.fullName,actorUsername:r.username||""}),this.closeGradeModal(),window.PresidentPortal&&window.PresidentPortal.renderAcademicSupervision&&window.PresidentPortal.renderAcademicSupervision(),window.MembersPortal&&window.MembersPortal.renderTasks&&window.MembersPortal.renderTasks(),this.renderMetrics(),this.renderAssignedTasks(),this.renderSubmissions(this.currentFilter),typeof showToast=="function"&&showToast(`T\u0259l\u0259b\u0259 ${e.studentName} \xFC\xE7\xFCn qiym\u0259tl\u0259ndirm\u0259 (${a}/100) v\u0259 r\u0259y u\u011Furla yadda saxlan\u0131ld\u0131!`,"success")},renderAnnouncements(){const t=document.getElementById("teacherAnnouncementsContainer");if(!t)return;const n=(typeof getClubData=="function"?getClubData():{}).teacherAnnouncements||[];if(n.length===0){t.innerHTML=`
        <div class="col-span-full py-8 text-center text-slate-400 bg-slate-900/40 rounded-2xl border border-slate-800">
          <i class="fa-solid fa-bullhorn text-3xl text-slate-600 mb-2 block"></i>
          <p class="text-xs font-semibold text-slate-300">H\u0259l\u0259 he\xE7 bir m\xFC\u0259llim elan\u0131 v\u0259 ya sillabus resursu d\u0259rc edilm\u0259yib.</p>
          <button onclick="TeacherPortal.openCreateAnnouncementModal()" class="mt-3 px-3 py-1.5 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold hover:bg-indigo-500/30 transition">
            <i class="fa-solid fa-plus mr-1"></i> \u0130lk Elan\u0131 Payla\u015F
          </button>
        </div>
      `;return}t.innerHTML=n.map(a=>`
        <div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-indigo-500/40 transition space-y-3">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-800/60">
                ${escapeTeacherHtml(a.category||"M\xFC\u0259llim M\u0259sl\u0259h\u0259ti")}
              </span>
              <h4 class="text-sm font-bold text-white mt-1.5">${escapeTeacherHtml(a.title)}</h4>
            </div>
            <button onclick="TeacherPortal.deleteAnnouncement('${a.id}')" class="text-slate-500 hover:text-rose-400 p-1 text-xs transition" title="Elan\u0131 Sil">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>

          <p class="text-xs text-slate-300 leading-relaxed">${escapeTeacherHtml(a.content)}</p>

          <div class="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div class="text-slate-400">
              <i class="fa-solid fa-chalkboard-user text-indigo-400 mr-1"></i> ${escapeTeacherHtml(a.teacherName||"M\xFC\u0259llim")}
            </div>
            ${a.resourceLink?`
              <a href="${escapeTeacherHtml(a.resourceLink)}" target="_blank" rel="noopener" class="text-teal-400 hover:text-teal-300 font-bold flex items-center gap-1">
                <i class="fa-solid fa-up-right-from-square text-[10px]"></i> ${escapeTeacherHtml(a.resourceLabel||"Resursa Ke\xE7")}
              </a>
            `:""}
          </div>
        </div>
      `).join("")},openCreateAnnouncementModal(){const t=typeof isPresidentLoggedIn=="function"&&isPresidentLoggedIn();if(!this.getActiveTeacher()&&!t){typeof showToast=="function"&&showToast("M\xFC\u0259llim elan\u0131 payla\u015Fmaq \xFC\xE7\xFCn z\u0259hm\u0259t olmasa hesab\u0131n\u0131za daxil olun.","warning"),typeof openTeacherLoginModal=="function"&&openTeacherLoginModal();return}const n=document.getElementById("teacherAnnouncementModal");if(n){const a=document.getElementById("teacherAnnouncementForm");a&&a.reset(),n.classList.remove("hidden")}},closeCreateAnnouncementModal(){const t=document.getElementById("teacherAnnouncementModal");t&&t.classList.add("hidden")},submitAnnouncement(t){t&&t.preventDefault();const o=(document.getElementById("teachAnnTitle")?.value||"").trim(),n=document.getElementById("teachAnnCategory")?.value||"Akademik M\u0259sl\u0259h\u0259t",a=(document.getElementById("teachAnnContent")?.value||"").trim(),s=(document.getElementById("teachAnnLink")?.value||"").trim(),i=typeof window.normalizeOptionalUrl=="function"?window.normalizeOptionalUrl(s):s,l=(document.getElementById("teachAnnLabel")?.value||"").trim()||"Elmi M\u0259nb\u0259";if(!o||!a){typeof showToast=="function"&&showToast("Z\u0259hm\u0259t olmasa elan\u0131n ba\u015Fl\u0131\u011F\u0131n\u0131 v\u0259 m\u0259zmununu doldurun.","error");return}const e=this.getActiveTeacher()||{fullName:"M\xFC\u0259llim / Mentor"},r=typeof getClubData=="function"?getClubData():null;if(!r)return;r.teacherAnnouncements=r.teacherAnnouncements||[];const c={id:"teach-ann-"+Date.now(),teacherId:e.id||"teacher-sefanya",teacherName:e.fullName,teacherTitle:e.title||"Akademik Mentor",title:typeof ClubSecurity<"u"?ClubSecurity.sanitizeText(o):o,category:n,content:typeof ClubSecurity<"u"?ClubSecurity.sanitizeText(a):a,resourceLink:i,resourceLabel:l,createdAt:new Date().toISOString().split("T")[0],badge:"Yeni"};r.teacherAnnouncements.unshift(c),typeof window.recordProfileChangeLog=="function"&&window.recordProfileChangeLog(r,{eventId:"evt-ann-"+c.id,timestamp:Date.now(),actorRole:"teacher",actorName:e.fullName,actorUsername:e.username||"",actionLabel:"Yeni akademik elan d\u0259rc etdi: "+c.title,changedFields:["Akademik Elan"]}),typeof saveClubData=="function"&&saveClubData(r),typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({eventId:"evt-ann-"+c.id,action:"ADD_TEACHER_ANNOUNCEMENT",announcement:c,actorRole:"teacher",actorName:e.fullName,actorUsername:e.username||""}),window.CMSS&&window.CMSS.sync&&window.CMSS.sync.hasServerApi&&window.CMSS.sync.hasServerApi()&&window.CMSS&&window.CMSS.sync&&typeof window.CMSS.sync.postBackendSync=="function"&&window.CMSS.sync.postBackendSync({action:"ADD_TEACHER_ANNOUNCEMENT",announcement:c}),this.closeCreateAnnouncementModal(),this.renderMetrics(),this.renderAnnouncements(),this.renderLiveUpdatesFeed(),typeof window.refreshAllVisiblePortals=="function"&&window.refreshAllVisiblePortals("teacher_announcement_added"),typeof showToast=="function"&&showToast("M\xFC\u0259llim elan\u0131 u\u011Furla d\u0259rc edildi v\u0259 b\xFCt\xFCn panell\u0259r\u0259 canl\u0131 \xE7atd\u0131r\u0131ld\u0131!","success")},deleteAnnouncement(t){if(!confirm("Bu elan\u0131 silm\u0259k ist\u0259diyinizd\u0259n \u0259minsiniz?"))return;const o=typeof getClubData=="function"?getClubData():null;o&&(o.teacherAnnouncements=(o.teacherAnnouncements||[]).filter(n=>n.id!==t),typeof saveClubData=="function"&&saveClubData(o),typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({action:"DELETE_TEACHER_ANNOUNCEMENT",announcementId:t}),window.CMSS&&window.CMSS.sync&&window.CMSS.sync.hasServerApi&&window.CMSS.sync.hasServerApi()&&window.CMSS&&window.CMSS.sync&&typeof window.CMSS.sync.postBackendSync=="function"&&window.CMSS.sync.postBackendSync({action:"DELETE_TEACHER_ANNOUNCEMENT",announcementId:t}),this.renderMetrics(),this.renderAnnouncements(),typeof showToast=="function"&&showToast("Elan silindi.","info"))},renderColleaguesRoster(t=this.colleagueSearchQuery,o=this.colleagueUniFilter){this.colleagueSearchQuery=(t||"").trim().toLowerCase(),this.colleagueUniFilter=o||"all";const n=document.getElementById("teacherColleaguesContainer"),a=document.getElementById("teacherColleaguesCountBadge");if(!n)return;const s=typeof getClubData=="function"?getClubData():{},i=this.getActiveTeacher();let l=(s.teachers||[]).filter(e=>e.status==="Aktiv"||e.status==="T\u0259sdiql\u0259ndi");if(Array.isArray(s.teacherApplications)&&s.teacherApplications.forEach(e=>{(e.status==="Aktiv"||e.status==="T\u0259sdiql\u0259ndi")&&!l.some(r=>r.id===e.teacherId||r.id===e.id||r.username&&e.username&&r.username.toLowerCase()===e.username.toLowerCase())&&l.push({id:e.teacherId||e.id,fullName:e.fullName,title:e.title||"M\xFC\u0259llim / Akademik Mentor",academicDegree:e.academicDegree||"M\xFC\u0259llim",university:e.university||"Universitet",faculty:e.faculty||"",department:e.department||e.faculty||"Kafedra",email:e.email,phone:e.phone,username:e.username,photo:e.photo||`https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(e.username||e.fullName||"teacher")}`,specialties:e.specialties||["Bioinformatika"],bio:e.bio||"",status:"Aktiv"})}),a&&(a.innerText=`${l.length} M\xFC\u0259llim`),this.colleagueUniFilter!=="all"&&(l=l.filter(e=>{const r=((e.university||"")+" "+(e.faculty||"")).toUpperCase();return this.colleagueUniFilter==="WCU"?r.includes("WCU")||r.includes("Q\u018FRB\u0130 KASP\u0130")||r.includes("WESTERN CASPIAN"):this.colleagueUniFilter==="BDU"?r.includes("BDU")||r.includes("BAKI D\xD6VL\u018FT")||r.includes("BAKU STATE"):this.colleagueUniFilter==="Dig\u0259r"?!r.includes("WCU")&&!r.includes("Q\u018FRB\u0130 KASP\u0130")&&!r.includes("WESTERN CASPIAN")&&!r.includes("BDU")&&!r.includes("BAKI D\xD6VL\u018FT")&&!r.includes("BAKU STATE"):!0})),this.colleagueSearchQuery){const e=this.colleagueSearchQuery.replace(/^@/,"").trim(),r=d=>(d||"").toLowerCase().replace(/ə/g,"e").replace(/ı/g,"i").replace(/ö/g,"o").replace(/ü/g,"u").replace(/ç/g,"c").replace(/ş/g,"s").replace(/ğ/g,"g"),c=r(e);l=l.filter(d=>{const m=(d.fullName||"").toLowerCase(),p=(d.username||"").toLowerCase(),g=(d.university||"").toLowerCase(),h=(d.title||"").toLowerCase(),u=(d.department||d.faculty||"").toLowerCase(),f=Array.isArray(d.specialties)?d.specialties.join(" ").toLowerCase():(d.specialties||"").toLowerCase(),y=(d.email||"").toLowerCase();return m.includes(e)||p.includes(e)||g.includes(e)||h.includes(e)||u.includes(e)||f.includes(e)||y.includes(e)?!0:r(`${m} ${p} ${g} ${h} ${u} ${f} ${y}`).includes(c)})}if(l.length===0){n.innerHTML=`
        <div class="col-span-full py-10 text-center text-slate-400 bg-slate-900/40 rounded-2xl border border-slate-800">
          <i class="fa-solid fa-user-slash text-3xl text-slate-600 mb-2 block"></i>
          <p class="font-bold text-slate-300">Axtar\u0131\u015Fa uy\u011Fun m\xFC\u0259llim v\u0259 ya mentor tap\u0131lmad\u0131.</p>
          <p class="text-xs text-slate-500 mt-1">Axtar\u0131\u015F s\xF6z\xFCn\xFC d\u0259yi\u015Fin v\u0259 ya filtri "Ham\u0131s\u0131" se\xE7in.</p>
        </div>
      `;return}n.innerHTML=l.map(e=>{const r=i&&(e.id===i.id||e.username&&i.username&&e.username.toLowerCase()===i.username.toLowerCase()),c=e.photo||`https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(e.username||e.fullName||"teacher")}`,d=Array.isArray(e.specialties)?e.specialties:e.specialties?[e.specialties]:["Bioinformatika"];return`
        <div class="glass-panel p-5 rounded-2xl border ${r?"border-cyan-500/50 bg-slate-900/90 ring-1 ring-cyan-500/30":"border-slate-800 bg-slate-900/70 hover:border-indigo-500/40"} transition flex flex-col justify-between space-y-4 shadow-lg group">
          <div>
            <!-- Header: Avatar, Name, Title, Self Badge -->
            <div class="flex items-start gap-3.5">
              <div class="relative w-14 h-14 rounded-xl bg-gradient-to-tr from-indigo-500 via-cyan-400 to-teal-400 p-0.5 shrink-0 shadow-md">
                <img src="${escapeTeacherHtml(c)}" alt="${escapeTeacherHtml(e.fullName)}" class="w-full h-full object-cover rounded-[10px] bg-slate-950" onerror="this.src='https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(e.username||"t")}'" />
                <span class="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-slate-950" title="Aktiv H\u0259mkar"></span>
              </div>
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <h4 class="text-sm font-extrabold text-white truncate leading-snug group-hover:text-cyan-300 transition">
                    ${escapeTeacherHtml(e.fullName)}
                  </h4>
                  ${r?'<span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">Siz</span>':""}
                </div>
                <p class="text-xs text-indigo-300 font-semibold truncate mt-0.5">${escapeTeacherHtml(e.title||"Akademik Mentor")}</p>
                <p class="text-[11px] text-slate-400 truncate mt-0.5"><i class="fa-solid fa-building-columns text-[10px] text-slate-500 mr-1"></i>${escapeTeacherHtml(e.university||"Universitet")}</p>
              </div>
            </div>

            <!-- Department / Faculty -->
            ${e.department||e.faculty?`
              <div class="mt-3 text-[11px] text-slate-400 bg-slate-950/60 p-2 rounded-lg border border-slate-800/80 flex items-center gap-2">
                <i class="fa-solid fa-microscope text-indigo-400 text-xs shrink-0"></i>
                <span class="truncate">${escapeTeacherHtml(e.department||e.faculty)}</span>
              </div>
            `:""}

            <!-- Bio snippet -->
            <p class="mt-2.5 text-xs text-slate-300 leading-relaxed line-clamp-2">
              ${escapeTeacherHtml(e.bio||"Bioinformatika v\u0259 molekulyar elml\u0259r \xFCzr\u0259 klubun akademik mentoru.")}
            </p>

            <!-- Specialties pills -->
            <div class="flex flex-wrap gap-1 mt-3">
              ${d.slice(0,3).map(m=>`
                <span class="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-[10px] font-medium">
                  ${escapeTeacherHtml(m)}
                </span>
              `).join("")}
              ${d.length>3?`<span class="px-1.5 py-0.5 rounded-md bg-slate-800 text-slate-400 text-[10px]">+${d.length-3}</span>`:""}
            </div>
          </div>

          <!-- Actions: BioMeet Call & Email & Profile -->
          <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-1.5">
              ${e.email?`
                <a href="mailto:${escapeTeacherHtml(e.email)}" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition" title="E-po\xE7t g\xF6nd\u0259r">
                  <i class="fa-solid fa-envelope text-indigo-400"></i> <span class="hidden sm:inline">E-po\xE7t</span>
                </a>
              `:""}
              ${e.phone?`
                <a href="https://wa.me/${escapeTeacherHtml((e.phone||"").replace(/[^0-9]/g,""))}" target="_blank" rel="noopener" class="px-2.5 py-1.5 rounded-lg bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-800/60 text-xs font-semibold flex items-center gap-1.5 transition" title="WhatsApp il\u0259 \u0259laq\u0259">
                  <i class="fa-brands fa-whatsapp text-emerald-400"></i>
                </a>
              `:""}
            </div>

            <button onclick="BioMeetEngine.openScheduleModalFromPortal('teacher', true)" class="px-3 py-1.5 rounded-lg bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold text-xs flex items-center gap-1.5 shadow transition active:scale-95" title="Birg\u0259 BioMeet G\xF6r\xFC\u015F\xFC T\u0259\u015Fkil Et">
              <i class="fa-solid fa-video text-[10px]"></i> <span>BioMeet</span>
            </button>
          </div>
        </div>
      `}).join("")},filterColleagues(t){this.renderColleaguesRoster(t,this.colleagueUniFilter)},filterColleaguesByUni(t){this.colleagueUniFilter=t;const o=document.getElementById("colleagueFilterBtn-all"),n=document.getElementById("colleagueFilterBtn-WCU"),a=document.getElementById("colleagueFilterBtn-BDU"),s=document.getElementById("colleagueFilterBtn-Other");[o,n,a,s].forEach(l=>{l&&(l.className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-400 hover:text-white transition whitespace-nowrap")});const i={all:o,WCU:n,BDU:a,Dig\u0259r:s};i[t]&&(i[t].className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-cyan-300 bg-cyan-500/20 transition whitespace-nowrap"),this.renderColleaguesRoster(this.colleagueSearchQuery,t)},filterStudents(t=""){this.renderStudentsRoster(t)},renderStudentsRoster(t=""){const o=document.getElementById("teacherStudentsRosterTableBody");if(!o)return;const n=typeof getClubData=="function"?getClubData():{},a=window.CMSS&&window.CMSS.store&&typeof window.CMSS.store.getCanonicalCollections=="function"?window.CMSS.store.getCanonicalCollections():null;let s=a?[...a.activeMembers]:(n.members||[]).filter(e=>e&&(e.status==="Aktiv"||e.status==="T\u0259sdiql\u0259ndi"));s.sort((e,r)=>formatPublicStudentName(e.fullName).localeCompare(formatPublicStudentName(r.fullName),"az"));const i=document.getElementById("teacherRosterCountBadge");if(i&&(i.innerText=`${s.length} \xDCzv`),t.trim()!==""){const e=t.toLowerCase().trim();s=s.filter(r=>formatPublicStudentName(r.fullName).toLowerCase().includes(e)||String(r.faculty||"").toLowerCase().includes(e)||String(r.major||"").toLowerCase().includes(e)||String(r.course||"").toLowerCase().includes(e))}if(s.length===0){o.innerHTML='<tr><td colspan="4" class="text-center py-6 text-slate-400">Axtar\u0131\u015Fa uy\u011Fun aktiv CMSS \xFCzv\xFC tap\u0131lmad\u0131.</td></tr>';return}const l=Array.isArray(n.tasks)?n.tasks:[];o.innerHTML=s.map((e,r)=>{const c=formatPublicStudentName(e.fullName),d=c.split(" ").map(u=>u[0]||"").slice(0,2).join("").toUpperCase(),m=String(e.username||"").toLowerCase().replace(/^@/,"").trim(),p=l.filter(u=>{if(!u||!u.assignedTo||u.assignedTo==="all")return!1;const f=String(u.assignedTo).toLowerCase().replace(/^@/,"").trim(),y=String(u.assignedToUsername||"").toLowerCase().replace(/^@/,"").trim();return f===String(e.id||"").toLowerCase()||m&&(f===m||y===m)}).length,g=e.track==="trek_a"?'<span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/35 text-[9px] font-bold">Trek A</span>':e.track==="trek_b"?'<span class="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/35 text-[9px] font-bold">Trek B</span>':"",h=e.lastProfileEditedAt?`<span class="text-[10px] text-cyan-300 font-mono">Yenil\u0259ndi: ${escapeTeacherHtml(new Date(e.lastProfileEditedAt).toLocaleDateString("az-AZ"))}</span>`:"";return`
        <tr class="border-b border-slate-800/70 hover:bg-slate-900/60 transition text-xs">
          <td class="py-2.5 px-4 font-mono text-slate-400 w-16">#${r+1}</td>
          <td class="py-2.5 px-4">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-xl bg-teal-950/80 border border-teal-500/35 flex items-center justify-center text-teal-300 text-xs shrink-0 font-bold overflow-hidden">
                ${e.photo?`<img src="${escapeTeacherHtml(e.photo)}" alt="${escapeTeacherHtml(c)}" class="w-full h-full object-cover" />`:escapeTeacherHtml(d||"\xDC")}
              </div>
              <div class="min-w-0">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="font-bold text-slate-100 text-sm truncate">${escapeTeacherHtml(c)}</span>
                  ${g}
                </div>
                <div class="flex items-center gap-2 flex-wrap">
                  ${p>0?`<span class="text-[10px] text-amber-300 font-semibold">${p} f\u0259rdi tap\u015F\u0131r\u0131q t\u0259yin edilib</span>`:""}
                  ${h}
                </div>
              </div>
            </div>
          </td>
          <td class="py-2.5 px-4 text-slate-300">
            <div class="font-semibold text-white truncate max-w-[240px]" title="${escapeTeacherHtml(e.faculty||"")}">${escapeTeacherHtml(e.faculty||"CMSS")}</div>
            <div class="text-[11px] text-teal-300 truncate max-w-[240px]">${escapeTeacherHtml(e.major||"Bioinformatika")}${e.course?" | "+escapeTeacherHtml(e.course):""}</div>
          </td>
          <td class="py-2.5 px-4 text-right">
            <button onclick="TeacherPortal.openAssignTaskModal('${escapeTeacherHtml(e.id)}')"
              class="px-3 py-1.5 rounded-xl bg-teal-600/20 hover:bg-teal-500 text-teal-300 hover:text-slate-950 border border-teal-500/40 text-[11px] font-bold inline-flex items-center gap-1.5 transition"
              title="Bu t\u0259l\u0259b\u0259y\u0259 ayr\u0131ca f\u0259rdi tap\u015F\u0131r\u0131q ver">
              <i class="fa-solid fa-plus text-[10px]"></i> <span>F\u0259rdi Tap\u015F\u0131r\u0131q Ver</span>
            </button>
          </td>
        </tr>
      `}).join("")},openEditProfileModal(){const t=typeof isPresidentLoggedIn=="function"&&isPresidentLoggedIn(),o=this.getActiveTeacher();if(!o&&!t){typeof showToast=="function"&&showToast("M\xFC\u0259llim profilini redakt\u0259 etm\u0259k \xFC\xE7\xFCn z\u0259hm\u0259t olmasa hesab\u0131n\u0131za daxil olun.","warning"),typeof openTeacherLoginModal=="function"&&openTeacherLoginModal();return}const n=o||typeof getClubData=="function"&&getClubData().teachers?.[0]||null;if(!n)return;const a=document.getElementById("editTeacherProfileModal");if(!a)return;const s=document.getElementById("editTeacherTitle"),i=document.getElementById("editTeacherUniversity"),l=document.getElementById("editTeacherUniversityCustom"),e=document.getElementById("editTeacherUniCustomWrap"),r=document.getElementById("editTeacherSpecialties"),c=document.getElementById("editTeacherBio"),d=document.getElementById("editTeacherOrcid");s&&(s.value=n.title||""),i&&(["Q\u0259rbi Kaspi Universiteti (WCU)","Bak\u0131 D\xF6vl\u0259t Universiteti (BDU)","Az\u0259rbaycan Tibb Universiteti (ATU)","X\u0259z\u0259r Universiteti","Az\u0259rbaycan D\xF6vl\u0259t Neft v\u0259 S\u0259naye Universiteti (ADNSU)","ADA Universiteti","Bak\u0131 M\xFCh\u0259ndislik Universiteti (BMU)","Bak\u0131 Ali Neft M\u0259kt\u0259bi (BANM)","Frans\u0131z-Az\u0259rbaycan Universiteti (UFAZ)","Az\u0259rbaycan D\xF6vl\u0259t \u0130qtisad Universiteti (UNEC)","ETN Molekulyar Biologiya \u0130nstitutu","AR ETN Genetik Ehtiyatlar \u0130nstitutu","Cambridge University (MRC LMB)"].includes(n.university)?(i.value=n.university,e&&e.classList.add("hidden")):n.university?(i.value="Dig\u0259r",l&&(l.value=n.university),e&&e.classList.remove("hidden")):(i.value="Q\u0259rbi Kaspi Universiteti (WCU)",e&&e.classList.add("hidden"))),r&&(r.value=Array.isArray(n.specialties)?n.specialties.join(", "):n.specialties||""),c&&(c.value=n.bio||""),d&&(d.value=n.orcid||""),a.classList.remove("hidden")},closeEditProfileModal(){const t=document.getElementById("editTeacherProfileModal");t&&t.classList.add("hidden")},saveTeacherProfile(t){t&&t.preventDefault();const o=this.getActiveTeacher();if(!o)return;const n=typeof getClubData=="function"?getClubData():null;if(!n)return;const a=(n.teachers||[]).findIndex(b=>b.id===o.id);if(a===-1)return;const s=(document.getElementById("editTeacherTitle")?.value||"").trim();let i=(document.getElementById("editTeacherUniversity")?.value||"").trim();if(i==="Dig\u0259r"){const b=(document.getElementById("editTeacherUniversityCustom")?.value||"").trim();b&&(i=b)}const l=(document.getElementById("editTeacherSpecialties")?.value||"").trim(),e=(document.getElementById("editTeacherBio")?.value||"").trim(),r=(document.getElementById("editTeacherOrcid")?.value||"").trim(),c=typeof window.normalizeOptionalUrl=="function"?window.normalizeOptionalUrl(r):r,d=l?l.split(",").map(b=>b.trim()).filter(Boolean):n.teachers[a].specialties||["Bioinformatika"],m=n.teachers[a],p=typeof ClubSecurity<"u"?ClubSecurity.sanitizeText(s):s,g=typeof ClubSecurity<"u"?ClubSecurity.sanitizeText(i):i,h=typeof ClubSecurity<"u"?ClubSecurity.sanitizeText(e):e,u=typeof ClubSecurity<"u"?ClubSecurity.sanitizeText(c):c,f=[];(m.title||"")!==p&&f.push("Elmi Titul"),(m.university||"")!==g&&f.push("Universitet"),JSON.stringify(m.specialties||[])!==JSON.stringify(d)&&f.push("\u0130xtisas Sah\u0259l\u0259ri"),(m.bio||"")!==h&&f.push("Bioqrafiya"),(m.orcid||"")!==u&&f.push("ORCID / Link"),f.length===0&&f.push("Profil m\u0259lumatlar\u0131");const y=new Date().toISOString();n.teachers[a].title=p,n.teachers[a].university=g,n.teachers[a].specialties=d,n.teachers[a].bio=h,n.teachers[a].orcid=u,n.teachers[a].lastProfileEditedAt=y;const x=(n.teacherApplications||[]).findIndex(b=>b.teacherId===o.id||b.id===o.id);x!==-1&&(n.teacherApplications[x].title=n.teachers[a].title,n.teacherApplications[x].university=n.teachers[a].university,n.teacherApplications[x].specialties=n.teachers[a].specialties,n.teacherApplications[x].bio=n.teachers[a].bio,n.teacherApplications[x].orcid=n.teachers[a].orcid,n.teacherApplications[x].lastProfileEditedAt=y);const v="evt-teacher-"+Date.now()+"-"+Math.random().toString(36).slice(2,6);if(typeof window.recordProfileChangeLog=="function"&&window.recordProfileChangeLog(n,{eventId:v,timestamp:Date.now(),actorRole:"teacher",actorName:n.teachers[a].fullName,actorUsername:n.teachers[a].username||"",actionLabel:"M\xFC\u0259llim \xF6z profilini yenil\u0259di",changedFields:f}),typeof saveClubData=="function"&&saveClubData(n),typeof window.publishCloudSyncEvent=="function"){const b={...n.teachers[a],photo:"",password:""};window.publishCloudSyncEvent({eventId:v,action:"TEACHER_PROFILE_UPDATED",teacherId:n.teachers[a].id,username:n.teachers[a].username||"",teacher:b,actorRole:"teacher",actorName:n.teachers[a].fullName,actorUsername:n.teachers[a].username||"",actionLabel:"M\xFC\u0259llim \xF6z profilini yenil\u0259di",changedFields:f})}this.closeEditProfileModal(),this.renderHeader(n.teachers[a]),this.renderColleaguesRoster(),this.renderLiveUpdatesFeed(),typeof window.refreshAllVisiblePortals=="function"?window.refreshAllVisiblePortals("teacher_profile_updated"):(window.PresidentPortal&&(PresidentPortal.renderTeachersAccountsTable&&PresidentPortal.renderTeachersAccountsTable(),PresidentPortal.renderProfileChangeLog&&PresidentPortal.renderProfileChangeLog()),window.MembersPortal&&typeof MembersPortal.renderTeachersDirectory=="function"&&MembersPortal.renderTeachersDirectory()),typeof showToast=="function"&&showToast("M\xFC\u0259llim profil m\u0259lumatlar\u0131 u\u011Furla yenil\u0259ndi v\u0259 b\xFCt\xFCn panell\u0259r\u0259 canl\u0131 sinxronla\u015Fd\u0131r\u0131ld\u0131!","success")}};window.TeacherPortal=TeacherPortal;
