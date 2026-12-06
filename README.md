# Portfólio — Vitor Altmann

Site estático em HTML, CSS e módulos JavaScript, publicado no **GitHub Pages** em [vitoraltmann.dev](https://vitoraltmann.dev). Não há backend nem etapa de build da aplicação. Node.js e jsdom são usados apenas nos testes.

## Publicar um artigo

1. Adicione o PDF diretamente à pasta `pdfs/`, com um nome descritivo em inglês.
2. Cadastre título, data, resumo, tags, caminho do PDF e metadados em `js/posts.js`, seguindo as entradas existentes. Mantenha os artigos mais recentes primeiro.
3. Execute `npm test` e faça commit do PDF e dos metadados juntos.
4. Publique em `master`; o GitHub Pages disponibiliza o documento e sua página na seção **Artigos**.

O catálogo é local e versionado junto com os PDFs: a navegação não consulta a API do GitHub nem depende dos seus limites de requisição. Adicionar somente um PDF não cria mais um artigo automaticamente. Os testes verificam se todo PDF da raiz de `pdfs/` tem uma entrada e se os documentos referenciados existem. Notas complementares em subpastas não são artigos independentes.

## Desenvolvimento e validação

Use Node.js 24.15 ou superior na série 24 LTS para os testes JavaScript:

```sh
npm ci
npm test
python -m unittest discover -s tests -v
python -m http.server 8000
```

Abra `http://localhost:8000`. O servidor serve diretamente os mesmos arquivos publicados no Pages.

Rotas: `#home`, `#projects`, `#project/<id>`, `#articles`, `#article/<id>` e `#contact`. Links antigos `#blog` e `#post/<id>` continuam aceitos. Rotas por hash dispensam regras de rewrite no servidor.

## Hospedagem

A publicação usa GitHub Pages, com a branch `master` e a raiz do repositório como fonte. `CNAME` preserva o domínio `vitoraltmann.dev`; `.nojekyll` mantém a entrega dos arquivos estáticos sem processamento Jekyll. Não há configuração ou integração de publicação do portfólio com Vercel.

Referências a Vercel nos projetos apresentados descrevem a infraestrutura desses projetos, não a hospedagem deste portfólio. A sincronização de projetos continua independente da publicação de artigos.

## Fundo de código

`js/kernel-background.js` desenha em Canvas um trecho real de `__schedule()`, de `kernel/sched/core.c` do Linux. O destaque de linha é uma simulação visual; o navegador não executa o kernel. A posição acompanha a aba e a rolagem. O efeito respeita redução de movimento, pausa com a aba oculta e limita a resolução em telas de alta densidade. A versão Canvas não usa bibliotecas externas. Uma cena WebGL opcional em `js/kernel-scene.js` carrega Three.js de um CDN; o Canvas permanece como alternativa quando a cena não está disponível.

A origem e o hash do blob estão em `js/kernel-source.js`. Esse trecho mantém o aviso de copyright original e sua licença GPL-2.0-only está em `LICENSES/Linux-GPL-2.0.txt`; essa atribuição refere-se ao trecho do Linux.

## Sincronização de projetos do GitHub

Selecione repositórios públicos pelo tópico `portfolio` ou pela lista versionada em `scripts/project-repositories.json`. A seleção inicial da lista é PDV e Vetor ERP. Repositórios privados ou arquivados são ignorados.

Em cada repositório, mantenha `README.md` na raiz e as imagens diretamente em `.portfolio/`. Use `.portfolio/project.json` para definir `title`, `description`, `fullDescription`, `tags`, `category`, `featured`, `features`, `cover` e `gallery`. `cover` e `gallery` são nomes de imagens nessa pasta, não URLs. Formatos aceitos: WebP, PNG, JPG, JPEG e GIF. A capa é incluída como primeira imagem da galeria.

O campo opcional `demoUrl` aceita HTTPS; `null` oculta a demonstração (por exemplo, enquanto um deploy estiver pausado). Sem esse campo, é usado o Website do GitHub. Sem metadados próprios, a descrição vem do About do repositório. O README é exibido como texto Markdown selecionável, sem executar HTML.

O workflow **Sync portfolio projects** gera `js/github-projects.json` a cada seis horas, ou manualmente em Actions → Run workflow. Erros da API, metadados inválidos ou imagens ausentes preservam o catálogo anterior. Nenhum token vai ao navegador. A sincronização preserva o ID das entradas antigas e mantém seus textos/imagens quando a fonte não fornece substitutos; categorias, destaques e funcionalidades só são substituídos quando declarados no manifesto.

As capturas do PDV são históricas, reaproveitadas do catálogo anterior. As do Vetor ERP mostram a aplicação local com dados fictícios. A origem de cada conjunto está no README da respectiva pasta `.portfolio/`.

## Full Bash

Terminal simulado inteiramente no navegador. Use o botão de expansão para abrir o modo Full Bash. Em telas pequenas, o terminal compacto fica abaixo do conteúdo para não cobrir a leitura. Diretórios: `~/portfolio/projetos`, `~/portfolio/artigos`. Cada item oferece `README.md`; os artigos incluem referências PDF e nota técnica quando disponível. `cat` e `tail` leem os textos do catálogo; PDFs são abertos com `open`, não decodificados pelo terminal.

Exemplos:

```sh
cd ~/portfolio/projetos
ls
cat ~/portfolio/README.md | grep -i rust
head -n 5 ~/portfolio/README.md
history
cat ~/.bash_history
export-history
```

Tab completa comandos e caminhos; ↑/↓ recuperam comandos; Ctrl+L limpa a tela; Ctrl+C cancela a entrada; Escape sai da tela cheia. Ctrl+F foca o terminal com `grep -i`. O grep faz busca literal, com -i, -n e -v. `help` lista os comandos. Não é um interpretador Bash completo: não executa programas, substituições, scripts ou redirecionamentos.

O histórico permanece em sessionStorage na aba, limitado a 500 entradas, e pode ser baixado em `portfolio-bash-history.txt`. `history -c` limpa o histórico. Os comandos são locais e não são enviados ao servidor.
