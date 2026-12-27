import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const js = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');

test('seções, acessibilidade e identidade profissional', () => {
  for (const id of ['inicio', 'projetos', 'sobre', 'experiencia', 'contato']) assert.match(html, new RegExp(`id="${id}"`));
  assert.match(html, /aria-expanded="false"/);
  assert.match(html, /meta name="description"/);
  assert.match(html, /<html lang="pt-BR"/);
  assert.match(html, /Engenharia de IA/);
  assert.match(html, /assets\/neural-network.svg/);
});

test('oito projetos na ordem solicitada', () => {
  const ids = [...js.matchAll(/^\s+id:'([^']+)',kind:/gm)].map(m => m[1]);
  assert.deepEqual(ids, ['mentor', 'rh', 'ticket', 'churn', 'melanoma', 'databricks', 'mmm', 'forecast']);
});

test('todos os projetos apontam para repositórios reais', () => {
  const repoNames = ['mentor-de-dados', 'rag-rh', 'ticketai', 'Telco-Customer-Churn', 'Deteccao_cancer_de_pele', 'retreino_desloc_databricks', 'marketing-mix-model-media-spend', 'case_forecasting_m5'];
  for (const name of repoNames) assert.ok(js.includes(`repo:'${name}'`), name);
});

test('nenhum projeto fictício ou estágio desatualizado', () => {
  assert.doesNotMatch(js, /NBA Player Performance|projetosWip|present.*Vale|jan\/2026 — atual/);
  assert.match(js, /jan\/2026 — dez\/2026/);
  assert.doesNotMatch(html, /curriculo\.docx|preloader|bgCanvas/);
});

test('capas gráficas de todos os projetos existem e não dependem de imagens externas', () => {
  const ids = ['mentor', 'rh', 'ticket', 'churn', 'melanoma', 'databricks', 'mmm', 'forecast'];
  for (const id of ids) assert.ok(existsSync(new URL(`../assets/cover-${id}.svg`, import.meta.url)), id);
});

test('responsividade, renderização progressiva e respeito a movimento reduzido', () => {
  assert.match(css, /@media\(max-width:600px\)/);
  assert.match(css, /@media\(max-width:350px\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /grid-template-columns:1fr/);
  assert.doesNotMatch(css, /\.reveal\s*\{\s*opacity:0/);
});
