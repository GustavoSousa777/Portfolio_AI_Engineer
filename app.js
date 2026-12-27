/* Portfolio content: manually curated from documented repositories. No mock metrics. */
const STRINGS = {
  pt: {
    skip:'Pular para o conteúdo',navHome:'Início',navProjects:'Projetos',navAbout:'Sobre',navExperience:'Experiência',navContact:'Contato',talk:'Vamos conversar ↗',
    heroEyebrow:'ENGENHARIA DE IA · SISTEMAS INTELIGENTES',hello:'Olá, eu sou Gustavo Sousa.',heroLine1:'Construo IA que',heroLine2:'vira produto real.',
    heroDescription:'Da arquitetura à produção: agentes de IA, RAG, aplicações com LLMs e Machine Learning, desenvolvidos com engenharia, avaliação e foco no problema de negócio.',
    talkShort:'Contato',seeProjects:'Explorar projetos',remote:'Aberto a oportunidades remotas',artHeading:'DO DADO À APLICAÇÃO',artInput:'Contexto & dados',artOutput:'API & experiência',artBottom:'Avaliação · testes · observabilidade',scroll:'Role para explorar ↓',
    proof1:'testes automatizados · Mentor de Dados',proof2:'questões de avaliação · RAG de RH',proof3:'recall em teste · Churn',projectsKicker:'TRABALHOS SELECIONADOS',projectsHeading:'Projetos feitos para',projectsAccent:'funcionar de verdade.',
    projectsIntro:'Arquiteturas, aplicações e modelos com código aberto, decisões técnicas e resultados documentados.',cases:'projetos',
    moreGitHub:'Outros experimentos e estudos estão disponíveis no meu GitHub.',allRepositories:'Ver todos os repositórios ↗',aboutKicker:'SOBRE MIM',aboutHeading:'Entre pesquisa, código e produto.',
    aboutLead:'Sou graduando em Engenharia de Software na UNDB, com experiência em dados na Vale e atuação em pesquisa aplicada em Visão Computacional.',
    aboutParagraph:'Meu trabalho conecta Machine Learning e IA Generativa à engenharia de software: construo APIs, integro bancos e ferramentas, avalio modelos e estruturo aplicações que podem ser mantidas, testadas e evoluídas. Tenho especial interesse em agentes, RAG e sistemas de IA confiáveis.',
    stackAI:'IA aplicada',stackSoftware:'Engenharia de software',expKicker:'TRAJETÓRIA',expHeading:'Experiência que virou entrega.',expIntro:'Entregas em software, dados, automação e visão computacional aplicada.',
    contactKicker:'VAMOS CONVERSAR',contactHeading:'Vamos construir algo',contactAccent:'que faça diferença.',contactCopy:'Aberto a oportunidades em Engenharia de IA, aplicações com LLMs e Machine Learning, preferencialmente remotas.',emailMe:'Enviar e-mail',backTop:'Voltar ao topo ↑',
    caseOpen:'Ver detalhes',caseClose:'Ocultar detalhes',repository:'Código no GitHub',caseResult:'Resultado documentado',demo:'Ver demonstração'
  },
  en: {
    skip:'Skip to content',navHome:'Home',navProjects:'Projects',navAbout:'About',navExperience:'Experience',navContact:'Contact',talk:'Get in touch ↗',
    heroEyebrow:'AI ENGINEERING · INTELLIGENT SYSTEMS',hello:"Hi, I'm Gustavo Sousa.",heroLine1:'I build AI that',heroLine2:'becomes real products.',
    heroDescription:'From architecture to production: AI agents, RAG, LLM applications, and Machine Learning built with engineering discipline, evaluation, and business goals in mind.',
    talkShort:'Contact',seeProjects:'Explore projects',remote:'Open to remote opportunities',artHeading:'FROM DATA TO PRODUCT',artInput:'Context & data',artOutput:'API & experience',artBottom:'Evaluation · tests · observability',scroll:'Scroll to explore ↓',
    proof1:'automated tests · Data Mentor',proof2:'evaluation questions · HR RAG',proof3:'test recall · Churn',projectsKicker:'SELECTED WORK',projectsHeading:'Projects built to',projectsAccent:'work in the real world.',
    projectsIntro:'Architectures, applications, and models with open source code, technical decisions, and documented results.',cases:'projects',
    moreGitHub:'More experiments and studies are available on my GitHub.',allRepositories:'Browse repositories ↗',aboutKicker:'ABOUT ME',aboutHeading:'Between research, code, and product.',
    aboutLead:'I am a Software Engineering undergraduate at UNDB, with data experience at Vale and applied computer vision research.',
    aboutParagraph:'My work bridges Machine Learning and Generative AI with software engineering: I build APIs, integrate databases and tools, evaluate models, and develop applications that can be tested, maintained, and improved. I am particularly interested in agents, RAG, and dependable AI systems.',
    stackAI:'Applied AI',stackSoftware:'Software engineering',expKicker:'BACKGROUND',expHeading:'Experience turned into impact.',expIntro:'Practical work in software, data, automation, and applied computer vision.',
    contactKicker:'LET’S TALK',contactHeading:"Let’s build something",contactAccent:'that makes a difference.',contactCopy:'Open to opportunities in AI Engineering, LLM applications, and Machine Learning, preferably remote.',emailMe:'Send an email',backTop:'Back to top ↑',
    caseOpen:'View details',caseClose:'Hide details',repository:'View source',caseResult:'Documented result',demo:'View demo'
  }
};
const PROJECTS = [
  {
    id:'mentor',kind:'IA GENERATIVA / AGENTES',kindEn:'GENERATIVE AI / AGENTS',name:'Mentor de Dados',nameEn:'Data Mentor',
    summary:'Assistente de carreira com RAG, memória de conversa, orquestração em LangGraph e API FastAPI. Implementação com testes, avaliações de recuperação e deploy na AWS.',
    summaryEn:'Career assistant with RAG, conversation memory, LangGraph orchestration, and a FastAPI backend. Includes tests, retrieval evaluations, and AWS deployment.',
    metric:'101 testes automatizados',metricEn:'101 automated tests',metricNote:'Hit@5 e MRR para avaliar a recuperação',metricNoteEn:'Hit@5 and MRR to evaluate retrieval',
    tags:['Python','LangGraph','RAG','FastAPI','AWS'],repo:'mentor-de-dados',visual:'mentor',art:'RAG',image:'https://raw.githubusercontent.com/GustavoSousa777/mentor-de-dados/main/docs/demo-desktop.gif',
    points:['Pipeline com classificação de intenção, busca semântica e resposta contextual.','Testes automatizados com pytest e integração contínua no GitHub Actions.','Aplicação publicada na AWS EC2; métricas de retrieval documentadas no repositório.'],
    pointsEn:['Intent classification, semantic search, and contextual answer generation.','Automated pytest suite and GitHub Actions continuous integration.','Deployed on AWS EC2; retrieval metrics documented in the repository.']
  },
  {
    id:'rh',kind:'ENGENHARIA DE IA / FULL-STACK',kindEn:'AI ENGINEERING / FULL-STACK',name:'Assistente RAG de RH',nameEn:'HR RAG Assistant',
    summary:'Chat de políticas internas com respostas fundamentadas no manual, citações por seção e página, streaming, busca vetorial e proteções de segurança.',
    summaryEn:'Internal policy assistant with answers grounded in a manual, section and page citations, streaming, vector search, and security controls.',
    metric:'35 perguntas de avaliação',metricEn:'35 evaluation questions',metricNote:'Retrieval, fidelidade, recusa e latência',metricNoteEn:'Retrieval, faithfulness, refusals, and latency',
    tags:['Next.js','TypeScript','Gemini','pgvector','Vercel AI SDK'],repo:'rag-rh',visual:'rh',art:'RH',image:'https://raw.githubusercontent.com/GustavoSousa777/rag-rh/main/docs/visual.png',
    points:['Ingestão de PDF em chunks por seção e embeddings armazenados em PostgreSQL/pgvector.','Validação de entradas, rate limiting e proteção contra prompt injection.','Testes Vitest, pipeline de CI/CD e avaliações de respostas e fontes.'],
    pointsEn:['Section-aware PDF ingestion and embeddings stored in PostgreSQL/pgvector.','Input validation, rate limiting, and prompt-injection defenses.','Vitest suite, CI/CD, and evaluations of answer quality and citations.']
  },
  {
    id:'ticket',kind:'FINE-TUNING / LLM',kindEn:'FINE-TUNING / LLM',name:'TicketAI — LoRA & QLoRA',nameEn:'TicketAI — LoRA & QLoRA',
    summary:'Experimento de ajuste fino do Qwen2.5-0.5B para classificar chamados de TI por categoria e prioridade, comparando LoRA, QLoRA e modelo-base.',
    summaryEn:'Qwen2.5-0.5B fine-tuning experiment to categorize and prioritize IT support tickets, comparing LoRA, QLoRA, and the base model.',
    metric:'72,5% de acerto conjunto',metricEn:'72.5% joint accuracy',metricNote:'LoRA, 3 épocas, conjunto de validação',metricNoteEn:'LoRA, 3 epochs, validation set',
    tags:['Qwen','LoRA','QLoRA','Python','PEFT'],repo:'ticketai',visual:'ticket',art:'LLM',image:'https://raw.githubusercontent.com/GustavoSousa777/ticketai/main/docs/screenshots/comparacao.png',
    points:['Dataset sintético de 300 chamados, com divisões de treino, validação e teste.','Treinamento de adaptadores com TRL/PEFT, controle de vazamento e comparação entre protocolos.','Resultados apresentados na validação; não se trata de desempenho comprovado em chamados reais.'],
    pointsEn:['Synthetic set of 300 tickets split into training, validation, and testing.','Adapter training with TRL/PEFT, leakage controls, and protocol comparisons.','Reported metric is on validation; real-world ticket performance has not been established.']
  },
  {
    id:'churn',kind:'MACHINE LEARNING / MLOPS',kindEn:'MACHINE LEARNING / MLOPS',name:'Telco Customer Churn',nameEn:'Telco Customer Churn',
    summary:'Pipeline preditivo com XGBoost e limiar calibrado para identificar clientes com maior risco de cancelamento. API FastAPI, interface Gradio, MLflow e Docker.',
    summaryEn:'XGBoost prediction pipeline with a calibrated decision threshold for identifying at-risk customers. FastAPI, Gradio, MLflow, and Docker.',
    metric:'79,9% recall · ROC-AUC 0,848',metricEn:'79.9% recall · ROC-AUC 0.848',metricNote:'1.409 clientes no conjunto de teste',metricNoteEn:'1,409 customers in the test set',
    tags:['XGBoost','FastAPI','MLflow','Docker','Azure'],repo:'Telco-Customer-Churn',visual:'churn',art:'ML',image:'https://raw.githubusercontent.com/GustavoSousa777/Telco-Customer-Churn/main/assets/demo.gif',
    points:['Comparação entre Regressão Logística, Random Forest e XGBoost, com busca de hiperparâmetros via Optuna.','Pipeline reprodutível, API REST, testes e rastreamento de experimentos.','Aplicação implantada anteriormente no Azure Container Apps; demonstração online não está mais disponível.'],
    pointsEn:['Comparison of Logistic Regression, Random Forest, and XGBoost with Optuna tuning.','Reproducible pipeline, REST API, tests, and experiment tracking.','Previously deployed to Azure Container Apps; the live demo is no longer available.']
  },
  {
    id:'melanoma',kind:'VISÃO COMPUTACIONAL / PESQUISA',kindEn:'COMPUTER VISION / RESEARCH',name:'Detecção de Melanoma',nameEn:'Melanoma Detection',
    summary:'Pesquisa acadêmica com HAM10000, extração de características usando ResNet18 e classificação binária com MLP. Pré-processamento, augmentation e SMOTE.',
    summaryEn:'Academic research with HAM10000, ResNet18 feature extraction, and an MLP binary classifier. Preprocessing, augmentation, and SMOTE.',
    metric:'91,6% acurácia em teste',metricEn:'91.6% test accuracy',metricNote:'Sensibilidade 60,5% · não validado clinicamente',metricNoteEn:'60.5% sensitivity · not clinically validated',
    tags:['PyTorch','ResNet18','OpenCV','Scikit-learn','MongoDB'],repo:'Deteccao_cancer_de_pele',visual:'melanoma',art:'CV',
    points:['Dataset de 10.015 imagens dermatoscópicas, com classificação melanoma versus não melanoma.','Extração de 512 características com transfer learning e treinamento de MLP.','Projeto acadêmico com limitações de sensibilidade; não é ferramenta de diagnóstico médico.'],
    pointsEn:['10,015 dermoscopic images classified as melanoma or non-melanoma.','512 features extracted with transfer learning and an MLP classifier.','Academic project with sensitivity limitations; not a medical diagnostic tool.']
  },
  {
    id:'databricks',kind:'DATA ENGINEERING / MLOPS',kindEn:'DATA ENGINEERING / MLOPS',name:'ML no Databricks',nameEn:'ML on Databricks',
    summary:'Estudo de caso end-to-end para previsão do preço de corridas: ingestão em Delta Lake, preparação, KNN, MLflow e disponibilização por endpoint REST.',
    summaryEn:'End-to-end case study for ride fare prediction: Delta Lake ingestion, preparation, KNN, MLflow, and REST endpoint deployment.',
    metric:'MAE ≈ R$ 1,50',metricEn:'MAE ≈ BRL 1.50',metricNote:'Modelo KNN com validação por reamostragem',metricNoteEn:'KNN model with resampling validation',
    tags:['Databricks','PySpark','Delta Lake','MLflow','Python'],repo:'retreino_desloc_databricks',visual:'databricks',art:'DBX',
    points:['Pipeline seguindo CRISP-DM com engenharia de atributos, EDA e modelagem.','Modelo registrado no MLflow e publicado como endpoint REST no Databricks.','Case educacional inspirado em uma empresa fictícia de mobilidade.'],
    pointsEn:['CRISP-DM pipeline with feature engineering, EDA, and modeling.','Model tracked in MLflow and deployed as a Databricks REST endpoint.','Educational case based on a fictional mobility company.']
  },
  {
    id:'mmm',kind:'MODELOS ESTATÍSTICOS / OTIMIZAÇÃO',kindEn:'STATISTICAL MODELING / OPTIMIZATION',name:'Marketing Mix Modeling',nameEn:'Marketing Mix Modeling',
    summary:'Modelo de contribuição de canais de mídia com adstock, saturação, NNLS e otimização de orçamento com SLSQP; visualização em Streamlit.',
    summaryEn:'Media channel attribution model with adstock, saturation, NNLS, and SLSQP budget optimization; Streamlit dashboard.',
    metric:'R² teste: 0,26',metricEn:'Test R²: 0.26',metricNote:'+19,9% de vendas projetadas, não realizadas',metricNoteEn:'+19.9% projected sales, not realized',
    tags:['Python','SciPy','NNLS','Streamlit','Plotly'],repo:'marketing-mix-model-media-spend',visual:'mmm',art:'MMM',
    points:['Transformações de adstock geométrico e saturação Hill, ajustadas com dados de treino.','Diagnóstico de resíduos, bootstrap em blocos e otimização SLSQP.','ROI com custos ilustrativos; estimativas dependem de hipóteses e não equivalem a causalidade comprovada.'],
    pointsEn:['Geometric adstock and Hill saturation fitted using training data only.','Residual diagnostics, block bootstrap, and SLSQP optimization.','ROI uses illustrative costs; estimates rely on assumptions and do not prove causality.']
  },
  {
    id:'forecast',kind:'SÉRIES TEMPORAIS / FORECASTING',kindEn:'TIME SERIES / FORECASTING',name:'M5 Demand Forecasting',nameEn:'M5 Demand Forecasting',
    summary:'Previsão hierárquica de demanda no varejo para 30.490 séries, comparando baselines sazonais, ETS, SARIMA e LightGBM em horizonte de 28 dias.',
    summaryEn:'Hierarchical retail demand forecasting across 30,490 series, comparing seasonal baselines, ETS, SARIMA, and LightGBM over 28 days.',
    metric:'WRMSSE 0,619',metricEn:'WRMSSE 0.619',metricNote:'LightGBM no holdout de 28 dias',metricNoteEn:'LightGBM on a 28-day holdout',
    tags:['LightGBM','Python','SARIMA','ETS','Forecasting'],repo:'case_forecasting_m5',visual:'forecast',art:'M5',image:'https://raw.githubusercontent.com/GustavoSousa777/case_forecasting_m5/main/reports/figures/comparacao_modelos.png',
    points:['Baselines e modelos estatísticos avaliados com métrica WRMSSE hierárquica.','LightGBM com features de lags, calendário, preços e eventos.','Redução de 17,7% do erro em relação ao melhor baseline no holdout documentado.'],
    pointsEn:['Baselines and statistical models evaluated with hierarchical WRMSSE.','LightGBM features from lagged sales, calendar, prices, and events.','17.7% error reduction versus the best baseline on the documented holdout.']
  }
];
const EXPERIENCES = [
  {date:'jun/2026 — atual',dateEn:'Jun 2026 — present',role:'Pesquisador em Visão Computacional e IA Aplicada',roleEn:'Applied Computer Vision & AI Researcher',company:'UNDB · Grupo de Pesquisa Aplicada',companyEn:'UNDB · Applied Research Group',text:'Desenvolvimento experimental de detecção de EPIs e zonas de risco no projeto Visão do Porto. Pipeline com modelos YOLO, rastreamento ByteTrack, APIs FastAPI e avaliações de detecção; protótipo acadêmico ainda não homologado para operação.',textEn:'Experimental PPE and risk-zone monitoring in the Port Vision project. YOLO detection, ByteTrack tracking, FastAPI integration, and detection evaluations; academic prototype not approved for operations.',tags:['Computer Vision','YOLO','FastAPI']},
  {date:'jan/2026 — dez/2026',dateEn:'Jan 2026 — Dec 2026',role:'Estagiário de Análise de Dados',roleEn:'Data Analysis Intern',company:'Vale · Metais Ferrosos',companyEn:'Vale · Ferrous Metals',text:'Power BI conectado a dados no Azure para acompanhamento da programação D+1. Automação preventiva de capacidade do SharePoint com Power Automate e aplicativo Power Apps para simplificar a geração de cards operacionais.',textEn:'Power BI dashboards backed by Azure data for D+1 planning. Preventive SharePoint storage alerts using Power Automate and a Power Apps tool simplifying operational card creation.',tags:['Power BI','Azure','Power Automate','Power Apps']},
  {date:'set/2025 — nov/2025',dateEn:'Sep 2025 — Nov 2025',role:'Estagiário de Análise de Dados',roleEn:'Data Analysis Intern',company:'Personal Prime',companyEn:'Personal Prime',text:'Correção de inconsistências e atualização em dashboard comercial com TypeScript, Tailwind e APIs de GestãoClick e Kommo. Reconstrução de loja Shopify, manutenção de landing pages e trabalho com Supabase, Scrum e Jira.',textEn:'Fixed data consistency and refresh issues in a TypeScript/Tailwind sales dashboard using GestãoClick and Kommo APIs. Rebuilt a Shopify store, maintained landing pages, and worked with Supabase, Scrum, and Jira.',tags:['TypeScript','APIs','Shopify','Jira']}
];
const grid = document.querySelector('#projectsGrid');
const experienceList = document.querySelector('#experienceList');
const languageButton = document.querySelector('#languageButton');
const themeButton = document.querySelector('#themeButton');
const menuButton = document.querySelector('#menuButton');
const nav = document.querySelector('#mainNav');
const safeStorage = {get(key){try{return localStorage.getItem(key)}catch{return null}},set(key,value){try{localStorage.setItem(key,value)}catch{}}};
let language = safeStorage.get('portfolio-language') === 'en' ? 'en' : 'pt';
let theme = safeStorage.get('portfolio-theme') === 'light' ? 'light' : 'dark';
let observer;
const escaped = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function projectCard(p,index){
  const english=language==='en',t=STRINGS[language];
  const title=english?(p.nameEn||p.name):p.name;
  const summary=english?p.summaryEn:p.summary;
  const metric=english?p.metricEn:p.metric;
  const note=english?p.metricNoteEn:p.metricNote;
  const bullets=english?p.pointsEn:p.points;
  const kind=english?p.kindEn:p.kind;
  const repoUrl=`https://github.com/GustavoSousa777/${p.repo}`;
  const cover=`assets/cover-${p.id}.svg`;
  const src=p.image||cover;
  const image=`<img class="project-screenshot" src="${src}" loading="lazy" decoding="async" alt="${escaped(english?'Project visual':'Visual do projeto')} — ${escaped(title)}" onerror="if(this.src.indexOf('cover-${p.id}.svg')===-1){this.onerror=null;this.src='${cover}'}else{this.hidden=true}">`;
  const feature=index<2?' project-card--featured':'';
  return `<article class="project-card${feature}" data-project="${p.id}">
    <div class="project-visual project-visual--${p.visual}" style="--card-bg:${visualGradient(p.visual)}"><div class="visual-abstract" aria-hidden="true">${escaped(p.art)}</div>${image}<span class="visual-number">PROJECT / ${String(index+1).padStart(2,'0')}</span><span class="visual-kind">${escaped(kind)}</span></div>
    <div class="project-content"><div class="project-topline"><span class="project-category">${escaped(kind)}</span><span class="project-index">${String(index+1).padStart(2,'0')} / 08</span></div><h3>${escaped(title)}</h3><p>${escaped(summary)}</p>
    <div class="project-metric"><span class="metric-glyph" aria-hidden="true">✦</span><div><strong>${escaped(metric)}</strong><span>${escaped(note)}</span></div></div>
    <div class="project-tags">${p.tags.map(tag=>`<span class="tag">${escaped(tag)}</span>`).join('')}</div>
    <div class="project-links"><a href="${repoUrl}" target="_blank" rel="noopener noreferrer" aria-label="${escaped(t.repository)} — ${escaped(title)}">${escaped(t.repository)} <span aria-hidden="true">↗</span></a><button class="case-toggle" type="button" aria-controls="details-${p.id}" aria-expanded="false">${escaped(t.caseOpen)} <span class="chevron" aria-hidden="true">⌄</span></button></div>
    <div class="case-panel" id="details-${p.id}" hidden><ul>${bullets.map(x=>`<li>${escaped(x)}</li>`).join('')}</ul></div></div></article>`;
}
function visualGradient(name){return ({mentor:'linear-gradient(125deg,#111b3e,#29215a)',rh:'linear-gradient(135deg,#391b2d,#4c1e31)',ticket:'linear-gradient(135deg,#102844,#1c4764)',churn:'linear-gradient(135deg,#201342,#35226d)',melanoma:'linear-gradient(135deg,#163147,#2a455d)',databricks:'linear-gradient(135deg,#452015,#772f18)',mmm:'linear-gradient(135deg,#103d35,#214d40)',forecast:'linear-gradient(135deg,#202e55,#344871)'})[name]||'#1a2444'}
function experienceCard(item){let en=language==='en';return `<article class="experience-item reveal"><div class="experience-period">${escaped(en?item.dateEn:item.date)}</div><div class="experience-content"><h3>${escaped(en?item.roleEn:item.role)}</h3><span class="experience-company">${escaped(en?item.companyEn:item.company)}</span><p>${escaped(en?item.textEn:item.text)}</p><div class="experience-chips">${item.tags.map(t=>`<span>${escaped(t)}</span>`).join('')}</div></div></article>`}
function render(){const t=STRINGS[language];document.documentElement.lang=language==='en'?'en':'pt';document.querySelectorAll('[data-i18n]').forEach(el=>{const value=t[el.dataset.i18n];if(value!==undefined)el.textContent=value});grid.innerHTML=PROJECTS.map(projectCard).join('');experienceList.innerHTML=EXPERIENCES.map(experienceCard).join('');languageButton.textContent=language==='pt'?'EN':'PT';languageButton.setAttribute('aria-label',language==='pt'?'Switch to English':'Mudar para português');document.title=language==='en'?'Gustavo Sousa | AI Engineer':'Gustavo Sousa | Engenheiro de IA';bindDetails();observeReveal()}
function bindDetails(){grid.querySelectorAll('.case-toggle').forEach(button=>button.addEventListener('click',()=>{const panel=document.getElementById(button.getAttribute('aria-controls'));const opened=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!opened));button.innerHTML=`${escaped(STRINGS[language][opened?'caseOpen':'caseClose'])} <span class="chevron" aria-hidden="true">⌄</span>`;panel.hidden=opened}))}
function observeReveal(){if(observer)observer.disconnect();const cards=document.querySelectorAll('.reveal');if(!('IntersectionObserver'in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){cards.forEach(x=>x.classList.add('is-visible'));return}observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}})},{threshold:.08,rootMargin:'0px 0px 80px 0px'});cards.forEach(x=>observer.observe(x))}
function setTheme(next){theme=next;document.documentElement.dataset.theme=theme;themeButton.setAttribute('aria-label',theme==='dark'?'Ativar tema claro':'Ativar tema escuro');document.getElementById('themeGlyph').textContent=theme==='dark'?'☀':'☾';safeStorage.set('portfolio-theme',theme)}
function closeMenu(){nav.classList.remove('is-open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Abrir menu')}
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')closeMenu()});
document.addEventListener('click',ev=>{if(!nav.contains(ev.target)&&!menuButton.contains(ev.target))closeMenu()});
window.matchMedia('(min-width: 761px)').addEventListener?.('change',ev=>{if(ev.matches)closeMenu()});
languageButton.addEventListener('click',()=>{language=language==='pt'?'en':'pt';safeStorage.set('portfolio-language',language);render()});
themeButton.addEventListener('click',()=>setTheme(theme==='dark'?'light':'dark'));
document.getElementById('year').textContent=String(new Date().getFullYear());
setTheme(theme);render();
