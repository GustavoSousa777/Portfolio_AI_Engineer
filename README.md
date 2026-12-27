# Gustavo Sousa — AI Engineering Portfolio

Portfólio pessoal de Gustavo Sousa, com uma abordagem híbrida: **abertura cinematográfica com cérebro 3D ilustrado e conexões neurais animadas** e **estudos de caso organizados para recrutadores**.

**Site:** https://gustavosousa777.netlify.app  
**Repositório:** https://github.com/GustavoSousa777/Portfolio_AI_Engineer

## Projetos (ordem)

1. Mentor de Dados — RAG, LangGraph, AWS
2. Assistente RAG de RH — Next.js, Gemini, pgvector
3. TicketAI — fine-tuning LoRA/QLoRA
4. Telco Customer Churn — XGBoost, MLOps, Azure
5. Detecção de Melanoma — visão computacional acadêmica
6. Databricks Desloc — Delta Lake, MLflow e Model Serving
7. Marketing Mix Modeling — otimização experimental de orçamento
8. M5 Forecasting — séries temporais e LightGBM

## Implementação

- Site estático em HTML, CSS e JavaScript, sem APIs, trackers ou chaves sensíveis.
- `brain-network.js`: conexões e pulsos neurais animados em Canvas 2D, sobre uma arte 3D do cérebro otimizada em WebP transparente. Sem bibliotecas adicionais; a arte permanece visível sem JavaScript. A animação pausa fora da tela, respeita movimento reduzido, telas pequenas e economia de dados.
- Tipografia editorial, tema escuro de alto contraste e detalhes visuais em lavanda / marfim.
- Estudos de caso com métricas verificáveis e links para documentação original.
- Capturas reais dos projetos e uma foto do autor, otimizadas em WebP. O material de saúde é acadêmico e não é destinado a diagnóstico.
- Responsividade testada de 320 até 1440 pixels, navegação por teclado, rótulos acessíveis e `prefers-reduced-motion`.
- Alternância português/inglês, links externos com `rel="noopener noreferrer"`, política de cabeçalhos no Netlify.

## Executar localmente

```sh
python -m http.server 8080
```

Abra `http://localhost:8080`. Não é necessário instalar dependências para executar a página.

## Testes

```sh
node --check app.js
node --check brain-network.js
node --test tests/site.test.mjs
```

Testes de navegador e capturas visuais foram realizados em Chromium/Playwright. O CI no GitHub executa os testes estáticos automaticamente.

## Publicação

Netlify com repositório `GustavoSousa777/Portfolio_AI_Engineer`, branch `main`, diretório de publicação `.` e sem build. A pasta `.netlify` não é versionada.

## Origem dos dados

As métricas dos projetos vêm de seus repositórios públicos. Modelos preditivos são apresentados com resultados em datasets de avaliação; não são promessas de produção. Nenhum dado mockado é usado.

## Ajustes visuais e de conteúdo (dezembro de 2026)

- Cérebro 3D com atividade neural em violeta/ciano, substituindo escultura toroidal.
- Marquee de competências com duas cópias idênticas e separadores discretos: loop contínuo sem lacunas.
- Capturas originais em alta resolução para Mentor, RAG de RH e Churn, sem distorção em perspectiva.
- Links de GitHub em destaque visíveis nos dois casos principais; capturas abrem em tamanho real.
- Apresentação como Engenheiro de IA e estágio na Vale até janeiro de 2027 (previsão).
- Programa Embaixadores Estudantis do Google 2026 identificado como programa educacional/voluntariado.
