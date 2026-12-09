import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const entries=JSON.parse(read('data/catalogue.json'));
const review=JSON.parse(read('data/review.json'));
const subjects=JSON.parse(read('data/subjects.json'));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const kinds=['Agent study','Generative model','Non-LLM comparator','Benchmark','Tool'];
const methods=['LLM agent','Multi-agent LLM','Generative model','Reinforcement learning','Other ML','Infrastructure'];
const evidence=['Lab experiment','Simulation','Formal verification','Exact checks','Computational benchmark','Documentation'];
const seen=new Set();
for(const p of entries){
 if(seen.has(p.id)||!/^[-a-z0-9]+$/.test(p.id))throw Error('Bad or duplicate id '+p.id);seen.add(p.id);
 for(const key of ['name','summary','limits','credit','publicationStatus','verification','checked'])if(!p[key])throw Error('Missing '+key+' on '+p.id);
 for(const [key,options]of [['kind',kinds],['method',methods]])if(!options.includes(p[key]))throw Error('Unknown '+key+': '+p[key]);
 if(!Array.isArray(p.evidence)||!p.evidence.length||p.evidence.some(v=>!evidence.includes(v)))throw Error('Unknown evidence on '+p.id);
 if(!p.subjects?.length||p.subjects.some(s=>!subjects.some(v=>v.name===s)))throw Error('Invalid subject '+p.id);
 if(!p.sources?.length)throw Error('Missing sources '+p.id);
 for(const source of p.sources){if(new URL(source.url).protocol!=='https:')throw Error('Non-HTTPS URL');if(!source.label)throw Error('Missing source label');}
}
if(review.seedAudit.length!==39||new Set(review.seedAudit.map(p=>p.id)).size!==39)throw Error('Original catalogue audit must account for 39 unique entries');
const cards=entries.map(p=>`<article class="project-card" id="${p.id}" aria-labelledby="title-${p.id}"><div class="card-top"><span class="pill kind-${slug(p.kind)}">${esc(p.kind)}</span>${p.evidence.map(v=>`<span class="pill evidence-${slug(v)}">${esc(v)}</span>`).join('')}</div><h3 id="title-${p.id}"><a href="${esc(p.sources[0].url)}">${esc(p.name)}</a></h3><p class="owner">${esc(p.credit)}</p><p class="description">${esc(p.summary)}</p><p class="status"><b>Evidence &amp; limits:</b> ${esc(p.limits)}</p><details><summary>Sources &amp; review notes<span class="visually-hidden"> for ${esc(p.name)}</span></summary><div class="details-content"><dl class="record-meta"><dt>Subject</dt><dd>${esc(p.subjects.join(' · '))}</dd><dt>Method</dt><dd>${esc(p.method)}</dd><dt>Source status</dt><dd>${esc(p.publicationStatus)}</dd><dt>Review depth</dt><dd>${esc(p.verification)}</dd></dl><p class="snapshot">Reviewed ${esc(p.checked)} · ${p.origin==='Seed'?'Quantum catalogue recheck':'Expanded field coverage'}</p><ul class="source-links">${p.sources.map(s=>`<li><a href="${esc(s.url)}">${esc(s.label)}</a></li>`).join('')}</ul></div></details></article>`).join('\n');
const coverage=subjects.map((s,i)=>{const ps=entries.filter(e=>e.subjects.includes(s.name));const agents=ps.filter(e=>e.kind==='Agent study').length;return `<a class="field-card field-${i%4}" href="#catalogue" data-subject="${esc(s.name)}"><span class="field-symbol" aria-hidden="true">${esc(s.symbol)}</span><div><h3>${esc(s.name)}</h3><p>${esc(s.scope)}</p><span class="field-count">${ps.length} records · ${agents} LLM agent ${agents===1?'study':'studies'}</span></div></a>`;}).join('\n');
const audit=review.seedAudit.map(p=>`<div><h4>${esc(p.name||p.id)}</h4><p><strong>${esc(p.decision)}.</strong> ${esc(p.reason)}</p>${p.sources?.length?`<p>${p.sources.map(s=>`<a href="${esc(s.url)}">${esc(s.label)}</a>`).join(' · ')}</p>`:''}</div>`).join('');
const bibliography=entries.map(p=>`<li><strong>${esc(p.name)}</strong> — ${esc(p.credit)}. ${p.sources.map(s=>`<a href="${esc(s.url)}">${esc(s.label)}</a>`).join('; ')}.</li>`).join('');
const options=values=>values.map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join('');
const replacements={CSS:read('site-src/style.css'),JS:read('site-src/app.js'),DATA:JSON.stringify(entries).replace(/</g,'\\u003c'),HERO:read('site-src/hero.svg'),MAP:read('site-src/workflow.svg'),COUNT:entries.length,CARDS:cards,COVERAGE:coverage,AUDIT:audit,BIBLIOGRAPHY:bibliography,DOMAINS:options(subjects.map(s=>s.name)),KINDS:options(kinds),METHODS:options(methods),EVIDENCE:options(evidence)};
let html=read('site-src/template.html');
for(const [key,value]of Object.entries(replacements))html=html.replaceAll(`<!--__${key}__-->`,String(value)).replaceAll(`/*__${key}__*/`,String(value));
if(/__\w+__/.test(html))throw Error('Unresolved template marker');
fs.writeFileSync(path.join(root,'index.html'),html);
console.log(`Built ${entries.length} records across ${subjects.length} subjects; reconciled ${review.seedAudit.length} original entries; ${Buffer.byteLength(html)} bytes.`);
