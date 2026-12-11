(function(w){"use strict";const N={H:1.00794,B:10.811,C:12.0107,N:14.0067,O:15.9994,F:18.9984,P:30.97376,S:32.065,Cl:35.453,Br:79.904,I:126.90447,Na:22.98977,K:39.0983,Mg:24.305,Ca:40.078,Fe:55.845,Zn:65.38},Y={B:[3],C:[4],N:[3,5],O:[2],P:[3,5],S:[2,4,6],F:[1],Cl:[1],Br:[1],I:[1]},u={C_aliph:.25,C_arom:.29,C_carbonyl:-.22,N_aliph:-.78,N_arom:-.32,O_oh:-.68,O_ether:-.25,O_carbonyl:-.38,F:.42,Cl:.69,Br:.88,I:1.15,S:.55,P:-.2,default:0},B=[{id:"astragalin",name:"Astragalin (CMSS EGFR/CDK2 Flagman)",tag:"Flavonol Glikozid \u2022 Dokinq",smiles:"O=c1c(O[C@@H]2O[C@H](CO)[C@@H](O)[C@H](O)[C@H]2O)c(-c2ccc(O)cc2)oc2cc(O)cc(O)c12",note:"CMSS-in EGFR/CDK2 molekulyar dokinq v\u0259 d\u0259rman dizayn\u0131 layih\u0259sind\u0259 \u0259sas t\u0259dqiqat liqand\u0131."},{id:"isoquercitrin",name:"Isoquercitrin (Quercetin-3-O-glucoside)",tag:"Flavonoid \u2022 Dokinq",smiles:"O=c1c(O[C@@H]2O[C@H](CO)[C@@H](O)[C@H](O)[C@H]2O)c(-c2ccc(O)c(O)c2)oc2cc(O)cc(O)c12",note:"CMSS-2026/SK-08 EGFR/CDK2 dokinq layih\u0259sinin ikinci \u0259sas t\u0259bii polifenol liqand\u0131."},{id:"gefitinib",name:"Gefitinib (Iressa \u2014 EGFR \u0130nhibitoru)",tag:"FDA Onkologiya D\u0259rman\u0131",smiles:"COc1cc2ncnc(Nc3ccc(F)c(Cl)c3)c2cc1OCCCN1CCOCC1",note:"Tirozin kinaza (EGFR) klinik referans inhibitoru \u2014 dokinq m\xFCqayis\u0259 standart\u0131."},{id:"aspirin",name:"Aspirin (Asetilsalisil tur\u015Fusu)",tag:"COX-1/COX-2 \u0130nhibitoru",smiles:"CC(=O)Oc1ccccc1C(=O)O",note:"Klassik ki\xE7ik molekul n\xFCmun\u0259si \u2014 Lipinski Ro5 tam uy\u011Fundur (0 pozuntu)."},{id:"caffeine",name:"Kofein (Caffeine)",tag:"Purin Alkaloidi",smiles:"Cn1cnc2c1c(=O)n(C)c(=O)n2C",note:"Aromatik heterotsiklik azot halqalar\u0131 olan klassik CNS aktiv molekul."},{id:"ibuprofen",name:"\u0130buprofen",tag:"NSAID \u2022 Lipofilik",smiles:"CC(C)Cc1ccc(C(C)C(=O)O)cc1",note:"F\u0259al oral d\u0259rman profili: MW 206.3 Da, 1 HBD, 2 HBA, y\xFCks\u0259k membran ke\xE7iriciliyi."}];function y(v){return String(v??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function z(v){const l=String(v||"").trim().split(/\s+/)[0];if(!l)throw new Error("SMILES s\u0259tri bo\u015Fdur.");const t=[],f=[],x=[],i=new Map;let a=-1,d=null,n=0;const I=(e,s,r)=>{if(e<0||s<0||e===s)return;const o=r!==null?r:t[e].aromatic&&t[s].aromatic?1.5:1;f.push({a:e,b:s,order:o}),t[e].neighbors.push({idx:s,order:o}),t[s].neighbors.push({idx:e,order:o})};for(;n<l.length;){const e=l[n];if(e==="("){x.push(a),n++;continue}if(e===")"){if(x.length===0)throw new Error("SMILES m\xF6t\u0259riz\u0259 balans\u0131 pozulub.");a=x.pop(),d=null,n++;continue}if(e==="."){a=-1,d=null,n++;continue}if(e==="-"||e==="/"||e==="\\"){d=1,n++;continue}if(e==="="){d=2,n++;continue}if(e==="#"){d=3,n++;continue}if(e===":"){d=1.5,n++;continue}if(e>="0"&&e<="9"||e==="%"){let c="";if(e==="%"?(c=l.slice(n+1,n+3),n+=3):(c=e,n++),a<0)throw new Error(`Halqa ba\u011Flanmas\u0131 (${c}) atomdan \u0259vv\u0259l g\u0259l\u0259 bilm\u0259z.`);if(i.has(c)){const C=i.get(c);i.delete(c);const g=d!==null?d:C.bond;I(C.idx,a,g)}else i.set(c,{idx:a,bond:d});d=null;continue}if(e==="["){const c=l.indexOf("]",n+1);if(c===-1)throw new Error('Ba\u011Flanmam\u0131\u015F "[" atom bloku.');const C=l.slice(n+1,c),g=C.match(/^(\d*)([A-Z][a-z]?|[bcnops])(?:@@?)?(?:H(\d*))?([+-]\d*|[+-]+)?(?::\d+)?$/);if(!g)throw new Error(`Tan\u0131nmayan atom bloku: [${C}]`);const O=g[2],Q=O===O.toLowerCase(),R=Q?O.toUpperCase():O;if(!N[R])throw new Error(`D\u0259st\u0259kl\u0259nm\u0259y\u0259n element: ${R}`);let X=0;/H/.test(C.slice(g[1].length+O.length))&&(X=g[3]?Number(g[3]):1);let q=0;if(g[4]){const M=g[4],J=M[0]==="+"?1:-1;/^[+-]\d+$/.test(M)?q=J*Number(M.slice(1)):q=J*M.length}const Z=t.length;t.push({elem:R,aromatic:Q,bracket:!0,explicitH:X,charge:q,neighbors:[]}),a>=0&&I(a,Z,d),a=Z,d=null,n=c+1;continue}let s="";if(l.slice(n,n+2)==="Cl"||l.slice(n,n+2)==="Br")s=l.slice(n,n+2),n+=2;else if(/[BCNOPSFIbcnops]/.test(e))s=e,n++;else throw new Error(`SMILES sintaksis x\u0259tas\u0131: "${e}" (m\xF6vqe ${n+1})`);const r=s===s.toLowerCase(),o=r?s.toUpperCase():s,p=t.length;t.push({elem:o,aromatic:r,bracket:!1,explicitH:0,charge:0,neighbors:[]}),a>=0&&I(a,p,d),a=p,d=null}if(t.length===0)throw new Error("SMILES daxilind\u0259 he\xE7 bir atom tap\u0131lmad\u0131.");if(i.size>0)throw new Error(`Ba\u011Flanmam\u0131\u015F halqa indeksi: ${Array.from(i.keys()).join(", ")}`);t.forEach(e=>{if(e.bracket)e.implicitH=0;else{const s=e.neighbors.reduce((r,o)=>r+o.order,0);if(e.aromatic){const r=e.neighbors.filter(p=>p.order===1.5).length,o=e.neighbors.filter(p=>p.order!==1.5).reduce((p,c)=>p+c.order,0);if(e.elem==="C"){const p=r>=3?4:3+o;e.implicitH=Math.max(0,4-p)}else e.elem,e.implicitH=0}else{const r=Y[e.elem]||[0];let o=r[r.length-1];for(const p of r)if(p>=s){o=p;break}e.implicitH=Math.max(0,Math.round(o-s))}}e.totalH=e.explicitH+e.implicitH});const H=new Array(t.length).fill(!1);let T=0;for(let e=0;e<t.length;e++){if(H[e])continue;T++;const s=[e];for(H[e]=!0;s.length;){const r=s.pop();for(const o of t[r].neighbors)H[o.idx]||(H[o.idx]=!0,s.push(o.idx))}}const S=new Array(t.length).fill(-1),k=new Array(t.length).fill(-1),F=new Set;let te=0;const _=(e,s)=>{S[e]=k[e]=te++;for(const r of t[e].neighbors){const o=r.idx;o!==s&&(S[o]===-1?(_(o,e),k[e]=Math.min(k[e],k[o]),k[o]>S[e]&&F.add(e<o?`${e}-${o}`:`${o}-${e}`)):k[e]=Math.min(k[e],S[o]))}};for(let e=0;e<t.length;e++)S[e]===-1&&_(e,-1);const m={};let D=0,K=0,E=0,A=0,b=0,h=0,G=0;t.forEach(e=>{e.elem!=="H"&&K++,m[e.elem]=(m[e.elem]||0)+1,D+=e.totalH,e.aromatic&&G++;const s=e.neighbors.some(o=>o.order===2&&t[o.idx].elem==="O"),r=e.neighbors.length;(e.elem==="O"||e.elem==="N")&&(A++,e.totalH>0&&E++),e.elem==="O"?e.totalH>0?b+=20.23:e.neighbors.some(o=>o.order===2)?b+=17.07:e.aromatic?b+=13.14:b+=9.23:e.elem==="N"&&(e.aromatic&&e.totalH>0?b+=15.79:e.aromatic?b+=12.89:e.totalH>=2?b+=26.02:e.totalH===1?b+=12.03:e.neighbors.some(o=>o.order===3)?b+=23.79:b+=3.24),e.elem==="C"?h+=s?u.C_carbonyl:e.aromatic?u.C_arom:u.C_aliph:e.elem==="N"?h+=e.aromatic?u.N_arom:u.N_aliph:e.elem==="O"?e.totalH>0?h+=u.O_oh:e.neighbors.some(o=>o.order===2)?h+=u.O_carbonyl:h+=u.O_ether:u[e.elem]!==void 0&&(h+=u[e.elem]),r===0&&e.elem==="O"&&(h-=.4)}),D>0&&(m.H=(m.H||0)+D);let j=0;Object.entries(m).forEach(([e,s])=>{j+=(N[e]||0)*s});const $=[];m.C&&$.push("C"+(m.C>1?m.C:"")),m.H&&$.push("H"+(m.H>1?m.H:"")),Object.keys(m).filter(e=>e!=="C"&&e!=="H").sort().forEach(e=>{$.push(e+(m[e]>1?m[e]:""))});const oe=$.join("");let W=0;f.forEach(e=>{if(e.order!==1)return;const s=e.a<e.b?`${e.a}-${e.b}`:`${e.b}-${e.a}`;if(!F.has(s))return;const r=t[e.a],o=t[e.b];if(r.neighbors.length<=1||o.neighbors.length<=1)return;r.elem==="C"&&o.elem==="N"&&r.neighbors.some(c=>c.order===2&&t[c.idx].elem==="O")||o.elem==="C"&&r.elem==="N"&&o.neighbors.some(c=>c.order===2&&t[c.idx].elem==="O")||W++});const ie=Math.max(0,f.length-t.length+T),L=Number(j.toFixed(2)),se=Number(b.toFixed(1)),P=Number(h.toFixed(2)),U=[{label:"MW \u2264 500 Da",value:`${L} Da`,pass:L<=500},{label:"HBD \u2264 5",value:String(E),pass:E<=5},{label:"HBA \u2264 10",value:String(A),pass:A<=10},{label:"cLogP \u2264 5",value:String(P),pass:P<=5}],V=U.filter(e=>!e.pass).length,ne=V<=1;return{smiles:l,formula:oe,mw:L,heavyAtoms:K,ringCount:ie,aromaticAtoms:G,hbd:E,hba:A,tpsa:se,clogp:P,rotBonds:W,ro5Checks:U,ro5Violations:V,ro5Pass:ne}}class ee{constructor(){this._initialized=!1,this.currentPresetId="astragalin"}init(){this._initialized=!0,this.renderShell(),this.loadPreset("astragalin")}renderShell(){const l=document.getElementById("cheminformaticsToolMount");l&&(l.innerHTML=`
        <div class="glass-panel p-6 sm:p-8 rounded-3xl border border-amber-500/35 bg-gradient-to-br from-slate-900/95 via-amber-950/15 to-slate-950/95 space-y-6 shadow-xl">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40">
                \u2605 H\u0259ft\u0259 3 (Keminformatika) &amp; H\u0259ft\u0259 24 (Dokinq) Al\u0259ti
              </span>
              <h3 class="text-lg sm:text-2xl font-extrabold text-white mt-1.5 flex items-center gap-2">
                <i class="fa-solid fa-flask-vial text-amber-400"></i> CMSS Keminformatika: SMILES &amp; Lipinski Ro5 Analizatoru
              </h3>
              <p class="text-xs text-slate-300 mt-1 max-w-3xl">
                \u0130st\u0259nil\u0259n SMILES kimy\u0259vi s\u0259trini brauzerd\u0259 real molekulyar qraf kimi t\u0259hlil edin: d\u0259qiq formula, molekulyar k\xFCtl\u0259 (Da), HBD/HBA, Ertl TPSA, f\u0131rlanan rabit\u0259l\u0259r, Lipinski Ro5 d\u0259rman uy\u011Funlu\u011Fu v\u0259 1 klikl\u0259 haz\u0131r <strong>RDKit (Google Colab)</strong> Python kodu.
              </p>
            </div>
            <div class="flex items-center gap-2 shrink-0 flex-wrap">
              <button type="button" onclick="CheminformaticsToolEngine.copyRdkitCode()"
                class="px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40 text-xs font-extrabold flex items-center gap-1.5 transition">
                <i class="fa-brands fa-python"></i> RDKit Colab Kodunu Kopyala
              </button>
            </div>
          </div>

          <!-- Preset Chips -->
          <div class="space-y-2">
            <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">CMSS T\u0259dqiqat &amp; Referans Liqand N\xFCmun\u0259l\u0259ri:</span>
            <div class="flex items-center gap-2 flex-wrap" id="chemPresetButtons">
              ${B.map(t=>`
                <button type="button" data-preset="${t.id}" onclick="CheminformaticsToolEngine.loadPreset('${t.id}')"
                  class="chem-preset-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-950/90 text-slate-300 border border-slate-800 hover:border-amber-500/45 hover:text-amber-200 transition">
                  ${y(t.name)}
                </button>
              `).join("")}
            </div>
          </div>

          <!-- SMILES Input + Action -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div class="lg:col-span-5 space-y-4">
              <div class="space-y-1.5">
                <label for="chemSmilesInput" class="block text-xs font-bold text-slate-300">SMILES Kimy\u0259vi T\u0259sviri:</label>
                <textarea id="chemSmilesInput" rows="3"
                  placeholder="M\u0259s: CC(=O)Oc1ccccc1C(=O)O"
                  class="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-2xl p-3.5 text-amber-200 font-mono text-xs leading-relaxed outline-none"></textarea>
                <p id="chemPresetNote" class="text-[11px] text-slate-400 leading-relaxed"></p>
              </div>
              <button type="button" onclick="CheminformaticsToolEngine.runAnalysis()"
                class="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-teal-500 hover:from-amber-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs shadow-lg transition flex items-center justify-center gap-2">
                <i class="fa-solid fa-atom"></i> Molekulu Analiz Et &amp; Lipinski Ro5 Hesabla
              </button>

              <!-- Ready-to-run RDKit Python Snippet -->
              <div class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-2">
                <div class="flex items-center justify-between">
                  <span class="text-[11px] font-bold text-cyan-300 flex items-center gap-1.5">
                    <i class="fa-brands fa-python"></i> Google Colab / RDKit Kodu
                  </span>
                  <button type="button" onclick="CheminformaticsToolEngine.copyRdkitCode()"
                    class="text-[10px] font-bold text-slate-300 hover:text-white px-2 py-0.5 rounded bg-slate-800 border border-slate-700 transition">
                    Kopyala
                  </button>
                </div>
                <pre id="chemRdkitCodeBox" class="text-[10px] font-mono text-teal-200 bg-slate-900/90 p-3 rounded-xl overflow-x-auto leading-relaxed"></pre>
              </div>
            </div>

            <!-- Output Descriptors & Lipinski Card -->
            <div class="lg:col-span-7 space-y-4" id="chemResultsContainer">
              <!-- Populated dynamically -->
            </div>
          </div>
        </div>
      `)}loadPreset(l){const t=B.find(i=>i.id===l)||B[0];this.currentPresetId=t.id;const f=document.getElementById("chemSmilesInput"),x=document.getElementById("chemPresetNote");f&&(f.value=t.smiles),x&&(x.innerText=`${t.tag} \u2014 ${t.note}`),document.querySelectorAll(".chem-preset-btn").forEach(i=>{const a=i.getAttribute("data-preset")===t.id;i.className=a?"chem-preset-btn px-3 py-1.5 rounded-xl text-xs font-extrabold bg-amber-500/20 text-amber-200 border border-amber-400/60 shadow transition":"chem-preset-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-950/90 text-slate-300 border border-slate-800 hover:border-amber-500/45 hover:text-amber-200 transition"}),this.runAnalysis()}buildRdkitSnippet(l){return`# !pip install -q rdkit
from rdkit import Chem
from rdkit.Chem import Descriptors, Lipinski, rdMolDescriptors

smiles = "${String(l||"").replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"
mol = Chem.MolFromSmiles(smiles)
print("Formula :", rdMolDescriptors.CalcMolFormula(mol))
print("MW (Da) :", round(Descriptors.MolWt(mol), 2))
print("cLogP   :", round(Descriptors.MolLogP(mol), 2))
print("TPSA    :", round(rdMolDescriptors.CalcTPSA(mol), 1), "\xC5\xB2")
print("HBD/HBA :", Lipinski.NumHDonors(mol), "/", Lipinski.NumHAcceptors(mol))
print("RotBonds:", Lipinski.NumRotatableBonds(mol))`}copyRdkitCode(){const l=document.getElementById("chemSmilesInput"),t=this.buildRdkitSnippet(l?l.value.trim():"");navigator.clipboard&&navigator.clipboard.writeText&&navigator.clipboard.writeText(t).then(()=>{typeof w.showToast=="function"&&w.showToast("\u2705 RDKit Python kodu kopyaland\u0131! Google Colab-a yap\u0131\u015Fd\u0131r\u0131b i\u015Fl\u0259d\u0259 bil\u0259rsiniz.","success")}).catch(()=>{})}runAnalysis(){const l=document.getElementById("chemSmilesInput"),t=document.getElementById("chemResultsContainer"),f=document.getElementById("chemRdkitCodeBox");if(!l||!t)return;const x=l.value.trim();f&&(f.textContent=this.buildRdkitSnippet(x));try{const i=z(x);t.innerHTML=`
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
            <div class="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800">
              <span class="text-[10px] text-slate-400 block">Kimy\u0259vi Formula</span>
              <span class="text-base font-black text-teal-300 font-mono mt-0.5 block">${y(i.formula)}</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800">
              <span class="text-[10px] text-slate-400 block">Molekulyar K\xFCtl\u0259 (MW)</span>
              <span class="text-base font-black text-white font-mono mt-0.5 block">${i.mw} <span class="text-[11px] font-normal text-slate-400">Da</span></span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800">
              <span class="text-[10px] text-slate-400 block">TPSA (Polyar S\u0259th)</span>
              <span class="text-base font-black text-cyan-300 font-mono mt-0.5 block">${i.tpsa} <span class="text-[11px] font-normal text-slate-400">\xC5\xB2</span></span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800">
              <span class="text-[10px] text-slate-400 block">HBD / HBA</span>
              <span class="text-base font-black text-emerald-300 font-mono mt-0.5 block">${i.hbd} / ${i.hba}</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800">
              <span class="text-[10px] text-slate-400 block">T\u0259xmini cLogP</span>
              <span class="text-base font-black text-amber-300 font-mono mt-0.5 block">${i.clogp}</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800">
              <span class="text-[10px] text-slate-400 block">A\u011F\u0131r Atom / Halqa / F\u0131rlanan</span>
              <span class="text-sm font-extrabold text-slate-200 font-mono mt-1 block">${i.heavyAtoms} \u2022 ${i.ringCount} \u2022 ${i.rotBonds}</span>
            </div>
          </div>

          <!-- Lipinski Rule of 5 Assessment -->
          <div class="p-5 rounded-2xl border ${i.ro5Pass?"bg-emerald-950/20 border-emerald-500/40":"bg-amber-950/20 border-amber-500/40"} space-y-3 text-xs">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <strong class="text-sm text-white flex items-center gap-2">
                <i class="fa-solid ${i.ro5Pass?"fa-circle-check text-emerald-400":"fa-triangle-exclamation text-amber-400"}"></i>
                Lipinski \xAB5 Qaydas\u0131\xBB (Oral D\u0259rman Uy\u011Funlu\u011Fu)
              </strong>
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${i.ro5Pass?"bg-emerald-500/20 text-emerald-300 border-emerald-500/40":"bg-amber-500/20 text-amber-300 border-amber-500/40"}">
                ${i.ro5Pass?`Uy\u011Fundur (${i.ro5Violations} pozuntu)`:`X\u0259b\u0259rdarl\u0131q (${i.ro5Violations} pozuntu \u2014 t\u0259bii m\u0259hsul / glikozid profili)`}
              </span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
              ${i.ro5Checks.map(a=>`
                <div class="p-2.5 rounded-xl bg-slate-950/85 border ${a.pass?"border-emerald-500/30":"border-rose-500/40"}">
                  <div class="flex items-center justify-between">
                    <span class="text-[10px] text-slate-400 font-bold">${y(a.label)}</span>
                    <i class="fa-solid ${a.pass?"fa-check text-emerald-400":"fa-xmark text-rose-400"} text-[10px]"></i>
                  </div>
                  <div class="text-xs font-mono font-extrabold text-white mt-0.5">${y(a.value)}</div>
                </div>
              `).join("")}
            </div>
            <p class="text-[11px] text-slate-300 leading-relaxed">
              <strong>Elmi qeyd:</strong> Lipinski qaydas\u0131 oral d\u0259rman namiz\u0259dl\u0259ri \xFC\xE7\xFCn ilkin filtrdir (\u2264 1 pozuntu). Astragalin v\u0259 Isoquercitrin kimi t\u0259bii qlikozidl\u0259r y\xFCks\u0259k OH qrupu v\u0259 TPSA (>140 \xC5\xB2) s\u0259b\u0259bind\u0259n 2 pozuntu g\xF6st\u0259r\u0259 bil\u0259r \u2014 bu, d\u0259rman dizayn\u0131nda niy\u0259 aqlyukon (Kaempferol / Quercetin) optimizasiyas\u0131n\u0131n apar\u0131ld\u0131\u011F\u0131n\u0131 izah edir.
            </p>
          </div>
        `}catch(i){t.innerHTML=`
          <div class="p-4 rounded-2xl bg-rose-950/30 border border-rose-500/40 text-xs text-rose-200 flex items-center gap-2.5">
            <i class="fa-solid fa-circle-exclamation text-rose-400 text-base"></i>
            <span><strong>SMILES oxuma x\u0259tas\u0131:</strong> ${y(i.message)}</span>
          </div>
        `}}}w.CheminformaticsToolEngine=new ee,w.CMSS_AnalyzeSmiles=z})(typeof window<"u"?window:globalThis);
