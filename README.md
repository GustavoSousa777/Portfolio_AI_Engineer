# Gustavo Sousa — AI Engineer Portfolio

Portfolio pessoal de Gustavo Sousa, com foco em **Engenharia de IA, agentes, RAG, Machine Learning e MLOps**.

**Site atual:** https://gustavosousa777.netlify.app  
**Repositório:** https://github.com/GustavoSousa777/Portfolio_AI_Engineer

## Destaques

- 8 projetos reais, na ordem definida para o perfil de Engenharia de IA: Mentor de Dados, RAG de RH, TicketAI, Telco Churn, Melanoma, Databricks, Marketing Mix Modeling e M5 Forecasting.
- Descrições e métricas conferidas nos repositórios originais; resultados experimentais identificados como tal.
- Layout responsivo para smartphones, tablets e desktop, sem scroll horizontal.
- Navegação móvel acessível, português/inglês, tema escuro/claro e painel expansível de detalhes.
- Identidade visual refeita a partir da proposta original: tipografia editorial Syne, roxo/ciano, rede neural vetorial, seções de respiro e vitrines maiores para os principais projetos.
- Transições e animações leves em CSS, respeitando `prefers-reduced-motion` e sem ocultar o conteúdo quando a animação não executa.
- Site estático, sem framework, sem dependências de build, sem dados mockados e sem necessidade de chaves de API.

## Executar localmente

Abra `index.html` diretamente no navegador ou rode um servidor local a partir desta pasta:

```bash
python -m http.server 8080
```

Acesse `http://localhost:8080`. Sem Node, npm, banco de dados ou variáveis de ambiente.

## Publicar no Netlify

No painel Netlify, vincule este repositório GitHub ao site existente `gustavosousa777` para habilitar deploy contínuo. **Não crie outro site** se quiser preservar o endereço atual.

- Repositório: `GustavoSousa777/Portfolio_AI_Engineer`
- Branch: `main`
- Build command: *(vazio)*
- Publish directory: `.`

Há um `netlify.toml` com essas configurações e cabeçalhos de segurança básicos. Como alternativa para um único deploy, envie os arquivos deste repositório pelo painel de deploy manual do Netlify.

## Conteúdo e manutenção

- `index.html`: estrutura semântica, SEO e seções.
- `styles.css`: identidade visual, temas, responsividade, animações.
- `app.js`: textos PT/EN, dados dos oito projetos, experiências e interações.
- `assets/neural-network.svg` e `assets/cover-*.svg`: ilustrações vetoriais originais e fallback de projeto.
- `assets/favicon.svg`: ícone do site.
- `tests/site.test.mjs`: verificações estáticas de estrutura, ordem e links dos projetos.

Os cartões usam capturas públicas dos próprios repositórios quando disponíveis e exibem capas SVG próprias quando a captura não existe ou a imagem externa falha. As capas representam conceitos técnicos, não telas simuladas. Tudo funciona como um site estático, sem exigir autenticação nem uma API.

## Testes

```bash
node --test tests/site.test.mjs
```

Os testes também rodam no GitHub Actions a cada push e pull request.

## Observações

- Os links GitHub são reais; a aplicação de Churn foi implantada anteriormente no Azure, mas a demonstração ao vivo não está mais disponível.
- As métricas de aprendizado de máquina são de conjuntos de avaliação e não representam garantias em dados de produção.
- O experimento de melanoma não é ferramenta de diagnóstico médico.
- Não foi reaproveitado o currículo `.docx` do ZIP antigo: sua versão não foi validada e poderia apresentar informações desatualizadas a recrutadores.

## Licença

Conteúdo e código autorais de Gustavo Pereira Sousa. Projetos vinculados podem ter licenças próprias, descritas em seus respectivos repositórios.
