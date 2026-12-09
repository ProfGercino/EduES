# 01 — VISÃO GERAL DO PROJETO EduES

**Projeto:** EduES — Abordagem Híbrida de Ensino  
**Documento:** 01-VISAO-GERAL.md  
**Versão:** 1.0  
**Status:** Documento inicial  
**Data:** Dezembro de 2026

---

## 1. Identificação do Projeto

O EduES é um portal web desenvolvido para disponibilizar informações, orientações e materiais relacionados à proposta de abordagem híbrida de ensino de Engenharia de Software.

Do ponto de vista tecnológico, o projeto consiste em uma aplicação web com páginas HTML independentes, folhas de estilo CSS e recursos de programação desenvolvidos em TypeScript, utilizando Vite como ferramenta de desenvolvimento e compilação.

A aplicação é organizada para execução em navegadores web e publicação por meio do GitHub Pages, com automatização do processo de compilação e implantação utilizando GitHub Actions.

O desenvolvimento adota uma estrutura simples e modular, buscando facilitar a manutenção, a inclusão de novas páginas e a evolução dos recursos disponibilizados pelo portal.

## 2. Finalidade do Software

A finalidade do software é disponibilizar um ambiente web para consulta de informações e acesso a materiais digitais.

Sob a perspectiva tecnológica, o EduES deverá oferecer:

- Apresentação estruturada das informações.
- Navegação entre diferentes páginas.
- Disponibilização de documentos para consulta e download.
- Acesso a conteúdos audiovisuais externos.
- Organização de imagens e demais recursos estáticos.
- Interface adaptável a diferentes dispositivos.
- Facilidade de manutenção e ampliação da estrutura do portal.

O software deverá ser desenvolvido de maneira que a inclusão de novos conteúdos e páginas não comprometa a organização e o funcionamento dos recursos existentes.

## 3. Objetivos do Projeto

### 3.1 Objetivo geral

Construir e manter um portal web utilizando tecnologias modernas de desenvolvimento front-end, com organização modular, código documentado, recursos de qualidade e processo automatizado de publicação.

### 3.2 Objetivos específicos

- Estabelecer uma arquitetura adequada ao porte e às necessidades do portal.
- Organizar os arquivos e diretórios segundo suas responsabilidades.
- Utilizar HTML5 para estruturar as páginas.
- Utilizar CSS3 para apresentação visual e responsividade.
- Utilizar TypeScript para implementar funcionalidades programáveis.
- Utilizar Vite para desenvolvimento local e compilação.
- Utilizar Git para controle de versão.
- Utilizar GitHub como repositório remoto do projeto.
- Automatizar a compilação e publicação utilizando GitHub Actions.
- Disponibilizar a aplicação por meio do GitHub Pages.
- Estabelecer procedimentos para testes, manutenção e evolução do software.

## 4. Escopo do Projeto

O projeto contempla exclusivamente a dimensão tecnológica relacionada à construção, organização, execução, teste, publicação e manutenção do portal.

### 4.1 Funcionalidades contempladas na versão inicial

A versão inicial do EduES contempla:

1. Página inicial para apresentação do portal.
2. Página destinada à disponibilização de orientações.
3. Página destinada à apresentação de conteúdos audiovisuais.
4. Navegação entre as páginas.
5. Exibição de imagens e elementos gráficos.
6. Disponibilização de documentos digitais para download.
7. Acesso a conteúdos hospedados em plataformas externas.
8. Apresentação adaptável a diferentes tamanhos de tela.

### 4.2 Funcionalidades previstas para evolução

Poderão ser incorporadas futuramente:

- Ampliação da quantidade de páginas.
- Organização dos conteúdos por categorias.
- Pesquisa de informações.
- Componentes reutilizáveis de interface.
- Melhorias na navegação.
- Aprimoramentos de acessibilidade.
- Otimização do desempenho.
- Automatização de testes.
- Mecanismos de gerenciamento de conteúdo, caso sejam necessários.

A inclusão dessas funcionalidades dependerá de avaliação técnica e atualização dos requisitos do projeto.

### 4.3 Funcionalidades fora do escopo inicial

Não fazem parte da primeira versão:

- Cadastro de usuários.
- Autenticação e controle de acesso.
- Área administrativa.
- Banco de dados.
- Publicação dinâmica de conteúdos por usuários.
- API própria para integração com outros sistemas.
- Aplicativo móvel independente.

A ausência dessas funcionalidades é uma decisão de escopo inicial e não representa uma limitação definitiva da evolução do projeto.

## 5. Tecnologias Utilizadas

A implementação inicial utiliza tecnologias voltadas ao desenvolvimento de aplicações web.

### 5.1 HTML5

Responsável pela estruturação e organização semântica das páginas.

Será utilizado para definir os elementos de apresentação, navegação, conteúdo, imagens, links e demais componentes estruturais do portal.

### 5.2 CSS3

Responsável pela apresentação visual das páginas.

Será utilizado para definir:

- Cores e tipografia.
- Espaçamentos e alinhamentos.
- Organização dos elementos.
- Layout das páginas.
- Comportamento responsivo.
- Efeitos visuais e interações de apresentação.

### 5.3 TypeScript

Linguagem utilizada para implementar funcionalidades programáveis no front-end.

O TypeScript acrescenta verificação estática de tipos ao JavaScript, contribuindo para a organização e manutenção do código.

### 5.4 Vite

Ferramenta utilizada para o ambiente de desenvolvimento e compilação da aplicação.

Suas responsabilidades incluem:

- Inicialização do servidor de desenvolvimento.
- Processamento dos arquivos TypeScript e CSS.
- Compilação da aplicação.
- Organização dos arquivos destinados à publicação.
- Geração do diretório de distribuição `dist`.

O Vite também permite configurar múltiplas páginas HTML como entradas independentes de compilação.

### 5.5 Git

Sistema de controle de versão utilizado para acompanhar as alterações realizadas no código-fonte.

Permite registrar modificações, recuperar versões anteriores e organizar o desenvolvimento.

### 5.6 GitHub

Plataforma utilizada para hospedagem do repositório remoto e gerenciamento do código-fonte.

### 5.7 GitHub Actions

Ferramenta utilizada para automatizar tarefas relacionadas à integração e publicação do projeto.

O fluxo atualmente configurado realiza:

1. Obtenção do código-fonte.
2. Configuração do ambiente Node.js.
3. Instalação das dependências.
4. Compilação da aplicação.
5. Preparação dos arquivos de distribuição.
6. Publicação no GitHub Pages.

### 5.8 GitHub Pages

Serviço utilizado para hospedagem e disponibilização pública da versão compilada do portal.

A publicação utiliza os arquivos gerados no diretório `dist`.

## 6. Características Arquiteturais

### 6.1 Modelo arquitetural

O EduES adota inicialmente uma arquitetura web estática multipágina, com organização modular dos recursos e separação entre estrutura, apresentação e funcionalidades programáveis.

As páginas HTML são independentes e podem ser acessadas por meio de seus respectivos endereços.

O Vite é responsável por processar as páginas e seus recursos durante o processo de compilação.

### 6.2 Organização em camadas

A separação lógica dos elementos considera três responsabilidades principais:

**Estrutura — HTML5**

Define a organização e a semântica das páginas.

**Apresentação — CSS3**

Define a identidade visual, o posicionamento e a adaptação dos elementos da interface.

**Comportamento — TypeScript**

Implementa as funcionalidades programáveis e as interações disponibilizadas pela aplicação.

Essa separação busca reduzir o acoplamento entre estrutura, apresentação e comportamento.

### 6.3 Arquitetura multipágina

O portal utiliza páginas HTML independentes.

Na implementação inicial, estão configuradas as seguintes entradas:

- `index.html`: página inicial.
- `orientacoes.html`: página de orientações.
- `videoaulas.html`: página de conteúdos audiovisuais.

A configuração dessas entradas encontra-se no arquivo `vite.config.ts`.

### 6.4 Distribuição estática

O processo de compilação gera os arquivos finais no diretório `dist`.

Esse diretório contém os recursos necessários para disponibilização do portal, sem exigir um servidor de aplicação próprio ou banco de dados na versão inicial.

### 6.5 Publicação automatizada

A publicação está configurada por meio do arquivo:

`.github/workflows/deploy.yml`

O fluxo utiliza GitHub Actions para compilar e disponibilizar a aplicação no GitHub Pages.

## 7. Estrutura Tecnológica Atual

A estrutura inicial do projeto está organizada da seguinte maneira:

```text
EduES/
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── documents/
│
├── public/
│   ├── docs/
│   ├── images/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   ├── main.ts
│   ├── counter.ts
│   └── style.css
│
├── index.html
├── orientacoes.html
├── videoaulas.html
│
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
├── .gitignore
└── README.md
```

O diretório `documents/` será utilizado para armazenar a documentação técnica relacionada ao desenvolvimento, à arquitetura e às tecnologias utilizadas no projeto.

O diretório `public/` contém recursos estáticos disponibilizados durante a compilação, incluindo documentos e imagens.

O diretório `src/` contém os arquivos-fonte utilizados no desenvolvimento da aplicação.

Os arquivos HTML localizados na raiz representam as páginas de entrada da aplicação.

Os arquivos de configuração controlam as dependências, o comportamento do TypeScript, a compilação e a publicação.

Os diretórios `node_modules/` e `dist/` são gerados durante a instalação das dependências e a compilação, respectivamente, não sendo considerados parte do código-fonte principal.

## 8. Ambiente de Desenvolvimento

O ambiente de desenvolvimento utiliza Node.js e npm para gerenciamento das dependências e execução dos comandos do projeto.

Os principais comandos disponibilizados são:

### 8.1 Instalação das dependências

```bash
npm ci
```

Instala as dependências de acordo com o arquivo `package-lock.json`.

### 8.2 Execução em ambiente de desenvolvimento

```bash
npm run dev
```

Inicializa o servidor de desenvolvimento do Vite.

### 8.3 Compilação

```bash
npm run build
```

Executa a verificação de tipos do TypeScript e, em seguida, a compilação da aplicação pelo Vite.

### 8.4 Pré-visualização da compilação

```bash
npm run preview
```

Inicializa um servidor local para pré-visualizar os arquivos gerados pela compilação.

## 9. Estratégia de Qualidade

A qualidade do software deverá ser considerada durante todas as etapas do desenvolvimento.

Serão estabelecidos procedimentos para verificar:

- Funcionamento dos links e da navegação.
- Carregamento correto das páginas.
- Disponibilidade de imagens e documentos.
- Funcionamento dos recursos programáveis.
- Compatibilidade com navegadores modernos.
- Adaptação a diferentes resoluções de tela.
- Acessibilidade dos elementos da interface.
- Integridade dos arquivos gerados durante a compilação.
- Funcionamento do processo de publicação.

A estratégia de testes será detalhada em documento específico.

## 10. Limites da Primeira Versão

A primeira versão do EduES caracteriza-se como uma aplicação web estática multipágina.

Seu funcionamento depende de arquivos previamente desenvolvidos e compilados.

Não existe, nesta versão, processamento de informações por meio de servidor de aplicação próprio, persistência de dados em banco de dados ou gerenciamento dinâmico de usuários.

A manutenção dos conteúdos e das páginas ocorre por meio da alteração dos arquivos do projeto, seguida de nova compilação e publicação.

Essa abordagem atende à necessidade inicial do portal e permite sua evolução gradual.

## 11. Diretrizes para Evolução

A evolução tecnológica deverá observar os seguintes princípios:

1. Preservar a simplicidade arquitetural sempre que possível.
2. Evitar a adoção de tecnologias sem justificativa técnica.
3. Manter a separação entre estrutura, apresentação e comportamento.
4. Priorizar componentes e recursos reutilizáveis quando houver necessidade.
5. Manter a documentação atualizada.
6. Registrar decisões arquiteturais relevantes.
7. Estabelecer testes antes de ampliar funcionalidades críticas.
8. Preservar o funcionamento das páginas existentes durante as alterações.
9. Manter o processo de compilação e publicação automatizado.
10. Avaliar a necessidade de novas tecnologias conforme o crescimento do portal.

Qualquer alteração significativa na arquitetura deverá ser documentada e justificada.

## 12. Considerações Finais

O EduES inicia seu desenvolvimento com uma arquitetura simples, baseada em tecnologias web consolidadas e ferramentas que permitem organizar, compilar e publicar o portal de maneira automatizada.

A adoção inicial de HTML5, CSS3, TypeScript e Vite permite manter baixo o nível de complexidade, facilitando a compreensão do código e sua manutenção.

A arquitetura deverá evoluir conforme as necessidades técnicas identificadas durante o desenvolvimento, sem antecipar mecanismos que ainda não sejam necessários.

Este documento estabelece a identidade técnica inicial do EduES e servirá como referência para os demais documentos de desenvolvimento.

---

**Fim do documento — 01-VISAO-GERAL.md**