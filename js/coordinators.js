(function(s){"use strict";const o=[];function r(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function d(t){const a=String(t||"").trim();return a&&/^(https?:\/\/|mailto:)/i.test(a)?a:""}function b(t){return t==="media"?{badgeBg:"bg-purple-500/20 text-purple-300 border-purple-500/40",ring:"from-purple-600 via-indigo-500 to-teal-400",icon:"fa-bullhorn text-purple-400"}:t==="operations"?{badgeBg:"bg-amber-500/15 text-amber-300 border-amber-500/40",ring:"from-amber-500 via-teal-400 to-emerald-400",icon:"fa-diagram-project text-amber-400"}:{badgeBg:"bg-teal-500/20 text-teal-300 border-teal-500/40",ring:"from-teal-500 via-cyan-400 to-emerald-400",icon:"fa-microscope text-teal-400"}}const u={_initialized:!1,currentFilter:"all",init(){this._initialized=!0,this.renderCoordinators()},setFilter(t="all"){this.currentFilter=t||"all",document.querySelectorAll(".coord-filter-btn").forEach(i=>{const l=i.getAttribute("data-coord-filter")===this.currentFilter;i.classList.toggle("bg-teal-500",l),i.classList.toggle("text-slate-950",l),i.classList.toggle("shadow-md",l),i.classList.toggle("bg-slate-800",!l),i.classList.toggle("text-slate-300",!l)}),this.renderCoordinators()},getList(){const t=Array.isArray(s.CMSS_COORDINATORS)?s.CMSS_COORDINATORS:o;return this.currentFilter==="all"?t:t.filter(a=>a&&a.category===this.currentFilter)},renderEmptyState(t){const a=this.currentFilter==="all"||this.currentFilter==="science",i=this.currentFilter==="all"||this.currentFilter==="media";t.innerHTML=`
        <div class="col-span-full space-y-6">
          <!-- Official Preparation Banner -->
          <div class="glass-panel p-6 sm:p-8 rounded-3xl border border-amber-500/35 bg-gradient-to-r from-amber-950/40 via-slate-900/90 to-slate-900 shadow-xl">
            <div class="flex flex-col md:flex-row md:items-center gap-5">
              <div class="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0 shadow-lg">
                <i class="fa-solid fa-sitemap text-2xl text-amber-300"></i>
              </div>
              <div class="space-y-1.5 flex-1">
                <div class="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 text-[10px] font-extrabold uppercase tracking-widest">
                  <span class="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span> R\u0259smi Profil B\xF6lm\u0259si Haz\u0131rlan\u0131r
                </div>
                <h3 class="text-lg sm:text-xl font-extrabold text-white">
                  Koordinator Hey\u0259ti M\u0259lumatlar\u0131 Tezlikl\u0259 D\u0259rc Olunacaq
                </h3>
                <p class="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
                  CarboxMol Scientific Society (CMSS) idar\u0259etm\u0259 v\u0259 elmi koordinasiya hey\u0259tinin \xFCzvl\u0259ri, m\u0259suliyy\u0259t sah\u0259l\u0259ri, akademik m\u0259nsubiyy\u0259tl\u0259ri v\u0259 \u0259laq\u0259 m\u0259lumatlar\u0131 r\u0259smi t\u0259sdiqd\u0259n d\u0259rhal sonra bu b\xF6lm\u0259d\u0259 t\u0259qdim edil\u0259c\u0259kdir.
                </p>
              </div>
            </div>
          </div>

          <!-- Official Institutional Coordination Tracks (Zero Placeholder Names) -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${a?`
              <div class="glass-panel p-6 rounded-3xl border border-teal-500/30 hover:border-teal-400/50 transition space-y-4 bg-gradient-to-b from-slate-900/90 to-slate-950/90">
                <div class="flex items-start justify-between gap-3">
                  <div class="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-teal-300 text-lg shrink-0">
                    <i class="fa-solid fa-microscope"></i>
                  </div>
                  <span class="px-2.5 py-1 rounded-full bg-teal-950/80 border border-teal-800/60 text-teal-300 text-[10px] font-bold uppercase tracking-wider">
                    Elmi \u0130stiqam\u0259t
                  </span>
                </div>
                <div class="space-y-1.5">
                  <h4 class="text-base sm:text-lg font-extrabold text-white">Elm v\u0259 T\u0259dris Koordinasiyas\u0131</h4>
                  <p class="text-xs text-slate-300 leading-relaxed">
                    C\u0259miyy\u0259tin akademik t\u0259dris x\u0259ttinin, elmi seminarlar\u0131n, laboratoriya tap\u015F\u0131r\u0131qlar\u0131n\u0131n v\u0259 t\u0259dqiqat qruplar\u0131n\u0131n koordinasiyas\u0131na cavabdeh istiqam\u0259t.
                  </p>
                </div>
                <ul class="space-y-2 text-xs text-slate-300 pt-2 border-t border-slate-800/80">
                  <li class="flex items-start gap-2">
                    <i class="fa-solid fa-check text-teal-400 mt-0.5 text-[11px]"></i>
                    <span>BioMeet canl\u0131 d\u0259rsl\u0259ri, elmi seminarlar v\u0259 Journal Club proqramlar\u0131n\u0131n t\u0259\u015Fkili</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <i class="fa-solid fa-check text-teal-400 mt-0.5 text-[11px]"></i>
                    <span>Akademik m\xFC\u0259lliml\u0259r, mentorlar v\u0259 t\u0259l\u0259b\u0259 t\u0259dqiqat qruplar\u0131 aras\u0131nda elmi \u0259laq\u0259l\u0259ndirm\u0259</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <i class="fa-solid fa-check text-teal-400 mt-0.5 text-[11px]"></i>
                    <span>Hesablama struktur biologiyas\u0131, genomika v\u0259 bioinformatika layih\u0259l\u0259rinin izl\u0259nm\u0259si</span>
                  </li>
                </ul>
                <div class="pt-3 border-t border-slate-800/80">
                  <button onclick="openCoordinatorLoginModal('science')"
                    class="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg transition">
                    <i class="fa-solid fa-right-to-bracket"></i> <span>Elm Koordinatoru Panelin\u0259 Giri\u015F</span>
                  </button>
                </div>
              </div>
            `:""}

            ${i?`
              <div class="glass-panel p-6 rounded-3xl border border-purple-500/30 hover:border-purple-500/40 transition space-y-4 bg-gradient-to-b from-slate-900/90 to-slate-950/90">
                <div class="flex items-start justify-between gap-3">
                  <div class="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300 text-lg shrink-0">
                    <i class="fa-solid fa-bullhorn"></i>
                  </div>
                  <span class="px-2.5 py-1 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 text-[10px] font-bold uppercase tracking-wider">
                    Media \u0130stiqam\u0259ti
                  </span>
                </div>
                <div class="space-y-1.5">
                  <h4 class="text-base sm:text-lg font-extrabold text-white">Media v\u0259 Kommunikasiya Koordinasiyas\u0131</h4>
                  <p class="text-xs text-slate-300 leading-relaxed">
                    C\u0259miyy\u0259tin r\u0259q\u0259msal media t\u0259msil\xE7iliyi, elmi kommunikasiyas\u0131, vizual identikliyi v\u0259 universitetl\u0259raras\u0131 ictimai \u0259laq\u0259l\u0259rin\u0259 cavabdeh istiqam\u0259t.
                  </p>
                </div>
                <ul class="space-y-2 text-xs text-slate-300 pt-2 border-t border-slate-800/80">
                  <li class="flex items-start gap-2">
                    <i class="fa-solid fa-check text-purple-400 mt-0.5 text-[11px]"></i>
                    <span>Elmi t\u0259dbir, seminar v\u0259 n\u0259tic\u0259l\u0259rin vizual afi\u015Fa v\u0259 r\u0259q\u0259msal burax\u0131l\u0131\u015Flar\u0131n\u0131n haz\u0131rlanmas\u0131</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <i class="fa-solid fa-check text-purple-400 mt-0.5 text-[11px]"></i>
                    <span>R\u0259smi sosial media kanallar\u0131nda elmi maarifl\u0259ndirm\u0259 v\u0259 c\u0259miyy\u0259t x\u0259b\u0259rl\u0259rinin idar\u0259si</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <i class="fa-solid fa-check text-purple-400 mt-0.5 text-[11px]"></i>
                    <span>Universitetl\u0259r, t\u0259l\u0259b\u0259 icmalar\u0131 v\u0259 elmi t\u0259r\u0259fda\u015Flarla kommunikasiya k\xF6rp\xFCs\xFCn\xFCn qurulmas\u0131</span>
                  </li>
                </ul>
                <div class="pt-3 border-t border-slate-800/80">
                  <button onclick="openCoordinatorLoginModal('media')"
                    class="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-500 to-fuchsia-500 hover:from-purple-400 hover:to-fuchsia-400 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg transition">
                    <i class="fa-solid fa-right-to-bracket"></i> <span>Media Koordinatoru Panelin\u0259 Giri\u015F</span>
                  </button>
                </div>
              </div>
            `:""}
          </div>
        </div>
      `},renderCoordinators(){const t=document.getElementById("coordinatorsGrid"),a=document.getElementById("coordinatorsCountBadge");if(!t)return;const i=Array.isArray(s.CMSS_COORDINATORS)?s.CMSS_COORDINATORS:o,l=this.getList();if(a&&(a.innerText=i.length>0?`${i.length} Koordinator`:"Haz\u0131rlan\u0131r"),l.length===0){this.renderEmptyState(t);return}t.innerHTML=l.map(e=>{const c=b(e.category),g=String(e.fullName||"CM").split(/\s+/).filter(Boolean).slice(0,2).map(n=>n[0].toUpperCase()).join(""),p=e.email?`mailto:${encodeURIComponent(e.email)}`:"",x=d(e.linkedin),f=d(e.orcid),m=d(e.github);return`
          <article class="glass-panel p-6 rounded-3xl border border-slate-800 hover:border-teal-500/45 transition duration-300 flex flex-col justify-between space-y-5 bg-gradient-to-b from-slate-900/90 to-slate-950/90 shadow-xl">
            <div class="space-y-4">
              <div class="flex items-start gap-4">
                <div class="w-16 h-16 rounded-2xl bg-gradient-to-tr ${c.ring} p-[2px] shrink-0 shadow-lg overflow-hidden">
                  ${e.photo?`
                    <img src="${r(e.photo)}" alt="${r(e.fullName)}" loading="lazy" decoding="async"
                      class="w-full h-full object-cover object-top rounded-[14px] bg-slate-950" />
                  `:`
                    <div class="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center text-white font-black text-lg">
                      ${r(g)}
                    </div>
                  `}
                </div>
                <div class="min-w-0 flex-1 space-y-1">
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${c.badgeBg}">
                    <i class="fa-solid ${c.icon} text-[9px]"></i> ${r(e.role||"Koordinator")}
                  </span>
                  <h3 class="text-base sm:text-lg font-extrabold text-white leading-snug">
                    ${r(e.fullName)}
                  </h3>
                  ${e.affiliation?`
                    <p class="text-[11px] text-slate-400 flex items-center gap-1.5">
                      <i class="fa-solid fa-building-columns text-teal-400/80 text-[10px] shrink-0"></i>
                      <span>${r(e.affiliation)}</span>
                    </p>
                  `:""}
                </div>
              </div>

              ${e.bio?`
                <p class="text-xs text-slate-300 leading-relaxed">
                  ${r(e.bio)}
                </p>
              `:""}

              ${Array.isArray(e.responsibilities)&&e.responsibilities.length>0?`
                <div class="space-y-1.5 pt-2 border-t border-slate-800/80">
                  <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">M\u0259suliyy\u0259t Sah\u0259l\u0259ri</span>
                  <ul class="space-y-1 text-xs text-slate-300">
                    ${e.responsibilities.map(n=>`
                      <li class="flex items-start gap-2">
                        <i class="fa-solid fa-check text-teal-400 mt-0.5 text-[10px]"></i>
                        <span>${r(n)}</span>
                      </li>
                    `).join("")}
                  </ul>
                </div>
              `:""}

              ${Array.isArray(e.focusAreas)&&e.focusAreas.length>0?`
                <div class="flex flex-wrap gap-1.5 pt-1">
                  ${e.focusAreas.map(n=>`
                    <span class="px-2 py-0.5 rounded-lg bg-slate-900 border border-slate-700/80 text-[10px] text-slate-300 font-medium">
                      ${r(n)}
                    </span>
                  `).join("")}
                </div>
              `:""}
            </div>

            ${p||x||f||m?`
              <div class="pt-3 border-t border-slate-800/80 flex items-center gap-2 flex-wrap text-xs">
                ${p?`<a href="${p}" class="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-teal-300 font-semibold flex items-center gap-1.5 transition"><i class="fa-solid fa-envelope text-[10px]"></i> E-po\xE7t</a>`:""}
                ${x?`<a href="${x}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sky-300 font-semibold flex items-center gap-1.5 transition"><i class="fa-brands fa-linkedin text-[11px]"></i> LinkedIn</a>`:""}
                ${f?`<a href="${f}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-emerald-300 font-semibold flex items-center gap-1.5 transition"><i class="fa-brands fa-orcid text-[11px]"></i> ORCID</a>`:""}
                ${m?`<a href="${m}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold flex items-center gap-1.5 transition"><i class="fa-brands fa-github text-[11px]"></i> GitHub</a>`:""}
              </div>
            `:""}
          </article>
        `}).join("")}};s.CMSS_COORDINATORS=o,s.CoordinatorsEngine=u})(typeof window<"u"?window:globalThis);
