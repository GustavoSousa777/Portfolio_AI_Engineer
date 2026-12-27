import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=readFileSync(new URL('../app.js',import.meta.url),'utf8');
const css=readFileSync(new URL('../styles.css',import.meta.url),'utf8');
const wgl=readFileSync(new URL('../hero-webgl.js',import.meta.url),'utf8');
test('semantics, metadata and navigation',()=>{
  for(const id of ['inicio','projetos','sobre','experiencia','contato']) assert.match(html,new RegExp(`id="${id}"`));
  assert.match(html,/<main id="conteudo">/);
  assert.match(html,/meta name="description"/);
  assert.match(html,/aria-expanded="false"/);
  assert.match(html,/href="assets\/og-cover.webp"|content="https:\/\/gustavosousa777.netlify.app\/assets\/og-cover.webp"/);
});
test('eight real projects in precise requested order',()=>{
 const ids=[...js.matchAll(/^\s+id:'([^']+)',kind:/gm)].map(x=>x[1]);
 assert.deepEqual(ids,['mentor','rh','ticket','churn','melanoma','databricks','mmm','forecast']);
 for(const repo of ['mentor-de-dados','rag-rh','ticketai','Telco-Customer-Churn','Deteccao_cancer_de_pele','retreino_desloc_databricks','marketing-mix-model-media-spend','case_forecasting_m5']) assert.ok(js.includes(`repo:'${repo}'`),repo);
});
test('no mock numbers, out of date employment or misleading production claims',()=>{
 assert.match(js,/jan\/2026 — dez\/2026/);
 assert.doesNotMatch(js,/projetosWip|mockMetrics|placeholder-project/i);
 assert.match(js,/protótipo acadêmico ainda não homologado/);
});
test('accessible responsive design and motion controls',()=>{
 for(const q of ['@media(max-width:760px)','@media(max-width:560px)','@media(max-width:380px)','prefers-reduced-motion:reduce']) assert.ok(css.includes(q),q);
 assert.match(css,/overflow-x:clip/);
 assert.match(js,/aria-expanded/);
 assert.match(js,/IntersectionObserver/);
});
test('3d enhancement retains fallback and respects mobile data preferences',()=>{
 assert.match(html,/class="hero-core-fallback"/);
 assert.match(wgl,/getContext\('webgl'/);
 assert.match(wgl,/mobile.matches \|\| dataSaving/);
 assert.match(wgl,/prefers-reduced-motion: reduce/);
 assert.match(wgl,/webglcontextlost/);
});
test('real showcases and local profile assets',()=>{
 for(const file of ['mentor-interface.webp','rh-interface.webp','churn-interface.webp','gustavo-portrait.webp','og-cover.webp']) assert.ok(existsSync(new URL(`../assets/${file}`,import.meta.url)),file);
 assert.match(js,/assets\/mentor-interface.webp/);
 assert.match(js,/assets\/rh-interface.webp/);
});
