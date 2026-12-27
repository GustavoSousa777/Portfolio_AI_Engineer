import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const js = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
test('site possui seções e recursos acessíveis', () => {
  for (const id of ['inicio', 'projetos', 'sobre', 'experiencia', 'contato']) assert.match(html, new RegExp(`id="${id}"`));
  assert.match(html, /aria-expanded="false"/);
  assert.match(html, /meta name="description"/);
  assert.match(html, /<html lang="pt-BR"/);
});
test('oito projetos na ordem pedida', () => {
  const ids = [...js.matchAll(/^\s+id:'([^']+)',kind:/gm)].map(m => m[1]);
  assert.deepEqual(ids, ['mentor', 'rh', 'ticket', 'churn', 'melanoma', 'databricks', 'mmm', 'forecast']);
});
test('cada repositório apontado existe na curadoria do site', () => {
  const repoNames = ['mentor-de-dados', 'rag-rh', 'ticketai', 'Telco-Customer-Churn', 'Deteccao_cancer_de_pele', 'retreino_desloc_databricks', 'marketing-mix-model-media-spend', 'case_forecasting_m5'];
  for (const name of repoNames) assert.ok(js.includes(`repo:'${name}'`), name);
});
test('não há projetos fictícios ou dados desatualizados', () => {
  assert.doesNotMatch(js, /NBA Player Performance|projetosWip|present.*Vale|jan\/2026 — atual/);
  assert.match(js, /jan\/2026 — dez\/2026/);
  assert.doesNotMatch(html, /curriculo\.docx|preloader|bgCanvas/);
});
test('responsividade e redução de movimento', () => {
  assert.match(css, /@media\(max-width:640px\)/);
  assert.match(css, /@media\(max-width:350px\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /grid-template-columns:1fr/);
});
