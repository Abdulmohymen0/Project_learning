// node build.mjs <src folder> [lesson numbers]   Builds HTML lessons from course.mjs + l1.mjs, l2.mjs ...
import fs from 'fs';import path from 'path';import {pathToFileURL,fileURLToPath} from 'url';import * as L from './lib.mjs';
const A=path.join(path.dirname(fileURLToPath(import.meta.url)),'..','assets'),src=path.resolve(process.argv[2]||'.'),only=process.argv.slice(3).map(Number),load=f=>import(pathToFileURL(path.join(src,f)).href);
const C=(await load('course.mjs')).default,all=JSON.parse(fs.readFileSync(path.join(A,'ui.json'),'utf8')),lang=C.lang||'ar',U={...(all[lang]||all.en),...C.ui},dir=C.dir||(/^(ar|he|fa|ur)/.test(lang)?'rtl':'ltr');
const root=path.resolve(src,C.root),out=path.resolve(src,C.out||'..');if(!fs.existsSync(root)){console.error('Project root not found: '+root);process.exit(1)}
L.setup(root,U);fs.mkdirSync(out,{recursive:true});
const b=x=>fs.readFileSync(path.join(A,'fonts',x)).toString('base64'),safe=s=>s.replace(/[\\/:*?"<>|#%]/g,' ').replace(/\s+/g,' ').trim();
const css=fs.readFileSync(path.join(A,'base.css'),'utf8').replace('@@HEAD@@',()=>b('Alexandria-700.ttf')).replace('@@BODY@@',()=>b('ReadexPro-400.ttf'))+(C.theme?`:root{${Object.entries(C.theme).map(([k,v])=>`--${k}:${v}`).join(';')}}`:''),eng=fs.readFileSync(path.join(A,'engine.js'),'utf8');
const names=['',...C.lessons.map(l=>l.name)],fname=n=>`${U.lesson} ${String(n).padStart(2,'0')} - ${safe(names[n])}.html`,js=x=>JSON.stringify(x).replace(/</g,'\\u003c'),has=n=>n>0&&n<names.length&&fs.existsSync(path.join(src,`l${n}.mjs`));
const page=(t,body,script='')=>`<!DOCTYPE html><html lang="${lang}" dir="${dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${L.e(t)}</title><style>${css}</style></head><body>${body}${script&&`<script>${script}</script>`}</body></html>`;
const bank=[];let fail=0;
for(let n=1;n<names.length;n++){if(!has(n))continue;L.reset();const l=(await load(`l${n}.mjs`)).default(L,{bank,names,ui:U}),st=L.state(),D=st.DATA,secs=[...l.sections];
 if(l.quiz){D.quiz=l.quiz.map(([q,o,k],i)=>{if(!o[k])st.bad.push(`quiz ${i+1}: correct index ${k} does not exist`);return[L.md(q),o.map(x=>x.map(L.md)),k]});
  secs.push(['quiz',U.quiz,U.quiz,L.p(U.quizLead)+`<div class="panel"><h3 id="q"></h3><div class="opts" id="opts"></div><p class="fb" id="fb" aria-live="polite" style="min-height:90px"></p><button class="main" id="nq"></button></div>`])}
 if(l.oral){l.oral.forEach(o=>bank.push([n,L.md(o[0]),o[1].map(L.md),L.md(o[2]),L.md(o[3])]));
  secs.push(['oral',U.oral,U.oral,L.p(U.oralLead)+l.oral.map(o=>`<details><summary>${L.md(o[0])}</summary>${L.p(...o[1])}<div class="follow">${L.p(`**${U.follow}** ${o[2]}`,o[3])}</div></details>`).join('')])}
 if(l.end)secs.push(['end',U.end,U.end,l.end]);
 const ids=secs.map(s=>s[0]);ids.forEach((x,i)=>ids.indexOf(x)!=i&&st.bad.push('duplicate section id '+x));
 if(st.bad.length)fail=1;if(only.length&&!only.includes(n))continue;
 const go=k=>has(k)?`<a href="${encodeURI(fname(k))}">${U.lesson} ${k}: ${L.e(names[k])}</a>`:'<span></span>';
 fs.writeFileSync(path.join(out,fname(n)),page(`${U.lesson} ${n}: ${names[n]}`,`<header><div class="wrap"><h1>${U.lesson} ${n}: ${L.md(l.title||names[n])}</h1>${L.p(l.lead||'')}</div></header><nav><div class="wrap">${secs.map(s=>`<a href="#${s[0]}">${s[1]}</a>`).join('')}</div></nav><main class="wrap">${secs.map(s=>`<section id="${s[0]}"><h2>${s[2]}</h2>${s[3]}</section>`).join('')}<div class="next">${go(n-1)}${go(n+1)}</div></main>`,`const DATA=${js(D)},UI=${js(U)};\n${eng}\n${l.script||''}`));
 console.log(`lesson ${n}: ${st.checked} code lines checked${st.bad.length?'\n  '+st.bad.join('\n  '):', ok'}`)}
fs.writeFileSync(path.join(out,safe(U.index)+'.html'),page(C.title,`<header><div class="wrap"><h1>${L.md(C.title)}</h1>${L.p(C.lead||'')}</div></header><main class="wrap lessons"><section><div class="tw"><table><tr><th>#</th><th>${U.lesson}</th><th>${U.day}</th></tr>${C.lessons.map((l,i)=>`<tr><td>${i+1}</td><td>${has(i+1)?`<a href="${encodeURI(fname(i+1))}">${L.e(l.name)}</a>`:L.e(l.name)}</td><td>${L.e(l.day||'')}</td></tr>`).join('')}</table></div></section></main>`));
console.log('output: '+out);process.exit(fail);
