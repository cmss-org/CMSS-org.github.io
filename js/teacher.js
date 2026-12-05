function escapeTeacherHtml(t){return t?String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}function formatPublicStudentName(t){if(!t)return"Klub \xDCzv\xFC";const s=String(t).replace(/\s*\([^)]*\)\s*/g," ").replace(/\s+/g," ").trim(),i=s.split(" ").filter(Boolean);return i.length>=2?`${i[0]} ${i[1]}`:s||"Klub \xDCzv\xFC"}const TeacherPortal={currentFilter:"all",colleagueSearchQuery:"",colleagueUniFilter:"all",getActiveTeacher(){if(typeof getActiveTeacher=="function")return getActiveTeacher();const t=localStorage.getItem("wcu_active_teacher_id");if(!t)return null;const s=typeof getClubData=="function"?getClubData():null;return!s||!Array.isArray(s.teachers)?null:s.teachers.find(i=>i.id===t||i.username===t)||null},renderTeacherDashboard(){const t=typeof isPresidentLoggedIn=="function"&&isPresidentLoggedIn(),s=this.getActiveTeacher(),i=document.getElementById("teacherLoginGateway"),n=document.getElementById("teacherActiveDashboard");if(!s&&!t)i&&i.classList.remove("hidden"),n&&n.classList.add("hidden");else{i&&i.classList.add("hidden"),n&&n.classList.remove("hidden");const l=s||{id:"pres-teacher-preview",fullName:"S\xFCleyman Hac\u0131zad\u0259 (S\u0259dr N\u0259zar\u0259ti)",title:"Klub S\u0259dri & B\xF6y\xFCk Laborant (ETN Molekulyar Biologiya \u0130nstitutu)",academicDegree:"T\u0259sis\xE7i & R\u0259hb\u0259r",university:"Western Caspian University & ETN Molekulyar Biologiya \u0130nstitutu",department:"T\u0259bi\u0259t Elml\u0259ri v\u0259 Hesablama Struktur Biologiyas\u0131",email:"suleyman.hacizade.232bioing@wcu.edu.az | suleyman.hacizade1@gmail.com",phone:"+994 70 550 69 07",username:"suleimanhajizadeh",status:"Aktiv",officeLocation:"Komp\xFCter v\u0259 Bio-laboratoriya m\u0259rk\u0259zi",consultationHours:"H\u0259ft\u0259i\xE7i: 10:00 - 18:00",bio:"Klub S\u0259drinin akademik t\u0259dris v\u0259 mentorluq n\u0259zar\u0259t rejimi.",specialties:["Bioinformatika","Struktur Biologiyas\u0131","Genom Analizi"]};this.renderHeader(l)}this.renderMetrics(),this.renderAssignedTasks(),this.renderSubmissions(this.currentFilter),this.renderAnnouncements(),this.renderColleaguesRoster(),this.renderStudentsRoster(),window.BioMeetEngine&&typeof window.BioMeetEngine.renderPortalMeetings=="function"&&window.BioMeetEngine.renderPortalMeetings("teacher")},async openAssignTaskModal(t="all"){const s=typeof isPresidentLoggedIn=="function"&&isPresidentLoggedIn();if(!this.getActiveTeacher()&&!s){typeof showToast=="function"&&showToast("Tap\u015F\u0131r\u0131q t\u0259yin etm\u0259k \xFC\xE7\xFCn m\xFC\u0259llim hesab\u0131n\u0131za daxil olun.","warning"),typeof openTeacherLoginModal=="function"&&openTeacherLoginModal();return}window.CMSS&&window.CMSS.loader&&typeof window.CMSS.loader.load=="function"&&await window.CMSS.loader.load("president").catch(()=>{}),window.PresidentPortal&&typeof window.PresidentPortal.openCreateTaskModal=="function"&&window.PresidentPortal.openCreateTaskModal(t||"all")},async openEditAssignedTaskModal(t){window.CMSS&&window.CMSS.loader&&typeof window.CMSS.loader.load=="function"&&await window.CMSS.loader.load("president").catch(()=>{}),window.PresidentPortal&&typeof window.PresidentPortal.openEditTaskModal=="function"&&window.PresidentPortal.openEditTaskModal(t)},async deleteAssignedTask(t){window.CMSS&&window.CMSS.loader&&typeof window.CMSS.loader.load=="function"&&await window.CMSS.loader.load("president").catch(()=>{}),window.PresidentPortal&&typeof window.PresidentPortal.deleteTask=="function"&&window.PresidentPortal.deleteTask(t)},renderAssignedTasks(){const t=document.getElementById("teacherAssignedTasksContainer"),s=document.getElementById("teacherAssignedTasksCountBadge");if(!t)return;const i=typeof getClubData=="function"?getClubData():{},n=Array.isArray(i.tasks)?i.tasks:[];if(s&&(s.innerText=`${n.length} Tap\u015F\u0131r\u0131q`),n.length===0){t.innerHTML=`
        <div class="col-span-full py-10 text-center text-slate-400 bg-slate-900/40 rounded-2xl border border-slate-800 space-y-2">
          <i class="fa-solid fa-flask-vial text-3xl text-slate-600 block"></i>
          <p class="font-bold text-slate-300 text-xs sm:text-sm">H\u0259l\u0259 he\xE7 bir tap\u015F\u0131r\u0131q t\u0259yin edilm\u0259yib.</p>
          <p class="text-[11px] text-slate-500 max-w-md mx-auto">Yuxar\u0131dak\u0131 <strong>"Yeni Tap\u015F\u0131r\u0131q T\u0259yin Et"</strong> d\xFCym\u0259si v\u0259 ya a\u015Fa\u011F\u0131dak\u0131 t\u0259l\u0259b\u0259 siyah\u0131s\u0131ndan h\u0259r bir t\u0259l\u0259b\u0259y\u0259 ayr\u0131ca f\u0259rdi tap\u015F\u0131r\u0131q g\xF6nd\u0259r\u0259 bil\u0259rsiniz.</p>
        </div>
      `;return}t.innerHTML=n.map(l=>{const a=l.assignedTo&&l.assignedTo!=="all",r=a?formatPublicStudentName(l.assignedToName||"Se\xE7ilmi\u015F T\u0259l\u0259b\u0259"):"B\xFCt\xFCn CMSS \xDCzvl\u0259ri",e=Array.isArray(l.submissions)?l.submissions:[],o=e.filter(d=>d.status==="Qiym\u0259tl\u0259ndirildi").length,c=e.length-o;return`
        <div class="glass-panel p-5 rounded-2xl border ${a?"border-amber-500/40 bg-gradient-to-br from-slate-900 via-amber-950/15 to-slate-900":"border-slate-800 bg-slate-900/70"} hover:border-indigo-500/40 transition flex flex-col justify-between space-y-3.5">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${a?"bg-amber-500/15 text-amber-300 border-amber-500/40":"bg-teal-500/15 text-teal-300 border-teal-500/40"}">
                ${a?`\u{1F3AF} F\u0259rdi: ${escapeTeacherHtml(r)}`:"\u{1F310} B\xFCt\xFCn T\u0259l\u0259b\u0259l\u0259r"}
              </span>
              <span class="text-[10px] font-mono text-slate-400">
                <i class="fa-regular fa-clock text-amber-400 mr-1"></i>${escapeTeacherHtml(l.deadline||"N\xF6vb\u0259ti d\u0259rs\u0259d\u0259k")}
              </span>
            </div>
            <div>
              <h4 class="text-sm font-extrabold text-white leading-snug line-clamp-2">${escapeTeacherHtml(l.title)}</h4>
              <p class="text-[11px] text-slate-400 line-clamp-2 mt-1 leading-relaxed">${escapeTeacherHtml(l.summary||"")}</p>
            </div>
            <div class="flex items-center justify-between text-[11px] text-slate-400 bg-slate-950/70 px-3 py-2 rounded-xl border border-slate-800/80">
              <span><i class="fa-solid fa-paper-plane text-cyan-400 mr-1"></i> ${e.length} t\u0259hvil</span>
              <span class="${c>0?"text-amber-300 font-bold":"text-slate-500"}">${c} g\xF6zl\u0259yir</span>
              <span class="text-emerald-300 font-bold">${o} qiym\u0259tli</span>
            </div>
          </div>
          <div class="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs">
            <span class="text-[10px] text-slate-400 truncate">${escapeTeacherHtml(l.assignedBy||"Akademik Mentor")}</span>
            <div class="flex items-center gap-1.5 shrink-0">
              <button onclick="TeacherPortal.openEditAssignedTaskModal('${escapeTeacherHtml(l.id)}')" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-bold transition" title="Tap\u015F\u0131r\u0131\u011F\u0131 Redakt\u0259 Et">
                <i class="fa-solid fa-pen-to-square text-indigo-400"></i>
              </button>
              <button onclick="TeacherPortal.deleteAssignedTask('${escapeTeacherHtml(l.id)}')" class="px-2.5 py-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800/60 text-[11px] font-bold transition" title="Tap\u015F\u0131r\u0131\u011F\u0131 Sil">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
          </div>
        </div>
      `}).join("")},renderHeader(t){const s=document.getElementById("teacherActiveName"),i=document.getElementById("teacherActiveTitle"),n=document.getElementById("teacherActiveMeta"),l=document.getElementById("teacherActiveStatus"),a=document.getElementById("teacherActiveAvatar"),r=document.getElementById("teacherActiveBio"),e=document.getElementById("teacherActiveUniversity"),o=document.getElementById("teacherActiveSpecialties"),c=document.getElementById("teacherSpecialtiesContainer");if(s&&(s.innerText=t.fullName||"M\xFC\u0259llim / Mentor"),i&&(i.innerText=t.title||"Akademik Mentor"),n&&(n.innerText=`${t.university||"Universitet"} \u2022 ${t.department||"Akademik Kafedra"} \u2022 @${t.username||"muellim"}`),l&&(l.className="px-2.5 py-0.5 rounded-full text-[10px] font-bold border "+(t.status==="Aktiv"?"bg-emerald-500/20 text-emerald-300 border-emerald-500/30":"bg-amber-500/20 text-amber-300 border-amber-500/30"),l.innerText=t.status==="Aktiv"?"Aktiv Mentor":t.status),a&&(t.photo?a.src=t.photo:a.src=`https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(t.username||"teacher")}`),r&&(r.innerText=t.bio||"Bioinformatika sah\u0259sind\u0259 t\u0259l\u0259b\u0259l\u0259r\u0259 elmi d\u0259st\u0259k v\u0259 akademik r\u0259hb\u0259rlik g\xF6st\u0259rir."),e&&(e.innerText=t.university||"Universitet qeyd edilm\u0259yib"),o){const d=Array.isArray(t.specialties)?t.specialties.join(", "):t.specialties||"Bioinformatika";o.innerText=d}if(c){const d=Array.isArray(t.specialties)?t.specialties:["Bioinformatika","Genom Analizi"];c.innerHTML=d.map(m=>`
        <span class="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-xs font-semibold">
          <i class="fa-solid fa-dna mr-1 text-indigo-400"></i> ${escapeTeacherHtml(m)}
        </span>
      `).join("")}},renderMetrics(){const t=typeof getClubData=="function"?getClubData():{},s=window.CMSS&&window.CMSS.store&&typeof window.CMSS.store.getCanonicalCollections=="function"?window.CMSS.store.getCanonicalCollections():null,i=s?s.activeMembers:(t.members||[]).filter(u=>u.status==="Aktiv"||u.status==="T\u0259sdiql\u0259ndi"),n=t.tasks||[],l=t.teacherAnnouncements||[];let a=0,r=0,e=0;n.forEach(u=>{(u.submissions||[]).forEach(g=>{a++,g.status==="Qiym\u0259tl\u0259ndirildi"?e++:r++})});const o=document.getElementById("teacherMetricTeachers"),c=document.getElementById("teacherMetricStudents"),d=document.getElementById("teacherMetricPending"),m=document.getElementById("teacherMetricGraded"),p=document.getElementById("teacherMetricTasks"),f=document.getElementById("teacherMetricAnnouncements"),h=(t.teachers||[]).filter(u=>u.status==="Aktiv"||u.status==="T\u0259sdiql\u0259ndi");o&&(o.innerText=h.length||4),c&&(c.innerText=i.length),d&&(d.innerText=r),m&&(m.innerText=e),p&&(p.innerText=n.length),f&&(f.innerText=l.length)},renderSubmissions(t="all"){this.currentFilter=t;const s=document.getElementById("teacherSubmissionsContainer");if(!s)return;const n=(typeof getClubData=="function"?getClubData():{}).tasks||[];let l=[];if(n.forEach(a=>{(a.submissions||[]).forEach(r=>{l.push({taskId:a.id,taskTitle:a.title,taskCategory:a.category,taskDifficulty:a.difficulty,taskAssignedTo:a.assignedTo||"all",...r})})}),t==="pending"?l=l.filter(a=>a.status!=="Qiym\u0259tl\u0259ndirildi"):t==="graded"&&(l=l.filter(a=>a.status==="Qiym\u0259tl\u0259ndirildi")),l.sort((a,r)=>new Date(r.submittedAt||0)-new Date(a.submittedAt||0)),l.length===0){s.innerHTML=`
        <div class="col-span-full py-12 text-center text-slate-400 bg-slate-900/40 rounded-2xl border border-slate-800">
          <i class="fa-solid fa-clipboard-check text-4xl text-slate-600 mb-3 block"></i>
          <p class="font-bold text-slate-300">Bu kateqoriyada yoxlan\u0131lacaq t\u0259l\u0259b\u0259 h\u0259lli yoxdur.</p>
          <p class="text-xs text-slate-500 mt-1">T\u0259l\u0259b\u0259l\u0259r tap\u015F\u0131r\u0131qlar\u0131 t\u0259qdim etdikc\u0259 burada d\u0259rhal canl\u0131 olaraq g\xF6r\xFCn\u0259c\u0259kdir.</p>
        </div>
      `;return}s.innerHTML=l.map((a,r)=>{const e=a.status==="Qiym\u0259tl\u0259ndirildi",o=e?`<span class="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-black">
             <i class="fa-solid fa-star text-emerald-400 mr-1"></i> ${a.grade||100} / 100 bal
           </span>`:`<span class="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold animate-pulse">
             <i class="fa-solid fa-hourglass-half text-amber-400 mr-1"></i> Yoxlama G\xF6zl\u0259yir
           </span>`,c=a.taskAssignedTo&&a.taskAssignedTo!=="all";return`
        <div class="glass-panel p-5 rounded-2xl border ${c?"border-amber-500/35 hover:border-amber-400/60":"border-slate-800 hover:border-indigo-500/40"} transition space-y-4 bg-slate-900/70">
          <div class="flex items-start justify-between gap-3">
            <div>
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[10px] font-bold uppercase tracking-wider text-teal-400 px-2 py-0.5 rounded bg-teal-950/80 border border-teal-800/80">
                  ${escapeTeacherHtml(a.taskCategory||"Bioinformatika")}
                </span>
                ${c?'<span class="text-[10px] font-bold text-amber-300 px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/40"><i class="fa-solid fa-bullseye mr-1"></i>F\u0259rdi Tap\u015F\u0131r\u0131q</span>':""}
              </div>
              <h4 class="text-sm sm:text-base font-bold text-white mt-1.5 leading-snug">
                ${escapeTeacherHtml(a.taskTitle)}
              </h4>
            </div>
            <div>${o}</div>
          </div>

          <!-- Student Info -->
          <div class="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80">
            <div class="w-9 h-9 rounded-lg bg-indigo-950/80 border border-indigo-700/50 flex items-center justify-center text-indigo-300 font-bold text-xs shrink-0">
              <i class="fa-solid fa-user-graduate"></i>
            </div>
            <div class="min-w-0 flex-1">
              <div class="text-xs font-bold text-white truncate">${escapeTeacherHtml(formatPublicStudentName(a.studentName))}</div>
              <div class="text-[11px] text-slate-400 truncate">Klub \xDCzv\xFC</div>
            </div>
            <div class="text-right text-[10px] text-slate-500 shrink-0 font-mono">
              ${a.submittedAt?a.submittedAt.split("T")[0]:a.submissionDate||"Yeni"}
            </div>
          </div>

          <!-- Student Solution Preview -->
          <div class="space-y-1.5">
            <span class="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5">
              <i class="fa-solid fa-code text-cyan-400"></i> T\u0259l\u0259b\u0259nin T\u0259qdim Etdiyi Kod / Cavab:
            </span>
            ${a.solutionUrl?`
              <div class="pb-1.5 flex items-center justify-between gap-2">
                <span class="text-[11px] text-slate-400">T\u0259qdim olunmu\u015F H\u0259ll Linki:</span>
                <a href="${escapeTeacherHtml(a.solutionUrl)}" target="_blank" rel="noopener noreferrer" class="text-teal-400 hover:text-teal-300 font-mono text-[11px] underline flex items-center gap-1 font-bold">
                  <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i> Linki A\xE7
                </a>
              </div>
            `:""}
            ${a.attachedDocName||a.attachedVideoUrl?`
              <div class="flex items-center gap-2 flex-wrap text-[11px] pb-1">
                ${a.attachedDocName?`<span class="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300"><i class="fa-solid fa-paperclip text-teal-400 mr-1"></i>${escapeTeacherHtml(a.attachedDocName)}</span>`:""}
                ${a.attachedVideoUrl?`<a href="${escapeTeacherHtml(a.attachedVideoUrl)}" target="_blank" rel="noopener noreferrer" class="px-2 py-0.5 rounded bg-rose-950/60 border border-rose-700/50 text-rose-300 hover:text-white"><i class="fa-solid fa-video mr-1"></i>Video \u0130zah</a>`:""}
              </div>
            `:""}
            <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 max-h-32 overflow-y-auto whitespace-pre-wrap leading-relaxed select-text">
              ${escapeTeacherHtml(a.solutionCode||a.answer||a.notes||(a.solutionUrl?"H\u0259ll yuxar\u0131dak\u0131 link vasit\u0259sil\u0259 t\u0259qdim edilib.":"H\u0259ll m\u0259tni daxil edilm\u0259yib."))}
            </div>
          </div>

          ${e&&a.feedback?`
            <!-- Existing Teacher Feedback -->
            <div class="p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/30 space-y-1">
              <div class="flex items-center justify-between text-[11px] font-bold text-indigo-300">
                <span><i class="fa-solid fa-comment-dots mr-1"></i> M\xFC\u0259llim R\u0259yi:</span>
                <span class="text-slate-400 font-normal">${escapeTeacherHtml(a.reviewedBy||"M\xFC\u0259llim")}</span>
              </div>
              <p class="text-xs text-slate-200 leading-relaxed">${escapeTeacherHtml(a.feedback)}</p>
            </div>
          `:""}

          <!-- Action Button -->
          <div class="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
            <span class="text-[11px] text-slate-400">
              ${e?'<i class="fa-solid fa-check-double text-emerald-400 mr-1"></i> Yoxlan\u0131l\u0131b':'<i class="fa-solid fa-clock text-amber-400 mr-1"></i> R\u0259y verilm\u0259lidir'}
            </span>
            <button onclick="TeacherPortal.openGradeModal('${escapeTeacherHtml(a.taskId)}', '${escapeTeacherHtml(a.id)}')" class="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-bold text-xs shadow-md flex items-center gap-1.5 transition">
              <i class="fa-solid fa-pen-to-square text-xs"></i> ${e?"R\u0259yi Yenil\u0259 / Bal D\u0259yi\u015F":"Yoxla v\u0259 R\u0259y Yaz"}
            </button>
          </div>
        </div>
      `}).join("")},openGradeModal(t,s){const i=typeof isPresidentLoggedIn=="function"&&isPresidentLoggedIn();if(!this.getActiveTeacher()&&!i){typeof showToast=="function"&&showToast("T\u0259l\u0259b\u0259 h\u0259llini qiym\u0259tl\u0259ndirm\u0259k \xFC\xE7\xFCn z\u0259hm\u0259t olmasa m\xFC\u0259llim hesab\u0131n\u0131za daxil olun.","warning"),typeof openTeacherLoginModal=="function"&&openTeacherLoginModal();return}const a=((typeof getClubData=="function"?getClubData():{}).tasks||[]).find(u=>u.id===t);if(!a)return;const r=(a.submissions||[]).find(u=>u.id===s);if(!r)return;const e=document.getElementById("gradeSubmissionModal");if(!e)return;const o=document.getElementById("gradeModalTaskTitle"),c=document.getElementById("gradeModalStudent"),d=document.getElementById("gradeModalCode"),m=document.getElementById("gradeModalInputScore"),p=document.getElementById("gradeModalInputFeedback"),f=document.getElementById("gradeModalTaskId"),h=document.getElementById("gradeModalSubmissionId");if(o&&(o.innerText=a.title),c&&(c.innerText=formatPublicStudentName(r.studentName)),d){const u=r.solutionCode||r.answer||r.notes||"",g=[];r.solutionUrl&&g.push(`\u{1F517} H\u0259ll Linki: ${r.solutionUrl}`),r.attachedDocName&&g.push(`\u{1F4CE} S\u0259n\u0259d: ${r.attachedDocName}`),r.attachedVideoUrl&&g.push(`\u{1F3AC} Video: ${r.attachedVideoUrl}`),u&&g.push(u),d.innerText=g.length?g.join(`

`):"H\u0259ll m\u0259tni daxil edilm\u0259yib."}m&&(m.value=r.grade!==void 0&&r.grade!==null&&r.grade!==""?r.grade:""),p&&(p.value=r.feedback||""),f&&(f.value=t),h&&(h.value=s),e.classList.remove("hidden")},closeGradeModal(){const t=document.getElementById("gradeSubmissionModal");t&&t.classList.add("hidden")},submitGrade(t){t&&t.preventDefault();const s=document.getElementById("gradeModalTaskId")?.value,i=document.getElementById("gradeModalSubmissionId")?.value,n=parseInt(document.getElementById("gradeModalInputScore")?.value,10),l=(document.getElementById("gradeModalInputFeedback")?.value||"").trim();if(isNaN(n)||n<0||n>100){typeof showToast=="function"&&showToast("Z\u0259hm\u0259t olmasa 0 il\u0259 100 aras\u0131nda d\xFCzg\xFCn bal daxil edin.","error");return}const a=typeof getClubData=="function"?getClubData():null;if(!a)return;const r=(a.tasks||[]).find(d=>d.id===s);if(!r)return;const e=(r.submissions||[]).find(d=>d.id===i);if(!e)return;const o=this.getActiveTeacher()||{fullName:"Klub M\xFC\u0259llimi"},c=typeof ClubSecurity<"u"&&ClubSecurity.sanitizeText?ClubSecurity.sanitizeText(l):l.replace(/[<>]/g,"");e.grade=n,e.feedback=c,e.reviewedBy=o.fullName,e.reviewedAt=new Date().toISOString(),e.status="Qiym\u0259tl\u0259ndirildi",typeof saveClubData=="function"&&saveClubData(a),window.SyncEngine&&window.SyncEngine.broadcast("SUBMISSION_GRADED",{taskId:s,submissionId:i,submission:e,grade:n,feedback:c,teacherName:o.fullName,status:"Qiym\u0259tl\u0259ndirildi"}),typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({action:"SUBMISSION_GRADED",taskId:s,submissionId:i,submission:e,grade:n,feedback:c,teacherName:o.fullName,reviewedAt:e.reviewedAt,status:"Qiym\u0259tl\u0259ndirildi",actorRole:"teacher",actorName:o.fullName,actorUsername:o.username||""}),this.closeGradeModal(),window.PresidentPortal&&window.PresidentPortal.renderAcademicSupervision&&window.PresidentPortal.renderAcademicSupervision(),window.MembersPortal&&window.MembersPortal.renderTasks&&window.MembersPortal.renderTasks(),this.renderMetrics(),this.renderAssignedTasks(),this.renderSubmissions(this.currentFilter),typeof showToast=="function"&&showToast(`T\u0259l\u0259b\u0259 ${e.studentName} \xFC\xE7\xFCn qiym\u0259tl\u0259ndirm\u0259 (${n}/100) v\u0259 r\u0259y u\u011Furla yadda saxlan\u0131ld\u0131!`,"success")},renderAnnouncements(){const t=document.getElementById("teacherAnnouncementsContainer");if(!t)return;const i=(typeof getClubData=="function"?getClubData():{}).teacherAnnouncements||[];if(i.length===0){t.innerHTML=`
        <div class="col-span-full py-8 text-center text-slate-400 bg-slate-900/40 rounded-2xl border border-slate-800">
          <i class="fa-solid fa-bullhorn text-3xl text-slate-600 mb-2 block"></i>
          <p class="text-xs font-semibold text-slate-300">H\u0259l\u0259 he\xE7 bir m\xFC\u0259llim elan\u0131 v\u0259 ya sillabus resursu d\u0259rc edilm\u0259yib.</p>
          <button onclick="TeacherPortal.openCreateAnnouncementModal()" class="mt-3 px-3 py-1.5 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold hover:bg-indigo-500/30 transition">
            <i class="fa-solid fa-plus mr-1"></i> \u0130lk Elan\u0131 Payla\u015F
          </button>
        </div>
      `;return}t.innerHTML=i.map(n=>`
        <div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-indigo-500/40 transition space-y-3">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-800/60">
                ${escapeTeacherHtml(n.category||"M\xFC\u0259llim M\u0259sl\u0259h\u0259ti")}
              </span>
              <h4 class="text-sm font-bold text-white mt-1.5">${escapeTeacherHtml(n.title)}</h4>
            </div>
            <button onclick="TeacherPortal.deleteAnnouncement('${n.id}')" class="text-slate-500 hover:text-rose-400 p-1 text-xs transition" title="Elan\u0131 Sil">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>

          <p class="text-xs text-slate-300 leading-relaxed">${escapeTeacherHtml(n.content)}</p>

          <div class="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div class="text-slate-400">
              <i class="fa-solid fa-chalkboard-user text-indigo-400 mr-1"></i> ${escapeTeacherHtml(n.teacherName||"M\xFC\u0259llim")}
            </div>
            ${n.resourceLink?`
              <a href="${escapeTeacherHtml(n.resourceLink)}" target="_blank" rel="noopener" class="text-teal-400 hover:text-teal-300 font-bold flex items-center gap-1">
                <i class="fa-solid fa-up-right-from-square text-[10px]"></i> ${escapeTeacherHtml(n.resourceLabel||"Resursa Ke\xE7")}
              </a>
            `:""}
          </div>
        </div>
      `).join("")},openCreateAnnouncementModal(){const t=typeof isPresidentLoggedIn=="function"&&isPresidentLoggedIn();if(!this.getActiveTeacher()&&!t){typeof showToast=="function"&&showToast("M\xFC\u0259llim elan\u0131 payla\u015Fmaq \xFC\xE7\xFCn z\u0259hm\u0259t olmasa hesab\u0131n\u0131za daxil olun.","warning"),typeof openTeacherLoginModal=="function"&&openTeacherLoginModal();return}const i=document.getElementById("teacherAnnouncementModal");if(i){const n=document.getElementById("teacherAnnouncementForm");n&&n.reset(),i.classList.remove("hidden")}},closeCreateAnnouncementModal(){const t=document.getElementById("teacherAnnouncementModal");t&&t.classList.add("hidden")},submitAnnouncement(t){t&&t.preventDefault();const s=(document.getElementById("teachAnnTitle")?.value||"").trim(),i=document.getElementById("teachAnnCategory")?.value||"Akademik M\u0259sl\u0259h\u0259t",n=(document.getElementById("teachAnnContent")?.value||"").trim(),l=(document.getElementById("teachAnnLink")?.value||"").trim(),a=(document.getElementById("teachAnnLabel")?.value||"").trim()||"Elmi M\u0259nb\u0259";if(!s||!n){typeof showToast=="function"&&showToast("Z\u0259hm\u0259t olmasa elan\u0131n ba\u015Fl\u0131\u011F\u0131n\u0131 v\u0259 m\u0259zmununu doldurun.","error");return}const r=this.getActiveTeacher()||{fullName:"M\xFC\u0259llim / Mentor"},e=typeof getClubData=="function"?getClubData():null;if(!e)return;e.teacherAnnouncements=e.teacherAnnouncements||[];const o={id:"teach-ann-"+Date.now(),teacherId:r.id||"teacher-sefanya",teacherName:r.fullName,teacherTitle:r.title||"Akademik Mentor",title:typeof ClubSecurity<"u"?ClubSecurity.sanitizeText(s):s,category:i,content:typeof ClubSecurity<"u"?ClubSecurity.sanitizeText(n):n,resourceLink:l,resourceLabel:a,createdAt:new Date().toISOString().split("T")[0],badge:"Yeni"};e.teacherAnnouncements.unshift(o),typeof saveClubData=="function"&&saveClubData(e),typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({action:"ADD_TEACHER_ANNOUNCEMENT",announcement:o,actorRole:"teacher",actorName:r.fullName,actorUsername:r.username||""}),window.CMSS&&window.CMSS.sync&&window.CMSS.sync.hasServerApi&&window.CMSS.sync.hasServerApi()&&fetch("/api/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"ADD_TEACHER_ANNOUNCEMENT",announcement:o})}).catch(()=>{}),this.closeCreateAnnouncementModal(),this.renderMetrics(),this.renderAnnouncements(),typeof showToast=="function"&&showToast("M\xFC\u0259llim elan\u0131 u\u011Furla d\u0259rc edildi v\u0259 t\u0259l\u0259b\u0259l\u0259r\u0259 \xE7atd\u0131r\u0131ld\u0131!","success")},deleteAnnouncement(t){if(!confirm("Bu elan\u0131 silm\u0259k ist\u0259diyinizd\u0259n \u0259minsiniz?"))return;const s=typeof getClubData=="function"?getClubData():null;s&&(s.teacherAnnouncements=(s.teacherAnnouncements||[]).filter(i=>i.id!==t),typeof saveClubData=="function"&&saveClubData(s),typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({action:"DELETE_TEACHER_ANNOUNCEMENT",announcementId:t}),window.CMSS&&window.CMSS.sync&&window.CMSS.sync.hasServerApi&&window.CMSS.sync.hasServerApi()&&fetch("/api/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"DELETE_TEACHER_ANNOUNCEMENT",announcementId:t})}).catch(()=>{}),this.renderMetrics(),this.renderAnnouncements(),typeof showToast=="function"&&showToast("Elan silindi.","info"))},renderColleaguesRoster(t=this.colleagueSearchQuery,s=this.colleagueUniFilter){this.colleagueSearchQuery=(t||"").trim().toLowerCase(),this.colleagueUniFilter=s||"all";const i=document.getElementById("teacherColleaguesContainer"),n=document.getElementById("teacherColleaguesCountBadge");if(!i)return;const l=typeof getClubData=="function"?getClubData():{},a=this.getActiveTeacher();let r=(l.teachers||[]).filter(e=>e.status==="Aktiv"||e.status==="T\u0259sdiql\u0259ndi");if(Array.isArray(l.teacherApplications)&&l.teacherApplications.forEach(e=>{(e.status==="Aktiv"||e.status==="T\u0259sdiql\u0259ndi")&&!r.some(o=>o.id===e.teacherId||o.id===e.id||o.username&&e.username&&o.username.toLowerCase()===e.username.toLowerCase())&&r.push({id:e.teacherId||e.id,fullName:e.fullName,title:e.title||"M\xFC\u0259llim / Akademik Mentor",academicDegree:e.academicDegree||"M\xFC\u0259llim",university:e.university||"Universitet",faculty:e.faculty||"",department:e.department||e.faculty||"Kafedra",email:e.email,phone:e.phone,username:e.username,photo:e.photo||`https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(e.username||e.fullName||"teacher")}`,specialties:e.specialties||["Bioinformatika"],bio:e.bio||"",status:"Aktiv"})}),n&&(n.innerText=`${r.length} M\xFC\u0259llim`),this.colleagueUniFilter!=="all"&&(r=r.filter(e=>{const o=((e.university||"")+" "+(e.faculty||"")).toUpperCase();return this.colleagueUniFilter==="WCU"?o.includes("WCU")||o.includes("Q\u018FRB\u0130 KASP\u0130")||o.includes("WESTERN CASPIAN"):this.colleagueUniFilter==="BDU"?o.includes("BDU")||o.includes("BAKI D\xD6VL\u018FT")||o.includes("BAKU STATE"):this.colleagueUniFilter==="Dig\u0259r"?!o.includes("WCU")&&!o.includes("Q\u018FRB\u0130 KASP\u0130")&&!o.includes("WESTERN CASPIAN")&&!o.includes("BDU")&&!o.includes("BAKI D\xD6VL\u018FT")&&!o.includes("BAKU STATE"):!0})),this.colleagueSearchQuery){const e=this.colleagueSearchQuery.replace(/^@/,"").trim(),o=d=>(d||"").toLowerCase().replace(/ə/g,"e").replace(/ı/g,"i").replace(/ö/g,"o").replace(/ü/g,"u").replace(/ç/g,"c").replace(/ş/g,"s").replace(/ğ/g,"g"),c=o(e);r=r.filter(d=>{const m=(d.fullName||"").toLowerCase(),p=(d.username||"").toLowerCase(),f=(d.university||"").toLowerCase(),h=(d.title||"").toLowerCase(),u=(d.department||d.faculty||"").toLowerCase(),g=Array.isArray(d.specialties)?d.specialties.join(" ").toLowerCase():(d.specialties||"").toLowerCase(),b=(d.email||"").toLowerCase();return m.includes(e)||p.includes(e)||f.includes(e)||h.includes(e)||u.includes(e)||g.includes(e)||b.includes(e)?!0:o(`${m} ${p} ${f} ${h} ${u} ${g} ${b}`).includes(c)})}if(r.length===0){i.innerHTML=`
        <div class="col-span-full py-10 text-center text-slate-400 bg-slate-900/40 rounded-2xl border border-slate-800">
          <i class="fa-solid fa-user-slash text-3xl text-slate-600 mb-2 block"></i>
          <p class="font-bold text-slate-300">Axtar\u0131\u015Fa uy\u011Fun m\xFC\u0259llim v\u0259 ya mentor tap\u0131lmad\u0131.</p>
          <p class="text-xs text-slate-500 mt-1">Axtar\u0131\u015F s\xF6z\xFCn\xFC d\u0259yi\u015Fin v\u0259 ya filtri "Ham\u0131s\u0131" se\xE7in.</p>
        </div>
      `;return}i.innerHTML=r.map(e=>{const o=a&&(e.id===a.id||e.username&&a.username&&e.username.toLowerCase()===a.username.toLowerCase()),c=e.photo||`https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(e.username||e.fullName||"teacher")}`,d=Array.isArray(e.specialties)?e.specialties:e.specialties?[e.specialties]:["Bioinformatika"];return`
        <div class="glass-panel p-5 rounded-2xl border ${o?"border-cyan-500/50 bg-slate-900/90 ring-1 ring-cyan-500/30":"border-slate-800 bg-slate-900/70 hover:border-indigo-500/40"} transition flex flex-col justify-between space-y-4 shadow-lg group">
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
                  ${o?'<span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">Siz</span>':""}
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
      `}).join("")},filterColleagues(t){this.renderColleaguesRoster(t,this.colleagueUniFilter)},filterColleaguesByUni(t){this.colleagueUniFilter=t;const s=document.getElementById("colleagueFilterBtn-all"),i=document.getElementById("colleagueFilterBtn-WCU"),n=document.getElementById("colleagueFilterBtn-BDU"),l=document.getElementById("colleagueFilterBtn-Other");[s,i,n,l].forEach(r=>{r&&(r.className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-400 hover:text-white transition whitespace-nowrap")});const a={all:s,WCU:i,BDU:n,Dig\u0259r:l};a[t]&&(a[t].className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-cyan-300 bg-cyan-500/20 transition whitespace-nowrap"),this.renderColleaguesRoster(this.colleagueSearchQuery,t)},filterStudents(t=""){this.renderStudentsRoster(t)},renderStudentsRoster(t=""){const s=document.getElementById("teacherStudentsRosterTableBody");if(!s)return;const i=typeof getClubData=="function"?getClubData():{},n=window.CMSS&&window.CMSS.store&&typeof window.CMSS.store.getCanonicalCollections=="function"?window.CMSS.store.getCanonicalCollections():null;let l=n?[...n.activeMembers]:(i.members||[]).filter(e=>e&&(e.status==="Aktiv"||e.status==="T\u0259sdiql\u0259ndi"));l.sort((e,o)=>formatPublicStudentName(e.fullName).localeCompare(formatPublicStudentName(o.fullName),"az"));const a=document.getElementById("teacherRosterCountBadge");if(a&&(a.innerText=`${l.length} \xDCzv`),t.trim()!==""){const e=t.toLowerCase().trim();l=l.filter(o=>formatPublicStudentName(o.fullName).toLowerCase().includes(e))}if(l.length===0){s.innerHTML='<tr><td colspan="3" class="text-center py-6 text-slate-400">Axtar\u0131\u015Fa uy\u011Fun aktiv CMSS \xFCzv\xFC tap\u0131lmad\u0131.</td></tr>';return}const r=Array.isArray(i.tasks)?i.tasks:[];s.innerHTML=l.map((e,o)=>{const c=formatPublicStudentName(e.fullName),d=c.split(" ").map(f=>f[0]||"").slice(0,2).join("").toUpperCase(),m=String(e.username||"").toLowerCase().replace(/^@/,"").trim(),p=r.filter(f=>{if(!f||!f.assignedTo||f.assignedTo==="all")return!1;const h=String(f.assignedTo).toLowerCase().replace(/^@/,"").trim(),u=String(f.assignedToUsername||"").toLowerCase().replace(/^@/,"").trim();return h===String(e.id||"").toLowerCase()||m&&(h===m||u===m)}).length;return`
        <tr class="border-b border-slate-800/70 hover:bg-slate-900/60 transition text-xs">
          <td class="py-2.5 px-4 font-mono text-slate-400 w-16">#${o+1}</td>
          <td class="py-2.5 px-4">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-xl bg-teal-950/80 border border-teal-500/35 flex items-center justify-center text-teal-300 text-xs shrink-0 font-bold">
                ${escapeTeacherHtml(d||"\xDC")}
              </div>
              <div class="min-w-0">
                <div class="font-bold text-slate-100 text-sm truncate">${escapeTeacherHtml(c)}</div>
                ${p>0?`<span class="text-[10px] text-amber-300 font-semibold">\u{1F3AF} ${p} f\u0259rdi tap\u015F\u0131r\u0131q t\u0259yin edilib</span>`:""}
              </div>
            </div>
          </td>
          <td class="py-2.5 px-4 text-right">
            <button onclick="TeacherPortal.openAssignTaskModal('${escapeTeacherHtml(e.id)}')"
              class="px-3 py-1.5 rounded-xl bg-teal-600/20 hover:bg-teal-500 text-teal-300 hover:text-slate-950 border border-teal-500/40 text-[11px] font-bold inline-flex items-center gap-1.5 transition"
              title="Bu t\u0259l\u0259b\u0259y\u0259 ayr\u0131ca f\u0259rdi tap\u015F\u0131r\u0131q ver">
              <i class="fa-solid fa-plus text-[10px]"></i> <span>F\u0259rdi Tap\u015F\u0131r\u0131q Ver</span>
            </button>
          </td>
        </tr>
      `}).join("")},openEditProfileModal(){const t=typeof isPresidentLoggedIn=="function"&&isPresidentLoggedIn(),s=this.getActiveTeacher();if(!s&&!t){typeof showToast=="function"&&showToast("M\xFC\u0259llim profilini redakt\u0259 etm\u0259k \xFC\xE7\xFCn z\u0259hm\u0259t olmasa hesab\u0131n\u0131za daxil olun.","warning"),typeof openTeacherLoginModal=="function"&&openTeacherLoginModal();return}const i=s||typeof getClubData=="function"&&getClubData().teachers?.[0]||null;if(!i)return;const n=document.getElementById("editTeacherProfileModal");if(!n)return;const l=document.getElementById("editTeacherTitle"),a=document.getElementById("editTeacherUniversity"),r=document.getElementById("editTeacherUniversityCustom"),e=document.getElementById("editTeacherUniCustomWrap"),o=document.getElementById("editTeacherSpecialties"),c=document.getElementById("editTeacherBio"),d=document.getElementById("editTeacherOrcid");l&&(l.value=i.title||""),a&&(["Q\u0259rbi Kaspi Universiteti (WCU)","Bak\u0131 D\xF6vl\u0259t Universiteti (BDU)","Az\u0259rbaycan Tibb Universiteti (ATU)","X\u0259z\u0259r Universiteti","Az\u0259rbaycan D\xF6vl\u0259t Neft v\u0259 S\u0259naye Universiteti (ADNSU)","ADA Universiteti","Bak\u0131 M\xFCh\u0259ndislik Universiteti (BMU)","Bak\u0131 Ali Neft M\u0259kt\u0259bi (BANM)","Frans\u0131z-Az\u0259rbaycan Universiteti (UFAZ)","Az\u0259rbaycan D\xF6vl\u0259t \u0130qtisad Universiteti (UNEC)","ETN Molekulyar Biologiya \u0130nstitutu","AR ETN Genetik Ehtiyatlar \u0130nstitutu","Cambridge University (MRC LMB)"].includes(i.university)?(a.value=i.university,e&&e.classList.add("hidden")):i.university?(a.value="Dig\u0259r",r&&(r.value=i.university),e&&e.classList.remove("hidden")):(a.value="Q\u0259rbi Kaspi Universiteti (WCU)",e&&e.classList.add("hidden"))),o&&(o.value=Array.isArray(i.specialties)?i.specialties.join(", "):i.specialties||""),c&&(c.value=i.bio||""),d&&(d.value=i.orcid||""),n.classList.remove("hidden")},closeEditProfileModal(){const t=document.getElementById("editTeacherProfileModal");t&&t.classList.add("hidden")},saveTeacherProfile(t){t&&t.preventDefault();const s=this.getActiveTeacher();if(!s)return;const i=typeof getClubData=="function"?getClubData():null;if(!i)return;const n=(i.teachers||[]).findIndex(x=>x.id===s.id);if(n===-1)return;const l=(document.getElementById("editTeacherTitle")?.value||"").trim();let a=(document.getElementById("editTeacherUniversity")?.value||"").trim();if(a==="Dig\u0259r"){const x=(document.getElementById("editTeacherUniversityCustom")?.value||"").trim();x&&(a=x)}const r=(document.getElementById("editTeacherSpecialties")?.value||"").trim(),e=(document.getElementById("editTeacherBio")?.value||"").trim(),o=(document.getElementById("editTeacherOrcid")?.value||"").trim(),c=r?r.split(",").map(x=>x.trim()).filter(Boolean):i.teachers[n].specialties||["Bioinformatika"],d=i.teachers[n],m=typeof ClubSecurity<"u"?ClubSecurity.sanitizeText(l):l,p=typeof ClubSecurity<"u"?ClubSecurity.sanitizeText(a):a,f=typeof ClubSecurity<"u"?ClubSecurity.sanitizeText(e):e,h=typeof ClubSecurity<"u"?ClubSecurity.sanitizeText(o):o,u=[];(d.title||"")!==m&&u.push("Elmi Titul"),(d.university||"")!==p&&u.push("Universitet"),JSON.stringify(d.specialties||[])!==JSON.stringify(c)&&u.push("\u0130xtisas Sah\u0259l\u0259ri"),(d.bio||"")!==f&&u.push("Bioqrafiya"),(d.orcid||"")!==h&&u.push("ORCID / Link"),u.length===0&&u.push("Profil m\u0259lumatlar\u0131");const g=new Date().toISOString();i.teachers[n].title=m,i.teachers[n].university=p,i.teachers[n].specialties=c,i.teachers[n].bio=f,i.teachers[n].orcid=h,i.teachers[n].lastProfileEditedAt=g;const b=(i.teacherApplications||[]).findIndex(x=>x.teacherId===s.id||x.id===s.id);b!==-1&&(i.teacherApplications[b].title=i.teachers[n].title,i.teacherApplications[b].university=i.teachers[n].university,i.teacherApplications[b].specialties=i.teachers[n].specialties,i.teacherApplications[b].bio=i.teachers[n].bio,i.teacherApplications[b].orcid=i.teachers[n].orcid,i.teacherApplications[b].lastProfileEditedAt=g);const y="evt-teacher-"+Date.now()+"-"+Math.random().toString(36).slice(2,6);typeof window.recordProfileChangeLog=="function"&&window.recordProfileChangeLog(i,{eventId:y,timestamp:Date.now(),actorRole:"teacher",actorName:i.teachers[n].fullName,actorUsername:i.teachers[n].username||"",actionLabel:"M\xFC\u0259llim \xF6z profilini yenil\u0259di",changedFields:u}),typeof saveClubData=="function"&&saveClubData(i),typeof window.publishCloudSyncEvent=="function"&&window.publishCloudSyncEvent({eventId:y,action:"TEACHER_PROFILE_UPDATED",teacherId:i.teachers[n].id,username:i.teachers[n].username||"",teacher:{...i.teachers[n],photo:""},actorRole:"teacher",actorName:i.teachers[n].fullName,actorUsername:i.teachers[n].username||"",actionLabel:"M\xFC\u0259llim \xF6z profilini yenil\u0259di",changedFields:u}),this.closeEditProfileModal(),this.renderHeader(i.teachers[n]),this.renderColleaguesRoster(),window.PresidentPortal&&(PresidentPortal.renderTeachersAccountsTable&&PresidentPortal.renderTeachersAccountsTable(),PresidentPortal.renderProfileChangeLog&&PresidentPortal.renderProfileChangeLog()),window.MembersPortal&&typeof MembersPortal.renderTeachersDirectory=="function"&&MembersPortal.renderTeachersDirectory(),typeof showToast=="function"&&showToast("M\xFC\u0259llim profil m\u0259lumatlar\u0131 u\u011Furla yenil\u0259ndi v\u0259 S\u0259dr panelin\u0259 canl\u0131 sinxronla\u015Fd\u0131r\u0131ld\u0131!","success")}};window.TeacherPortal=TeacherPortal;
