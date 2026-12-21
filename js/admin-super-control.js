(function(e){"use strict";function n(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function f(){return typeof e.isAdminLoggedIn!="function"||!e.isAdminLoggedIn()?(typeof e.showToast=="function"&&e.showToast("Bu \u0259m\u0259liyyat yaln\u0131z Sistem Administratoru (S\xFCleyman Hac\u0131zad\u0259) \xFC\xE7\xFCnd\xFCr.","error"),!1):!0}const v={activeTab:"vault",vaultRoleFilter:"all",vaultSearch:"",revealedIds:new Set,setTab(a){this.activeTab=a||"vault",this.renderAll()},async renderAll(){const a=document.getElementById("adminSuperControlRoot");if(!a)return;if(!f()){a.innerHTML="";return}const t=typeof e.getClubData=="function"?e.getClubData():{},r=e.CMSSCryptoVault,i=!!(r&&r.isUnlocked()),o=Array.isArray(t.coordinators)?t.coordinators:[],c=Array.isArray(t.chairs)?t.chairs:[],l=Array.isArray(t.tasks)?t.tasks:[],p=l.reduce((d,u)=>d+(u&&Array.isArray(u.submissions)?u.submissions.length:0),0),m=(d,u,x,y)=>{const h=this.activeTab===d;return`
          <button type="button" onclick="AdminSuperControl.setTab('${d}')"
            class="px-3.5 py-2 rounded-xl text-xs flex items-center gap-2 transition ${h?"bg-amber-500 text-slate-950 font-extrabold shadow-md":"bg-slate-900 text-slate-300 hover:text-white border border-slate-800 font-bold"}">
            <i class="fa-solid ${x}"></i>
            <span>${u}</span>
            ${y!==void 0?`<span class="px-1.5 py-0.5 rounded-full text-[10px] ${h?"bg-slate-950/20 text-slate-950":"bg-slate-800 text-slate-300"}">${y}</span>`:""}
          </button>
        `};let s="";this.activeTab==="vault"?s=await this._renderVaultTab(t,i):this.activeTab==="coordinators"?s=this._renderCoordinatorsTab(t,o):this.activeTab==="chairs"?s=this._renderChairsManageTab(t,c):this.activeTab==="tasks-grades"?s=this._renderTasksGradesTab(t,l):this.activeTab==="decisions"&&(s=this._renderDecisionsTab(t,o)),a.innerHTML=`
        <div class="glass-panel p-5 sm:p-7 rounded-3xl border border-amber-500/40 bg-gradient-to-br from-slate-950 via-slate-900/95 to-amber-950/20 shadow-2xl space-y-5">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div class="space-y-1">
              <div class="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-[10px] font-extrabold uppercase tracking-widest">
                <i class="fa-solid fa-shield-halved"></i> Ekskl\xFCziv Super Admin M\u0259rk\u0259zi \u2014 Yaln\u0131z S\xFCleyman Hac\u0131zad\u0259
              </div>
              <h3 class="text-lg sm:text-2xl font-black text-white">Tam Sistem \u0130dar\u0259\xE7iliyi v\u0259 \u015Eifr\u0259li M\u0259lumat Seyfi</h3>
              <p class="text-xs text-slate-400">
                B\xFCt\xFCn \xFCzvl\u0259r, m\xFC\u0259lliml\u0259r, koordinatorlar (3 n\u0259f\u0259r), s\u0259drl\u0259r, tap\u015F\u0131r\u0131qlar, qiym\u0259tl\u0259r v\u0259 AES-256-GCM \u015Fifr\u0259li giri\u015F m\u0259lumatlar\u0131 \xFCz\u0259rind\u0259 tam n\u0259zar\u0259t.
              </p>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span class="px-3 py-1.5 rounded-xl text-[11px] font-bold border ${i?"bg-emerald-950/60 border-emerald-500/40 text-emerald-300":"bg-slate-900 border-slate-700 text-amber-300"}">
                <i class="fa-solid ${i?"fa-lock-open":"fa-lock"} mr-1"></i>
                ${i?"Seyf A\xE7\u0131qd\u0131r (RAM)":"Seyf Kilidlidir (AES-256-GCM)"}
              </span>
              ${i?`
                <button type="button" onclick="AdminSuperControl.lockVault()" class="px-3 py-1.5 rounded-xl bg-rose-950/70 hover:bg-rose-900 border border-rose-500/40 text-rose-200 text-[11px] font-bold transition">
                  <i class="fa-solid fa-lock mr-1"></i> Seyfi Kilidl\u0259
                </button>
              `:""}
            </div>
          </div>

          <div class="flex flex-wrap gap-2">
            ${m("vault","\u015Eifr\u0259li M\u0259lumat Seyfi","fa-vault",i?"A\xE7\u0131q":"Kilidli")}
            ${m("coordinators","Koordinatorlar \u015Euras\u0131","fa-sitemap",o.length)}
            ${m("chairs","S\u0259drl\u0259r Paneli \u0130dar\u0259si","fa-user-tie",c.length)}
            ${m("tasks-grades","Tap\u015F\u0131r\u0131qlar v\u0259 Qiym\u0259tl\u0259r","fa-list-check",`${l.length} / ${p}`)}
            ${m("decisions","Kollektiv \u015Eura Q\u0259rarlar\u0131","fa-scale-balanced",(t.councilDecisions||[]).length)}
          </div>

          <div id="adminSuperControlTabContent">${s}</div>
        </div>
      `},async _renderVaultTab(a,t){if(!t)return`
          <div class="p-5 sm:p-6 rounded-2xl bg-slate-950/90 border border-amber-500/30 space-y-4">
            <div class="flex items-start gap-3">
              <div class="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 flex items-center justify-center shrink-0">
                <i class="fa-solid fa-key text-lg"></i>
              </div>
              <div class="space-y-1">
                <h4 class="text-sm sm:text-base font-extrabold text-white">AES-256-GCM + RSA-OAEP-2048 \u015Eifr\u0259li Seyfi A\xE7\u0131n</h4>
                <p class="text-xs text-slate-300 leading-relaxed">
                  \u0130ctimai portal fayllar\u0131nda he\xE7 bir a\xE7\u0131q \u015Fifr\u0259 saxlan\u0131lm\u0131r. B\xFCt\xFCn \xFCzvl\u0259rin, m\xFC\u0259lliml\u0259rin, koordinatorlar\u0131n v\u0259 s\u0259drl\u0259rin de\u015Fifr\u0259l\u0259nmi\u015F login, \u015Fifr\u0259 v\u0259 \u0259laq\u0259 m\u0259lumatlar\u0131n\u0131 g\xF6rm\u0259k \xFC\xE7\xFCn \u015F\u0259xsi m\u0259xfi arxivinizd\u0259ki <strong>Admin Seyf Master A\xE7ar\u0131n\u0131</strong> daxil edin. A\xE7ar he\xE7 vaxt yadda\u015Fa yaz\u0131lm\u0131r, yaln\u0131z aktiv sessiya zaman\u0131 RAM-da saxlan\u0131l\u0131r.
                </p>
              </div>
            </div>
            <form onsubmit="AdminSuperControl.unlockVault(event)" class="flex flex-col sm:flex-row gap-3">
              <input id="adminVaultMasterInput" type="password" required autocomplete="off"
                placeholder="CMSS-VAULT-XXXX-XXXX-XXXX-XXXX"
                class="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono text-xs focus:border-amber-400 outline-none" />
              <button type="submit"
                class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs transition shrink-0">
                <i class="fa-solid fa-unlock-keyhole mr-1.5"></i> Seyfi De\u015Fifr\u0259l\u0259 v\u0259 A\xE7
              </button>
            </form>
          </div>
        `;const i=await e.CMSSCryptoVault.getDecryptedCredentialsMap(a),o=[],c=new Set,l=(s,d,u)=>{if(!u)return;const x=String(u.username||"").toLowerCase().replace(/^@/,"").trim(),y=String(u.email||"").toLowerCase().trim(),h=`${s}::${x||y||u.id}`;if(c.has(h))return;c.add(h);const b=i&&(i.get(String(u.id||"").toLowerCase())||i.get(x)||i.get(y))||null;o.push({id:u.id||h,roleType:s,roleLabel:d,fullName:u.fullName||b&&b.fullName||"Ads\u0131z",username:x||b&&b.username||"",password:b&&b.password||(u.password&&u.password!=="[ENCRYPTED]"?u.password:"Yaln\u0131z h\u0259\u015F (yeni \u015Fifr\u0259 t\u0259yin edil\u0259 bil\u0259r)"),email:u.email||b&&b.email||"",phone:u.phone||b&&b.phone||"",affiliation:u.university||u.faculty||u.affiliation||"",status:u.status||"Aktiv"})};(a.coordinators||[]).forEach(s=>l("coordinator","Koordinator",s)),(a.chairs||[]).forEach(s=>l("chair","S\u0259dr",s)),(a.teachers||[]).forEach(s=>l("teacher","M\xFC\u0259llim",s)),(a.members||[]).forEach(s=>l("member","\xDCzv",s));const p=this.vaultSearch.toLowerCase().trim(),m=o.filter(s=>this.vaultRoleFilter!=="all"&&s.roleType!==this.vaultRoleFilter?!1:p?`${s.fullName} ${s.username} ${s.email} ${s.phone} ${s.affiliation} ${s.roleLabel}`.toLowerCase().includes(p):!0);return`
        <div class="space-y-4">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-2">
              <input type="text" value="${n(this.vaultSearch)}" oninput="AdminSuperControl.setVaultSearch(this.value)"
                placeholder="Ad, @login, e-po\xE7t v\u0259 ya telefon \xFCzr\u0259 axtar..."
                class="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs w-64 focus:border-amber-400 outline-none" />
              <select onchange="AdminSuperControl.setVaultRoleFilter(this.value)"
                class="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 text-xs outline-none">
                <option value="all" ${this.vaultRoleFilter==="all"?"selected":""}>B\xFCt\xFCn Rollar (${o.length})</option>
                <option value="coordinator" ${this.vaultRoleFilter==="coordinator"?"selected":""}>Koordinatorlar</option>
                <option value="chair" ${this.vaultRoleFilter==="chair"?"selected":""}>S\u0259drl\u0259r</option>
                <option value="teacher" ${this.vaultRoleFilter==="teacher"?"selected":""}>M\xFC\u0259lliml\u0259r</option>
                <option value="member" ${this.vaultRoleFilter==="member"?"selected":""}>\xDCzvl\u0259r</option>
              </select>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" onclick="AdminSuperControl.rotateMasterKey()"
                class="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-amber-300 text-[11px] font-bold transition">
                <i class="fa-solid fa-rotate mr-1"></i> Master A\xE7ar\u0131 D\u0259yi\u015F
              </button>
              <button type="button" onclick="AdminSuperControl.downloadEncryptedVault()"
                class="px-3 py-2 rounded-xl bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold transition">
                <i class="fa-solid fa-download mr-1"></i> \u015Eifr\u0259li Seyfi Y\xFCkl\u0259 (.enc.json)
              </button>
            </div>
          </div>

          <div class="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/80 max-h-[520px] overflow-y-auto">
            <table class="w-full text-left text-xs">
              <thead class="sticky top-0 bg-slate-900 text-slate-300 border-b border-slate-800 z-10">
                <tr>
                  <th class="p-3 font-bold">Rol</th>
                  <th class="p-3 font-bold">Ad, Soyad</th>
                  <th class="p-3 font-bold">Login (@username)</th>
                  <th class="p-3 font-bold">De\u015Fifr\u0259l\u0259nmi\u015F \u015Eifr\u0259</th>
                  <th class="p-3 font-bold">E-po\xE7t & Telefon</th>
                  <th class="p-3 font-bold">\u018Fm\u0259liyyat</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800/70 text-slate-200">
                ${m.map(s=>{const d=this.revealedIds.has(s.id);return`
                    <tr class="hover:bg-slate-900/60">
                      <td class="p-3"><span class="px-2 py-0.5 rounded-full border text-[10px] font-bold ${s.roleType==="coordinator"?"bg-purple-500/20 text-purple-300 border-purple-500/40":s.roleType==="teacher"?"bg-indigo-500/20 text-indigo-300 border-indigo-500/40":s.roleType==="chair"?"bg-amber-500/20 text-amber-300 border-amber-500/40":"bg-teal-500/15 text-teal-300 border-teal-500/35"}">${n(s.roleLabel)}</span></td>
                      <td class="p-3 font-bold text-white">${n(s.fullName)}<div class="text-[10px] text-slate-500 font-normal">${n(s.affiliation)}</div></td>
                      <td class="p-3 font-mono text-cyan-300">@${n(s.username)}</td>
                      <td class="p-3 font-mono">
                        <span class="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-200">${d?n(s.password):"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"}</span>
                        <button type="button" onclick="AdminSuperControl.toggleReveal('${n(s.id)}')" class="ml-1.5 text-slate-400 hover:text-white" title="G\xF6st\u0259r/Gizl\u0259t">
                          <i class="fa-regular ${d?"fa-eye-slash":"fa-eye"}"></i>
                        </button>
                      </td>
                      <td class="p-3 text-[11px] text-slate-300">
                        <div>${n(s.email||"\u2014")}</div>
                        <div class="text-slate-500">${n(s.phone||"\u2014")}</div>
                      </td>
                      <td class="p-3">
                        <button type="button" onclick="AdminSuperControl.changeAccountPassword('${n(s.roleType)}','${n(s.id)}','${n(s.username)}','${n(s.fullName)}')"
                          class="px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-[11px] font-bold transition whitespace-nowrap">
                          \u015Eifr\u0259ni D\u0259yi\u015F
                        </button>
                      </td>
                    </tr>
                  `}).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `},_renderCoordinatorsTab(a,t){return`
        <div class="space-y-4">
          <div class="p-4 rounded-2xl bg-slate-950/85 border border-purple-500/30 space-y-3">
            <h4 class="text-sm font-extrabold text-purple-200">Yeni Koordinator \u018Flav\u0259 Et (Koordinatorlar \u015Euras\u0131)</h4>
            <form onsubmit="AdminSuperControl.addCoordinator(event)" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 text-xs">
              <input id="admNewCoordName" type="text" required placeholder="Ad, Soyad" class="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white" />
              <input id="admNewCoordUser" type="text" required placeholder="Login (@username)" class="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono" />
              <input id="admNewCoordEmail" type="email" required placeholder="E-po\xE7t" class="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white" />
              <input id="admNewCoordPass" type="password" placeholder="\u015Eifr\u0259 (m\xF6vcud \xFCzvd\xFCrs\u0259 bo\u015F qala bil\u0259r)" class="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white" />
              <select id="admNewCoordTrack" class="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white">
                <option value="science">Elm v\u0259 T\u0259dris Koordinatoru</option>
                <option value="media">Media v\u0259 Kommunikasiya Koordinatoru</option>
                <option value="operations">T\u0259\u015Fkilat / \u015Eura Koordinatoru</option>
              </select>
              <button type="submit" class="px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-extrabold transition">\u018Flav\u0259 Et</button>
            </form>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            ${t.map(r=>`
              <div class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-2">
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <div class="text-sm font-extrabold text-white">${n(r.fullName)}</div>
                    <div class="text-[11px] font-mono text-cyan-300">@${n(r.username)}</div>
                  </div>
                  <span class="px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 text-[10px] font-bold">${n(r.track||"science")}</span>
                </div>
                <div class="text-xs text-slate-300">${n(r.roleLabel||r.role||"Koordinator")}</div>
                <div class="text-[11px] text-slate-500">${n(r.email||"")} | ${n(r.affiliation||"")}</div>
                <div class="pt-2 border-t border-slate-800 flex items-center justify-end gap-2">
                  ${r.isAdminAuth?'<span class="text-[10px] text-amber-300 font-bold">Yarad\u0131c\u0131 & Sistem \u0130dar\u0259\xE7isi</span>':`
                    <button type="button" onclick="AdminSuperControl.removeCoordinator('${n(r.id)}')" class="px-2.5 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-900 border border-rose-500/40 text-rose-300 text-[11px] font-bold transition">Koordinatorluqdan \xC7\u0131xar</button>
                  `}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `},_renderChairsManageTab(a,t){return`
        <div class="space-y-4">
          <div class="p-4 rounded-2xl bg-slate-950/85 border border-amber-500/30 space-y-3">
            <h4 class="text-sm font-extrabold text-amber-200">S\u0259drl\u0259r Panelin\u0259 Yeni Hesab \u018Flav\u0259 Et</h4>
            <p class="text-xs text-slate-400">Koordinatorlar \u015Euras\u0131n\u0131n konsensus q\u0259rar\u0131 il\u0259 t\u0259yin olunan s\u0259drl\u0259r \xFC\xE7\xFCn \u015Fifr\u0259li giri\u015F hesab\u0131 yarad\u0131n (\u015Fifr\u0259 d\u0259rhal SHA-256 + Admin Seyfind\u0259 \u015Fifr\u0259l\u0259nir).</p>
            <form onsubmit="AdminSuperControl.addChair(event)" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 text-xs">
              <input id="admNewChairName" type="text" required placeholder="Ad, Soyad" class="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white" />
              <input id="admNewChairTitle" type="text" placeholder="V\u0259zif\u0259 (m\u0259s. H\u0259ms\u0259dr)" class="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white" />
              <input id="admNewChairUser" type="text" required placeholder="Login (@username)" class="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono" />
              <input id="admNewChairEmail" type="email" required placeholder="E-po\xE7t" class="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white" />
              <input id="admNewChairPass" type="password" required placeholder="Giri\u015F \u015Fifr\u0259si" class="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white" />
              <button type="submit" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold transition">S\u0259dr \u018Flav\u0259 Et</button>
            </form>
          </div>

          <div class="space-y-2">
            ${t.length===0?`
              <div class="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 text-xs text-slate-400">
                Haz\u0131rda S\u0259drl\u0259r Panelin\u0259 \u0259lav\u0259 edilmi\u015F ayr\u0131ca hesab yoxdur. C\u0259miyy\u0259tin q\u0259rarverici orqan\u0131 Koordinatorlar \u015Euras\u0131d\u0131r (3 koordinator).
              </div>
            `:t.map(r=>`
              <div class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div class="text-sm font-extrabold text-white">${n(r.fullName)} <span class="text-xs font-mono text-cyan-300 ml-1">@${n(r.username)}</span></div>
                  <div class="text-xs text-slate-400">${n(r.title||"S\u0259dr")} | ${n(r.email||"")} | Status: ${n(r.status||"Aktiv")}</div>
                </div>
                <button type="button" onclick="AdminSuperControl.removeChair('${n(r.id)}')" class="px-3 py-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900 border border-rose-500/40 text-rose-300 text-xs font-bold transition">Sil</button>
              </div>
            `).join("")}
          </div>
        </div>
      `},_renderTasksGradesTab(a,t){return`
        <div class="space-y-4">
          <div class="p-4 rounded-2xl bg-slate-950/85 border border-teal-500/30 space-y-2">
            <h4 class="text-sm font-extrabold text-teal-300">B\xFCt\xFCn M\xFC\u0259llim, Koordinator v\u0259 \xDCzv Tap\u015F\u0131r\u0131qlar\u0131 / Qiym\u0259tl\u0259ri \xDCz\u0259rind\u0259 Tam N\u0259zar\u0259t</h4>
            <p class="text-xs text-slate-400">\u0130st\u0259nil\u0259n tap\u015F\u0131r\u0131\u011F\u0131 sil\u0259, ist\u0259nil\u0259n t\u0259l\u0259b\u0259nin h\u0259llini v\u0259 m\xFC\u0259llimin/koordinatorun verdiyi qiym\u0259ti birba\u015Fa d\u0259yi\u015Fdir\u0259 v\u0259 ya sil\u0259 bil\u0259rsiniz.</p>
          </div>
          ${t.length===0?'<div class="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 text-xs text-slate-400">Haz\u0131rda sistemd\u0259 qeyd\u0259 al\u0131nm\u0131\u015F tap\u015F\u0131r\u0131q yoxdur (yuxar\u0131dak\u0131 Tap\u015F\u0131r\u0131qlar b\xF6lm\u0259sind\u0259n yeni tap\u015F\u0131r\u0131q \u0259lav\u0259 ed\u0259 bil\u0259rsiniz).</div>':t.map(r=>{const i=Array.isArray(r.submissions)?r.submissions:[];return`
              <div class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-3">
                <div class="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div class="text-sm font-extrabold text-white">${n(r.title||"Ads\u0131z Tap\u015F\u0131r\u0131q")}</div>
                    <div class="text-[11px] text-slate-400">M\xFC\u0259llif: ${n(r.assignedBy||r.createdBy||"M\xFC\u0259llim / Admin")} | Son tarix: ${n(r.deadline||"G\xF6st\u0259rilm\u0259yib")} | H\u0259ll say\u0131: ${i.length}</div>
                  </div>
                  <button type="button" onclick="AdminSuperControl.deleteAnyTask('${n(r.id)}')" class="px-3 py-1 rounded-lg bg-rose-950/70 hover:bg-rose-900 border border-rose-500/40 text-rose-300 text-xs font-bold transition">Tap\u015F\u0131r\u0131\u011F\u0131 Sil</button>
                </div>
                ${i.length>0?`
                  <div class="space-y-2 pt-2 border-t border-slate-800">
                    ${i.map(o=>`
                      <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div>
                          <span class="font-bold text-white">${n(o.studentName||o.studentUsername||"\xDCzv")}</span>
                          <span class="ml-2 px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-amber-300 font-mono">Qiym\u0259t: ${o.grade!==void 0&&o.grade!==""?n(o.grade):"Yoxdur"}</span>
                          <span class="ml-2 text-slate-400">Status: ${n(o.status||"G\xF6zl\u0259yir")}</span>
                          ${o.feedback?`<div class="text-[11px] text-slate-400 mt-1">R\u0259y: ${n(o.feedback)}</div>`:""}
                        </div>
                        <div class="flex items-center gap-1.5">
                          <button type="button" onclick="AdminSuperControl.overrideGrade('${n(r.id)}','${n(o.id)}')" class="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/40 text-amber-200 text-[11px] font-bold transition">Qiym\u0259ti / R\u0259yi D\u0259yi\u015F</button>
                          <button type="button" onclick="AdminSuperControl.deleteSubmission('${n(r.id)}','${n(o.id)}')" class="px-2.5 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-900 border border-rose-500/40 text-rose-300 text-[11px] font-bold transition">H\u0259lli Sil</button>
                        </div>
                      </div>
                    `).join("")}
                  </div>
                `:""}
              </div>
            `}).join("")}
        </div>
      `},_renderDecisionsTab(a,t){return`
        <div class="space-y-3">
          ${(Array.isArray(a.councilDecisions)?a.councilDecisions:[]).map(i=>`
            <div class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 flex flex-wrap items-start justify-between gap-3">
              <div class="space-y-1">
                <div class="text-sm font-extrabold text-white">${n(i.title)}</div>
                <div class="text-xs text-slate-300">${n(i.summary)}</div>
                <div class="text-[11px] text-slate-500">Status: ${n(i.status)} | Tarix: ${n(i.createdAt||"")}</div>
              </div>
              <button type="button" onclick="AdminSuperControl.deleteDecision('${n(i.id)}')" class="px-3 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-900 border border-rose-500/40 text-rose-300 text-xs font-bold transition">Sil</button>
            </div>
          `).join("")||'<div class="text-xs text-slate-400">Q\u0259rar yoxdur.</div>'}
        </div>
      `},async unlockVault(a){if(a&&a.preventDefault(),!f())return;const t=document.getElementById("adminVaultMasterInput"),r=(t&&t.value||"").trim();if(r)try{await e.CMSSCryptoVault.unlock(r),t&&(t.value=""),typeof e.showToast=="function"&&e.showToast("AES-256-GCM Admin Seyfi u\u011Furla a\xE7\u0131ld\u0131 (yaln\u0131z RAM yadda\u015F\u0131nda).","success"),this.renderAll(),e.PresidentPortal&&(typeof e.PresidentPortal.renderMembersAccountsTable=="function"&&e.PresidentPortal.renderMembersAccountsTable(),typeof e.PresidentPortal.renderTeachersAccountsTable=="function"&&e.PresidentPortal.renderTeachersAccountsTable())}catch(i){typeof e.showToast=="function"&&e.showToast(i.message||"Seyf a\xE7ar\u0131 yanl\u0131\u015Fd\u0131r!","error")}},lockVault(){e.CMSSCryptoVault&&e.CMSSCryptoVault.lock(),this.revealedIds.clear(),typeof e.showToast=="function"&&e.showToast("\u015Eifr\u0259li Admin Seyfi kilidl\u0259ndi v\u0259 RAM t\u0259mizl\u0259ndi.","info"),this.renderAll(),e.PresidentPortal&&(typeof e.PresidentPortal.renderMembersAccountsTable=="function"&&e.PresidentPortal.renderMembersAccountsTable(),typeof e.PresidentPortal.renderTeachersAccountsTable=="function"&&e.PresidentPortal.renderTeachersAccountsTable())},setVaultSearch(a){this.vaultSearch=a||"",this.renderAll()},setVaultRoleFilter(a){this.vaultRoleFilter=a||"all",this.renderAll()},toggleReveal(a){this.revealedIds.has(a)?this.revealedIds.delete(a):this.revealedIds.add(a),this.renderAll()},async changeAccountPassword(a,t,r,i){if(!f())return;const o=prompt(`"${i}" (@${r}) \xFC\xE7\xFCn yeni \u015Fifr\u0259 daxil edin (minimum 6 simvol):`);if(!o||o.trim().length<6){o!==null&&typeof e.showToast=="function"&&e.showToast("\u015Eifr\u0259 minimum 6 simvol olmal\u0131d\u0131r.","warning");return}const c=o.trim(),l=await e.CMSSCryptoVault.hashPasswordWithSalt(c),p=await e.CMSSCryptoVault.hashLoginIdentifier(r),m=await e.CMSSCryptoVault.sealForAdmin({id:t,roleType:a,fullName:i,username:r,password:c}),s=e.getClubData(),d=u=>{(u||[]).forEach(x=>{if(!x)return;(x.id===t||x.memberId===t||x.teacherId===t||r&&String(x.username||"").toLowerCase().replace(/^@/,"").trim()===r.toLowerCase())&&(x.authSalt=l.authSalt,x.authHash=l.authHash,x.loginHash=p,x.encVault=m,x.password="")})};a==="teacher"?(d(s.teachers),d(s.teacherApplications)):a==="chair"?d(s.chairs):(d(s.members),d(s.applications),d(s.coordinators)),e.saveClubData(s),e.CMSSCryptoVault&&e.CMSSCryptoVault.isUnlocked()&&await e.CMSSCryptoVault.upsertCredential({id:t,roleType:a,fullName:i,username:r,password:c}),typeof e.showToast=="function"&&e.showToast(`"${i}" \u015Fifr\u0259si SHA-256 + AES-256-GCM il\u0259 yenil\u0259ndi.`,"success"),this.renderAll()},async rotateMasterKey(){if(!f()||!e.CMSSCryptoVault||!e.CMSSCryptoVault.isUnlocked())return;const a=prompt("Yeni Admin Seyf Master A\xE7ar\u0131n\u0131 daxil edin (minimum 12 simvol):");if(!a||a.trim().length<12){a!==null&&typeof e.showToast=="function"&&e.showToast("Master a\xE7ar minimum 12 simvol olmal\u0131d\u0131r.","warning");return}await e.CMSSCryptoVault.reEncryptVault(a.trim()),typeof e.showToast=="function"&&e.showToast("Admin Seyfi yeni Master A\xE7ar il\u0259 yenid\u0259n \u015Fifr\u0259l\u0259ndi. Yeni .enc.json fayl\u0131n\u0131 y\xFCkl\u0259yib saxlay\u0131n.","success")},downloadEncryptedVault(){if(!f()||!e.CMSSCryptoVault)return;const a=e.CMSSCryptoVault.exportEncryptedVaultJson();if(!a)return;const t=new Blob([a],{type:"application/json;charset=utf-8"}),r=URL.createObjectURL(t),i=document.createElement("a");i.href=r,i.download="admin_vault.enc.json",i.click(),setTimeout(()=>URL.revokeObjectURL(r),1e3)},async addCoordinator(a){if(a&&a.preventDefault(),!f())return;const t=(document.getElementById("admNewCoordName")?.value||"").trim(),r=(document.getElementById("admNewCoordUser")?.value||"").trim().toLowerCase().replace(/^@/,""),i=(document.getElementById("admNewCoordEmail")?.value||"").trim().toLowerCase(),o=(document.getElementById("admNewCoordPass")?.value||"").trim(),c=(document.getElementById("admNewCoordTrack")?.value||"science").trim();if(!t||!r||!i)return;const l=e.getClubData();if(l.coordinators=Array.isArray(l.coordinators)?l.coordinators:[],l.coordinators.some(d=>d&&String(d.username||"").toLowerCase()===r)){typeof e.showToast=="function"&&e.showToast("Bu login art\u0131q koordinator siyah\u0131s\u0131ndad\u0131r.","warning");return}const p="coord-"+c+"-"+Date.now(),m=(l.members||[]).find(d=>d&&(String(d.username||"").toLowerCase()===r||String(d.email||"").toLowerCase()===i)),s={id:p,memberId:m&&m.id||"",username:r,email:i,fullName:t,track:c,roleLabel:c==="media"?"Media v\u0259 Kommunikasiya Koordinatoru":c==="operations"?"T\u0259\u015Fkilat v\u0259 \u015Eura Koordinatoru":"Elm v\u0259 T\u0259dris Koordinatoru",trackTitle:c==="media"?"Media Koordinatoru Paneli":c==="operations"?"Koordinatorlar \u015Euras\u0131 Paneli":"Elm Koordinatoru Paneli",affiliation:m&&(m.university||m.faculty)||"CarboxMol Scientific Society (CMSS)",status:"Aktiv"};if(o&&e.CMSSCryptoVault){const d=await e.CMSSCryptoVault.hashPasswordWithSalt(o);s.authSalt=d.authSalt,s.authHash=d.authHash,s.loginHash=await e.CMSSCryptoVault.hashLoginIdentifier(r),s.encVault=await e.CMSSCryptoVault.sealForAdmin({id:p,roleType:"coordinator",fullName:t,username:r,password:o,email:i}),e.CMSSCryptoVault.isUnlocked()&&await e.CMSSCryptoVault.upsertCredential({id:p,roleType:"coordinator",fullName:t,username:r,password:o,email:i})}l.coordinators.push(s),e.saveClubData(l),e.CoordinatorsEngine&&typeof e.CoordinatorsEngine.renderCoordinators=="function"&&e.CoordinatorsEngine.renderCoordinators(),typeof e.showToast=="function"&&e.showToast(`"${t}" Koordinatorlar \u015Euras\u0131na \u0259lav\u0259 edildi.`,"success"),this.renderAll()},removeCoordinator(a){if(!f()||!confirm("Bu \u015F\u0259xsi Koordinatorlar \u015Euras\u0131ndan \xE7\u0131xarmaq ist\u0259diyiniz\u0259 \u0259minsiniz?"))return;const t=e.getClubData();t.deletedCoordinatorIds=Array.isArray(t.deletedCoordinatorIds)?t.deletedCoordinatorIds:[],t.deletedCoordinatorIds.includes(a)||t.deletedCoordinatorIds.push(a),t.coordinators=(t.coordinators||[]).filter(r=>r&&r.id!==a),e.saveClubData(t),e.CoordinatorsEngine&&typeof e.CoordinatorsEngine.renderCoordinators=="function"&&e.CoordinatorsEngine.renderCoordinators(),typeof e.showToast=="function"&&e.showToast("Koordinator siyah\u0131dan \xE7\u0131xar\u0131ld\u0131.","info"),this.renderAll()},async addChair(a){if(a&&a.preventDefault(),!f())return;const t=(document.getElementById("admNewChairName")?.value||"").trim(),r=(document.getElementById("admNewChairTitle")?.value||"S\u0259dr").trim(),i=(document.getElementById("admNewChairUser")?.value||"").trim().toLowerCase().replace(/^@/,""),o=(document.getElementById("admNewChairEmail")?.value||"").trim().toLowerCase(),c=(document.getElementById("admNewChairPass")?.value||"").trim();if(!t||!i||!o||!c)return;const l="chair-"+Date.now(),p=await e.CMSSCryptoVault.hashPasswordWithSalt(c),m=await e.CMSSCryptoVault.hashLoginIdentifier(i),s=await e.CMSSCryptoVault.sealForAdmin({id:l,roleType:"chair",fullName:t,username:i,password:c,email:o}),d=e.getClubData();d.chairs=Array.isArray(d.chairs)?d.chairs:[],d.chairs.unshift({id:l,fullName:t,title:r,username:i,email:o,password:"",authSalt:p.authSalt,authHash:p.authHash,loginHash:m,encVault:s,status:"Aktiv",createdAt:new Date().toISOString().slice(0,10)}),e.saveClubData(d),e.CMSSCryptoVault&&e.CMSSCryptoVault.isUnlocked()&&await e.CMSSCryptoVault.upsertCredential({id:l,roleType:"chair",fullName:t,username:i,password:c,email:o}),typeof e.showToast=="function"&&e.showToast(`"${t}" S\u0259drl\u0259r Panelin\u0259 \u015Fifr\u0259li hesabla \u0259lav\u0259 edildi.`,"success"),this.renderAll()},removeChair(a){if(!f()||!confirm("Bu s\u0259dr hesab\u0131n\u0131 silm\u0259k ist\u0259diyiniz\u0259 \u0259minsiniz?"))return;const t=e.getClubData();t.chairs=(t.chairs||[]).filter(r=>r&&r.id!==a),e.saveClubData(t),typeof e.showToast=="function"&&e.showToast("S\u0259dr hesab\u0131 silindi.","info"),this.renderAll()},deleteAnyTask(a){if(!f()||!confirm("Bu tap\u015F\u0131r\u0131\u011F\u0131 v\u0259 b\xFCt\xFCn t\u0259l\u0259b\u0259 h\u0259ll\u0259rini sistemd\u0259n tam silm\u0259k ist\u0259diyiniz\u0259 \u0259minsiniz?"))return;const t=e.getClubData();t.deletedTaskIds=Array.isArray(t.deletedTaskIds)?t.deletedTaskIds:[],t.deletedTaskIds.includes(a)||t.deletedTaskIds.push(a),t.tasks=(t.tasks||[]).filter(r=>r&&r.id!==a),e.saveClubData(t),e.PresidentPortal&&typeof e.PresidentPortal.renderTasksList=="function"&&e.PresidentPortal.renderTasksList(),typeof e.showToast=="function"&&e.showToast("Tap\u015F\u0131r\u0131q Admin s\u0259lahiyy\u0259ti il\u0259 silindi.","info"),this.renderAll()},overrideGrade(a,t){if(!f())return;const r=e.getClubData(),i=(r.tasks||[]).find(p=>p&&p.id===a),o=i&&(i.submissions||[]).find(p=>p&&p.id===t);if(!o)return;const c=prompt(`"${o.studentName||o.studentUsername}" \xFC\xE7\xFCn yeni qiym\u0259t (0\u2013100):`,o.grade!=null?String(o.grade):"");if(c===null)return;const l=prompt("Admin r\u0259yi / d\xFCz\u0259li\u015F qeydi:",o.feedback||"");o.grade=c.trim(),l!==null&&(o.feedback=l.trim()),o.status="Qiym\u0259tl\u0259ndirildi",o.reviewedBy="S\xFCleyman Hac\u0131zad\u0259 (Sistem \u0130dar\u0259\xE7isi)",o.reviewedAt=new Date().toISOString(),e.saveClubData(r),typeof e.showToast=="function"&&e.showToast("Qiym\u0259t v\u0259 r\u0259y Admin s\u0259lahiyy\u0259ti il\u0259 yenil\u0259ndi.","success"),this.renderAll()},deleteSubmission(a,t){if(!f()||!confirm("Bu t\u0259l\u0259b\u0259 h\u0259llini silm\u0259k ist\u0259diyiniz\u0259 \u0259minsiniz?"))return;const r=e.getClubData(),i=(r.tasks||[]).find(o=>o&&o.id===a);i&&(i.submissions=(i.submissions||[]).filter(o=>o&&o.id!==t),e.saveClubData(r),typeof e.showToast=="function"&&e.showToast("T\u0259l\u0259b\u0259 h\u0259lli silindi.","info"),this.renderAll())},deleteDecision(a){if(!f())return;const t=e.getClubData();t.councilDecisions=(t.councilDecisions||[]).filter(r=>r&&r.id!==a),e.saveClubData(t),this.renderAll()},renderChairsPortal(){const a=document.getElementById("chairsPortalDynamicBody");if(!a)return;const t=typeof e.getActiveChair=="function"?e.getActiveChair():null,r=typeof e.isAdminLoggedIn=="function"&&e.isAdminLoggedIn(),i=typeof e.getClubData=="function"?e.getClubData():{},o=e.CMSS&&e.CMSS.store&&typeof e.CMSS.store.getCanonicalCollections=="function"?e.CMSS.store.getCanonicalCollections():null,c=o?o.counts.activeMembersCount:(i.members||[]).length,l=o?o.counts.teachersTotal:(i.teachers||[]).length,p=Array.isArray(i.coordinators)?i.coordinators:[],m=Array.isArray(i.councilDecisions)?i.councilDecisions:[];if(!t&&!r){a.innerHTML=`
          <div class="glass-panel p-8 rounded-3xl border border-amber-500/35 text-center space-y-4">
            <h3 class="text-xl font-extrabold text-white">S\u0259drl\u0259r Paneli</h3>
            <p class="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
              Bu b\xF6lm\u0259 Koordinatorlar \u015Euras\u0131n\u0131n konsensus q\u0259rar\u0131 il\u0259 t\u0259yin edilmi\u015F s\u0259drl\u0259r \xFC\xE7\xFCn n\u0259zar\u0259t v\u0259 hesabat panelidir.
            </p>
            <button type="button" onclick="openChairLoginModal()" class="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs transition">
              S\u0259dr Hesab\u0131 il\u0259 Giri\u015F
            </button>
          </div>
        `;return}a.innerHTML=`
        <div class="glass-panel p-6 sm:p-8 rounded-3xl border border-amber-500/35 space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 text-[10px] font-extrabold uppercase tracking-wider">S\u0259drl\u0259r Paneli</span>
              <h2 class="text-2xl font-black text-white mt-1.5">${n(t?t.fullName:"Admin \xD6nizl\u0259m\u0259si (S\xFCleyman Hac\u0131zad\u0259)")}</h2>
              <p class="text-xs text-slate-400">${n(t?t.title||"T\u0259yin Edilmi\u015F S\u0259dr":"Qeyd: S\xFCleyman Hac\u0131zad\u0259 S\u0259dr deyil \u2014 Yarad\u0131c\u0131, Koordinator v\u0259 Sistem \u0130dar\u0259\xE7isidir.")}</p>
            </div>
            ${t?'<button type="button" onclick="logoutChair()" class="px-4 py-2 rounded-xl bg-rose-950/70 hover:bg-rose-900 border border-rose-500/40 text-rose-200 text-xs font-bold">\xC7\u0131x\u0131\u015F Et</button>':""}
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800"><span class="text-[11px] text-slate-400 block">T\u0259sdiqli \xDCzvl\u0259r</span><span class="text-2xl font-black text-emerald-400">${c}</span></div>
            <div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800"><span class="text-[11px] text-slate-400 block">Akademik M\xFC\u0259lliml\u0259r</span><span class="text-2xl font-black text-indigo-400">${l}</span></div>
            <div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800"><span class="text-[11px] text-slate-400 block">Koordinatorlar \u015Euras\u0131</span><span class="text-2xl font-black text-purple-400">${p.length}</span></div>
            <div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800"><span class="text-[11px] text-slate-400 block">Konsensus Q\u0259rarlar\u0131</span><span class="text-2xl font-black text-teal-400">${m.length}</span></div>
          </div>
          <div class="space-y-2.5">
            <h3 class="text-sm font-extrabold text-white">Koordinatorlar \u015Euras\u0131n\u0131n Son Kollektiv Q\u0259rarlar\u0131</h3>
            ${m.map(s=>`
              <div class="p-4 rounded-2xl bg-slate-950/85 border border-slate-800">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <strong class="text-sm text-white">${n(s.title)}</strong>
                  <span class="px-2 py-0.5 rounded-full bg-teal-500/15 border border-teal-500/35 text-teal-300 text-[10px] font-bold">${n(s.status)}</span>
                </div>
                <p class="text-xs text-slate-300 mt-1">${n(s.summary)}</p>
              </div>
            `).join("")||'<p class="text-xs text-slate-400">H\u0259l\u0259lik q\u0259rar qeydi yoxdur.</p>'}
          </div>
        </div>
      `}};e.AdminSuperControl=v})(typeof window<"u"?window:globalThis);
