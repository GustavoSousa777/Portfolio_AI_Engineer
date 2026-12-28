import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=readFileSync(new URL('../app.js',import.meta.url),'utf8');
const css=readFileSync(new URL('../styles.css',import.meta.url),'utf8');
const brain=readFileSync(new URL('../brain-network.js',import.meta.url),'utf8');
test('semantic sections, metadata and accessible nav',()=>{
  for(const id of ['inicio','projetos','sobre','experiencia','contato']) assert.match(html,new RegExp(`id="${id}"`));
  assert.match(html,/<main id="conteudo">/);
  assert.match(html,/meta name="description"/);
  assert.match(html,/aria-expanded="false"/);
  assert.match(html,/og-cover\.webp/);
});
test('all eight projects remain in original desired order',()=>{
  const ids=[...js.matchAll(/^\s+id:'([^']+)',kind:/gm)].map(x=>x[1]);
  assert.deepEqual(ids,['mentor','rh','ticket','churn','melanoma','databricks','mmm','forecast']);
  for(const repo of ['mentor-de-dados','rag-rh','ticketai','Telco-Customer-Churn','Deteccao_cancer_de_pele','retreino_desloc_databricks','marketing-mix-model-media-spend','case_forecasting_m5']) assert.ok(js.includes(`repo:'${repo}'`),repo);
});
test('adjustment 1 - concise positioning label in both languages',()=>{
  assert.match(js,/heroEyebrow:'ENGENHARIA DE IA'/);
  assert.match(js,/heroEyebrow:'AI ENGINEERING'/);
  assert.doesNotMatch(html,/PORTFÓLIO 2026–27/);
  assert.doesNotMatch(js,/PORTFOLIO 2026–27/);
});
test('adjustment 2 - neural brain illustration and synapse motion, with safe fallback',()=>{
  assert.match(html,/neural-brain\.webp/);
  assert.match(html,/brainNetwork/);
  assert.match(html,/brain-network\.js/);
  assert.ok(existsSync(new URL('../assets/neural-brain.webp',import.meta.url)));
  assert.match(brain,/getContext\('2d'/);
  assert.match(brain,/reduced\.matches \|\| small\.matches \|\| saveData/);
  assert.match(brain,/IntersectionObserver/);
  assert.match(brain,/visibilitychange/);
  assert.doesNotMatch(html,/hero-webgl\.js/);
});
test('adjustment 3 - seamless ticker without decorative stars or blank tail',()=>{
  const marquee=html.match(/<div class="signal-strip"[\s\S]*?<\/div>\s*<\/div>/)?.[0]||'';
  assert.match(marquee,/signal-group/);
  assert.equal((marquee.match(/class="signal-group"/g)||[]).length,2);
  assert.doesNotMatch(marquee,/✳/);
  assert.match(css,/translateX\(-50%\)/);
  assert.match(css,/signal-marquee/);
});
test('adjustment 4 - full-res images locally, not rescaled 1400x assets',()=>{
  for(const f of ['mentor-interface.webp','rh-interface.webp','churn-interface.webp']){
    assert.ok(existsSync(new URL(`../assets/${f}`,import.meta.url)));
    const stats=readFileSync(new URL(`../assets/${f}`,import.meta.url));
    assert.ok(stats.length>45000, `${f} should preserve original screenshot bytes`);
  }
  assert.match(css,/\.browser-image\{[^}]*object-fit:contain/);
});
test('adjustment 5 - repository arrows in featured mentor and HR cards',()=>{
  assert.match(js,/class=\"feature-external\"/);
  assert.match(js,/aria-label=\"\$\{escapeHTML\(t.source\)\}/);
});
test('adjustment 6 - professional positioning, including translations',()=>{
  assert.match(js,/aboutHeading:'Engenheiro<br\/><em>de IA\.<\/em>'/);
  assert.match(js,/Estou finalizando a graduação/);
  assert.doesNotMatch(js,/ex-estagiário|Engineering with<br\/><em>curiosity/);
});
test('adjustment 7 - expected Vale end date and Google ambassador experience',()=>{
  assert.match(js,/jan\/2026 — jan\/2027 \(prev\.\)/);
  assert.match(js,/Jan 2026 — Jan 2027 \(expected\)/);
  assert.match(js,/Embaixador Estudantil do Google 2026/);
  assert.match(js,/ago\/2026 — dez\/2026/);
  assert.match(js,/Voluntariado/);
});
test('adjustment 8 - exact footer phrase',()=>{
  assert.match(html,/ENGINEERING AI \/ WITH PURPOSE/);
  assert.doesNotMatch(html,/ENGINEERING INTELLIGENCE \/ WITH PURPOSE/);
});
test('desktop mobile and reduced-motion behavior intact',()=>{
  for(const q of ['@media(max-width:760px)','@media(max-width:560px)','@media(max-width:380px)','prefers-reduced-motion:reduce']) assert.ok(css.includes(q),q);
  assert.match(js,/IntersectionObserver/);
  assert.match(css,/overflow-x:clip/);
  assert.match(html,/aria-label="Abrir menu"/);
});
test('no mock projects, dangerous external-link patterns or misleading medical advice',()=>{
  assert.doesNotMatch(js,/projetosWip|mockMetrics|placeholder-project/);
  assert.match(js,/protótipo acadêmico ainda não homologado/);
  assert.match(js,/rel="noopener noreferrer"/);
});

test('fix: external-link arrows use SVG rather than emoji-prone glyphs',()=>{
  assert.doesNotMatch(html,/↗/);
  assert.doesNotMatch(js,/↗/);
  assert.match(html,/class="external-icon"/);
  assert.match(js,/const UP_RIGHT_ICON = /);
  assert.match(js,/class="feature-external"/);
  assert.match(css,/\.feature-external \.external-icon/);
});
test('fix: Mentor image is lossless focused PNG and full-size source remains available',()=>{
  assert.match(js,/mentor:'assets\/mentor-interface-hq\.png'/);
  assert.match(js,/fullImage=p\.id==='mentor'\?'assets\/mentor-interface\.webp':img/);
  const image=readFileSync(new URL('../assets/mentor-interface-hq.png',import.meta.url));
  assert.equal(image.subarray(1,4).toString('ascii'),'PNG');
  assert.equal(image.readUInt32BE(16),1555);
  assert.equal(image.readUInt32BE(20),782);
});

test('TicketAI showcase uses the actual clean interface without error output',()=>{
  assert.match(js,/ticketai\/main\/docs\/screenshots\/interface\.png/);
  assert.doesNotMatch(js,/ticketai\/main\/docs\/screenshots\/comparacao\.png/);
});
test('TicketAI title stays in view on narrow screens',()=>{
  assert.match(css,/\.lab-card\[data-project="ticket"\] \.lab-visual img\{object-position:left center\}/);
});
