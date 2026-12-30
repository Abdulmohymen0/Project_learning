// Authoring helpers. Inline markup in any prose string: ~code~ and **bold**. See reference/authoring.md
import fs from 'fs';import path from 'path';
let R='.',UI={};export const setup=(root,ui)=>{R=root;UI=ui};
export const e=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
export const md=s=>s.replace(/~([^~]+)~/g,(_,c)=>`<code>${e(c)}</code>`).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
export let DATA={},bad=[],checked=0;export const reset=()=>{DATA={};bad=[];checked=0};export const state=()=>({DATA,bad,checked});
const cache={},norm=s=>s.replace(/\s+/g,' ').trim();
const SECRET=/(^|\/)(\.env(?!\.example)[^/]*|[^/]*\.(pem|key|keystore|jks|p12)|id_rsa[^/]*|(service-?account|credentials)[^/]*\.json)$/i;
const src=f=>{if(SECRET.test(f)){bad.push('SECRET FILE, do not show '+f);return''}const p=path.join(R,f);if(!fs.existsSync(p)){bad.push('MISSING '+f);return''}return cache[f]??=fs.statSync(p).isDirectory()?'':norm(fs.readFileSync(p,'utf8'))};
const check=(f,c)=>{const t=src(f);for(const l of c.split(/\n|\.\.\./)){const x=norm(l);if(x.length<4)continue;checked++;if(!t.includes(x))bad.push(`NOTIN ${f} :: ${x}`)}};
let n=0;const put=v=>{const k='k'+n++;DATA[k]=v;return k};
export const p=(...a)=>a.map(x=>`<p>${md(x)}</p>`).join(''),ul=(...a)=>`<ul class="why">${a.map(x=>`<li>${md(x)}</li>`).join('')}</ul>`,h=t=>`<h3>${md(t)}</h3>`,key=(...a)=>`<div class="key">${p(...a)}</div>`,warn=(...a)=>`<div class="note">${md(a.join(' '))}</div>`,
tbl=(hd,rows)=>`<div class="tw"><table><tr>${hd.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${md(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
const block=(f,l)=>`<div class="cx"><div class="file">${e(f)}</div>${l.map(([c,x])=>`<div class="ln"><pre class="k">${e(c)}</pre>${x?`<p>${md(x)}</p>`:''}</div>`).join('')}</div>`;
export const cx=(f,l)=>{l.forEach(([c])=>check(f,c));return block(f,l)},free=block;
export const cmd=c=>`<div class="cmd"><pre>${e(c)}</pre><button>${UI.copy}</button></div>`;
// [station, packet label, title, explanation, code, file, data shape, isError]. A file starting with ! is shown but its code is not checked
const step=([at,pk,t,d,c,f,s,b])=>{const raw=f?.startsWith('!');if(raw)f=f.slice(1);if(f){src(f);if(c&&!raw)check(f,c)}return{at,p:pk||undefined,t:md(t),d:md(d),c,f,s:s&&md(s),bad:b?1:undefined}};
export const journey=(nodes,sc)=>`<div class="panel j" data-k="${put({nodes,sc:Object.fromEntries(Object.entries(sc).map(([k,v])=>[k,v.map(step)]))})}"></div>`;
export const pick=(items,text)=>`<div class="pick" data-k="${put(items.map(([a,b,c])=>[a,md(b),c]))}"><div class="tree${text?' txt':''}"></div><div class="panel info" aria-live="polite"></div></div>`;
export const code=(c,f)=>{if(f)check(f,c);return `<pre class="k" style="background:var(--sky);border-radius:10px;padding:12px;margin:0 0 10px">${e(c)}</pre>${f?`<p><code>${f}</code></p>`:''}`};
export const file=f=>{src(f);return `<code>${f}</code>`};
export const exam=(names,bank)=>`<div class="exam" data-k="${put({names,bank})}"></div>`;
export const rehearsal=sl=>`<div class="rehearse" data-k="${put(sl.map(s=>[s[0],s[1],md(s[2]||''),md(s[3]||'')]))}"></div>`;
