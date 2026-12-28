/* Dados autorais verificados nos repositórios públicos. Interface estática, sem credenciais nem métricas inventadas. */
'use strict';
const UI = {
  pt:{
    navProjects:'Projetos',navAbout:'Sobre',navExperience:'Experiência',navContact:'Contato',talk:'Vamos conversar',
    heroEyebrow:'ENGENHARIA DE IA',heroLine1:'Construindo',heroLine2:'inteligência',heroLine3:'aplicada.',
    heroDescription:'Sou Gustavo Sousa. Transformo modelos, dados e ideias em sistemas de IA que podem ser testados, avaliados e utilizados no mundo real.',
    seeProjects:'Ver projetos',heroFoot:'AGENTES · RAG · MACHINE LEARNING',scroll:'ROLE PARA EXPLORAR',
    projectsKicker:'TRABALHO SELECIONADO',projectsHeading:'Ideias viram<br/><em>engenharia.</em>',
    projectsIntro:'Aplicações e modelos que mostram o processo inteiro: problema, arquitetura, implementação, avaliação e entrega.',
    labKicker:'EXPERIMENTOS & PESQUISA',labIntro:'Outros projetos, de fine-tuning a séries temporais.',
    allWorkNote:'Cada projeto tem código e documentação públicos.',allRepositories:'Explorar todos os repositórios',
    approachKicker:'COMO EU PENSO',approachTitle:'Além do<br/><em>prompt.</em>',
    approachDescription:'Uma aplicação de IA só é boa quando funciona fora da demonstração. Meu foco é transformar possibilidades em software confiável.',
    step1Title:'Entender o problema',step1Desc:'Definir o que deve melhorar, como medir e quais são as restrições.',
    step2Title:'Projetar e construir',step2Desc:'Dados, modelos, APIs, interfaces, integrações e testes.',
    step3Title:'Avaliar e operar',step3Desc:'Evals, rastreabilidade, falhas, segurança, custo e evolução.',
    aboutKicker:'QUEM SOU',aboutHeading:'Engenheiro<br/><em>de IA.</em>',
    aboutLead:'Estou finalizando a graduação em Engenharia de Software na UNDB, atuo como pesquisador em Visão Computacional e tenho experiência em Análise de Dados e Automação na Vale.',
    aboutParagraph:'Trabalho na interseção entre IA Generativa, Machine Learning e engenharia de software. Gosto de compreender o problema, construir a solução e acompanhar o que acontece depois do deploy.',
    expKicker:'TRAJETÓRIA',expHeading:'Onde o trabalho<br/><em>aconteceu.</em>',
    contactKicker:'PRÓXIMA CONVERSA',contactHeading:'Tem um problema<br/><em>para resolver?</em>',
    contactCopy:'Aberto a oportunidades de Engenharia de IA e desenvolvimento de sistemas inteligentes, preferencialmente remotas.',
    emailMe:'Vamos conversar por e-mail',backTop:'VOLTAR AO INÍCIO ↑',
    outcome:'RESULTADO / MÉTRICA',source:'Ver código no GitHub',inside:'Sobre o projeto',expand:'Ver detalhes',collapse:'Fechar detalhes',preview:'PREVIEW / APLICAÇÃO REAL'
  },
  en:{
    navProjects:'Work',navAbout:'About',navExperience:'Experience',navContact:'Contact',talk:'Get in touch',
    heroEyebrow:'AI ENGINEERING',heroLine1:'Building',heroLine2:'intelligence',heroLine3:'that works.',
    heroDescription:'I’m Gustavo Sousa. I turn models, data and ideas into AI systems that can be tested, evaluated and used in the real world.',
    seeProjects:'Explore work',heroFoot:'AGENTS · RAG · MACHINE LEARNING',scroll:'SCROLL TO EXPLORE',
    projectsKicker:'SELECTED WORK',projectsHeading:'Ideas become<br/><em>engineering.</em>',
    projectsIntro:'Applications and models demonstrating the full journey: problem, architecture, implementation, evaluation and delivery.',
    labKicker:'EXPERIMENTS & RESEARCH',labIntro:'Other work, from fine-tuning to time series.',
    allWorkNote:'Every project has public code and documentation.',allRepositories:'Explore all repositories',
    approachKicker:'HOW I THINK',approachTitle:'Beyond the<br/><em>prompt.</em>',
    approachDescription:'An AI application is only good when it works beyond the demo. I focus on turning possibilities into reliable software.',
    step1Title:'Understand the problem',step1Desc:'Define what should improve, how to measure it and what the constraints are.',
    step2Title:'Design and build',step2Desc:'Data, models, APIs, interfaces, integrations and tests.',
    step3Title:'Evaluate and operate',step3Desc:'Evals, traces, failures, security, cost and iteration.',
    aboutKicker:'ABOUT ME',aboutHeading:'AI<br/><em>Engineer.</em>',
    aboutLead:'I am completing my Software Engineering degree at UNDB, conducting Computer Vision research and drawing on professional experience in Data Analysis and Automation at Vale.',
    aboutParagraph:'I work at the intersection of Generative AI, Machine Learning and software engineering. I like understanding the problem, building the solution and monitoring what happens after deployment.',
    expKicker:'EXPERIENCE',expHeading:'Where the work<br/><em>happened.</em>',
    contactKicker:'NEXT CONVERSATION',contactHeading:'Have a problem<br/><em>worth solving?</em>',
    contactCopy:'Open to AI Engineering and intelligent software opportunities, preferably remote.',
    emailMe:'Let’s talk by email',backTop:'BACK TO TOP ↑',
    outcome:'OUTCOME / EVALUATION',source:'View GitHub source',inside:'Inside the project',expand:'Show details',collapse:'Hide details',preview:'PREVIEW / ACTUAL APPLICATION'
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
  {date:'jan/2026 — jan/2027 (prev.)',dateEn:'Jan 2026 — Jan 2027 (expected)',role:'Estagiário de Análise de Dados',roleEn:'Data Analysis Intern',company:'Vale · Metais Ferrosos',companyEn:'Vale · Ferrous Metals',text:'Power BI conectado a dados no Azure para acompanhamento da programação D+1. Automação preventiva de capacidade do SharePoint com Power Automate e aplicativo Power Apps para simplificar a geração de cards operacionais.',textEn:'Power BI dashboards backed by Azure data for D+1 planning. Preventive SharePoint storage alerts using Power Automate and a Power Apps tool simplifying operational card creation.',tags:['Power BI','Azure','Power Automate','Power Apps']},
  {date:'ago/2026 — dez/2026',dateEn:'Aug 2026 — Dec 2026',role:'Embaixador Estudantil do Google 2026',roleEn:'Google Student Ambassador 2026',company:'Google · Programa Educacional / Voluntariado',companyEn:'Google · Educational Program / Volunteering',text:'Participei da comunidade nacional de estudantes embaixadores do Google 2026, dedicada à troca de experiências e à capacitação digital em Inteligência Artificial, incluindo o Google Gemini e o desenvolvimento de competências tecnológicas e de liderança.',textEn:'Participated in Google’s 2026 student ambassadors community, focused on knowledge sharing and digital learning about Artificial Intelligence, including Google Gemini and technology and leadership skills.',tags:['Google Gemini','Inteligência Artificial','Comunidade','Liderança']},
  {date:'set/2025 — nov/2025',dateEn:'Sep 2025 — Nov 2025',role:'Estagiário de Análise de Dados',roleEn:'Data Analysis Intern',company:'Personal Prime',companyEn:'Personal Prime',text:'Correção de inconsistências e atualização em dashboard comercial com TypeScript, Tailwind e APIs de GestãoClick e Kommo. Reconstrução de loja Shopify, manutenção de landing pages e trabalho com Supabase, Scrum e Jira.',textEn:'Fixed data consistency and refresh issues in a TypeScript/Tailwind sales dashboard using GestãoClick and Kommo APIs. Rebuilt a Shopify store, maintained landing pages, and worked with Supabase, Scrum, and Jira.',tags:['TypeScript','APIs','Shopify','Jira']}
];

const featureHost=document.querySelector('#featuredProjects');
const labHost=document.querySelector('#labProjects');
const expHost=document.querySelector('#experienceList');
const menuButton=document.querySelector('#menuButton');
const nav=document.querySelector('#mainNav');
const languageButton=document.querySelector('#languageButton');
const UP_RIGHT_ICON = '<svg class="external-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 17 17 7M7 7h10v10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const escapeHTML=v=>String(v).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const localMemory={get:(key)=>{try{return localStorage.getItem(key)}catch{return null}},set:(key,v)=>{try{localStorage.setItem(key,v)}catch{}}};
let language=localMemory.get('portfolio-language')==='en'?'en':'pt';
let revealObserver;
const screenshotSource={mentor:'assets/mentor-interface-hq.png',rh:'assets/rh-interface.webp',churn:'assets/churn-interface.webp'};
function getProjectData(p){const en=language==='en';return {title:en?(p.nameEn||p.name):p.name,summary:en?p.summaryEn:p.summary,kind:en?p.kindEn:p.kind,metric:en?p.metricEn:p.metric,note:en?p.metricNoteEn:p.metricNote,points:en?p.pointsEn:p.points}}
function detail(p){const t=UI[language],m=getProjectData(p);return `<details class="case-details"><summary class="case-toggle">${escapeHTML(t.inside)} <span aria-hidden="true">+</span></summary><div class="case-panel"><ul>${m.points.map(x=>`<li>${escapeHTML(x)}</li>`).join('')}</ul></div></details>`}
function featureTitle(p){if(p.id==='mentor')return language==='en'?'Data <em>Mentor.</em>':'Mentor <em>de Dados.</em>';return language==='en'?'HR RAG <em>Assistant.</em>':'Assistente <em>RAG de RH.</em>'}
function renderFeature(p,index){const t=UI[language],m=getProjectData(p),repo=`https://github.com/GustavoSousa777/${p.repo}`,img=screenshotSource[p.id],fullImage=p.id==='mentor'?'assets/mentor-interface.webp':img;return `<article class="featured-case${index===1?' feature-dark':''} reveal" data-project="${p.id}"><div class="feature-copy"><span class="feature-index">FEATURED / ${String(index+1).padStart(2,'0')}</span><div class="feature-category">${escapeHTML(m.kind)}</div><h3>${featureTitle(p)}</h3><p>${escapeHTML(m.summary)}</p><div class="feature-outcome"><strong>${escapeHTML(m.metric)}</strong><small>${escapeHTML(m.note)}</small></div><div class="feature-actions"><a href="${repo}" rel="noopener noreferrer" target="_blank">${escapeHTML(t.source)} <span aria-hidden="true">${UP_RIGHT_ICON}</span></a></div>${detail(p)}</div><div class="feature-shot"><a class="feature-external" href="${repo}" rel="noopener noreferrer" target="_blank" aria-label="${escapeHTML(t.source)} — ${escapeHTML(m.title)}" title="GitHub: ${escapeHTML(m.title)}">${UP_RIGHT_ICON}</a><div class="browser-shell"><div class="browser-bar"><i></i><i></i><i></i><span>${p.id==='mentor'?'mentor-de-dados':'rag-rh'} / showcase</span></div><img class="browser-image" src="${img}" alt="${language==='en'?'Real interface of':'Interface real de'} ${escapeHTML(m.title)}" loading="lazy" decoding="async" width="1918" height="906"></div><a class="feature-shot-note" href="${fullImage}" target="_blank" rel="noopener noreferrer" aria-label="${language==='en'?'Open full-resolution screenshot':'Abrir captura de tela em resolução original'}: ${escapeHTML(m.title)}">${language==='en'?'VIEW FULL SIZE':'VER EM TAMANHO REAL'} ${UP_RIGHT_ICON}</a></div></article>`}
function renderLab(p,index){const t=UI[language],m=getProjectData(p);const repo=`https://github.com/GustavoSousa777/${p.repo}`;const cover=`assets/cover-${p.id}.svg`;const preferred=screenshotSource[p.id]||p.image||cover;return `<article class="lab-card reveal" data-project="${p.id}"><div class="lab-visual"><img src="${escapeHTML(preferred)}" data-fallback="${cover}" alt="${language==='en'?'Project image':'Imagem do projeto'}: ${escapeHTML(m.title)}" loading="lazy" decoding="async" width="780" height="450"><span class="lab-number">${String(index+1).padStart(2,'0')} / 08</span><a class="lab-external" href="${repo}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(t.source)} — ${escapeHTML(m.title)}">${UP_RIGHT_ICON}</a></div><div class="lab-content"><span class="lab-category">${escapeHTML(m.kind)}</span><h3>${escapeHTML(m.title)}</h3><p>${escapeHTML(m.summary)}</p><div class="lab-metric"><strong>${escapeHTML(m.metric)}</strong><span>${escapeHTML(m.note)}</span></div><div class="tags">${p.tags.slice(0,5).map(tag=>`<span>${escapeHTML(tag)}</span>`).join('')}</div><div class="lab-links"><a href="${repo}" rel="noopener noreferrer" target="_blank">${escapeHTML(t.source)} ${UP_RIGHT_ICON}</a></div>${detail(p)}</div></article>`}
function renderExperience(x){const en=language==='en';const role=en?x.roleEn:x.role;const company=en?x.companyEn:x.company;const text=en?x.textEn:x.text;const date=en?x.dateEn:x.date;return `<article class="experience-item reveal"><div class="experience-period">${escapeHTML(date)}</div><div class="experience-content"><h3>${escapeHTML(role)}</h3><span class="experience-company">${escapeHTML(company)}</span><p>${escapeHTML(text)}</p><div class="experience-chips">${x.tags.map(s=>`<span>${escapeHTML(s)}</span>`).join('')}</div></div></article>`}
function watchReveals(){if(revealObserver){revealObserver.disconnect();revealObserver=null;}const els=document.querySelectorAll('.reveal');if(!('IntersectionObserver'in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(el=>el.classList.add('is-visible'));return}revealObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}},{rootMargin:'0px 0px 70px 0px',threshold:.07});els.forEach(el=>revealObserver.observe(el))}
const trustedHTMLKeys=new Set(['projectsHeading','approachTitle','aboutHeading','expHeading','contactHeading']);
function render(){const t=UI[language];document.documentElement.lang=language==='en'?'en':'pt';document.title=language==='en'?'Gustavo Sousa — AI Engineer | Portfolio':'Gustavo Sousa — Engenheiro de IA | Portfólio';for(const el of document.querySelectorAll('[data-i18n]')){let key=el.dataset.i18n;if(t[key]!==undefined){if(trustedHTMLKeys.has(key))el.innerHTML=t[key];else el.textContent=t[key]}}featureHost.innerHTML=PROJECTS.slice(0,2).map(renderFeature).join('');labHost.innerHTML=PROJECTS.slice(2).map((p,i)=>renderLab(p,i+2)).join('');expHost.innerHTML=EXPERIENCES.map(renderExperience).join('');languageButton.textContent=language==='pt'?'EN':'PT';languageButton.setAttribute('aria-label',language==='pt'?'Switch to English':'Mudar para português');for(const img of document.querySelectorAll('img[data-fallback]'))img.addEventListener('error',()=>{const fallback=img.dataset.fallback;if(fallback && !img.src.endsWith(fallback))img.src=fallback},{once:true});watchReveals()}
function closeMenu(){nav.classList.remove('is-open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Abrir menu')}
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')});
for(const link of nav.querySelectorAll('a'))link.addEventListener('click',closeMenu);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menuButton.contains(e.target))closeMenu()});
matchMedia('(min-width:761px)').addEventListener?.('change',e=>{if(e.matches)closeMenu()});
languageButton.addEventListener('click',()=>{language=language==='pt'?'en':'pt';localMemory.set('portfolio-language',language);render()});
const progress=document.getElementById('scrollProgress');let ticking=false;
function updateProgress(){const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.transform=`scaleX(${max>0?Math.max(0,Math.min(1,scrollY/max)):0})`;ticking=false}
window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(updateProgress)}},{passive:true});
document.getElementById('year').textContent=String(new Date().getFullYear());
// Mark only after inserting content; no invisible content if a script fails.
render();document.documentElement.classList.add('js');updateProgress();
