# Gustavo Sousa — AI Engineering Portfolio

Portfólio pessoal de Gustavo Sousa, com uma abordagem híbrida: **abertura cinematográfica com escultura WebGL** e **estudos de caso organizados para recrutadores**.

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
- `hero-webgl.js`: escultura de duas estruturas toroidais com iluminação simulada no fragment shader WebGL. Sem biblioteca adicional, sem requisições externas. Com fallback CSS visível quando GPU/WebGL estiver indisponível; WebGL desativado em telas pequenas e modo economia de dados.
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
node --check hero-webgl.js
node --test tests/site.test.mjs
```

Testes de navegador e capturas visuais foram realizados em Chromium/Playwright. O CI no GitHub executa os testes estáticos automaticamente.

## Publicação

Netlify com repositório `GustavoSousa777/Portfolio_AI_Engineer`, branch `main`, diretório de publicação `.` e sem build. A pasta `.netlify` não é versionada.

## Origem dos dados

As métricas dos projetos vêm de seus repositórios públicos. Modelos preditivos são apresentados com resultados em datasets de avaliação; não são promessas de produção. Nenhum dado mockado é usado.
