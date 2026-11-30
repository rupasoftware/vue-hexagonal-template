<p align="center">
  <img src="public/favicon.svg" alt="Vue Hexagonal" width="88" />
</p>

<h1 align="center">Vue Hexagonal Template</h1>

<p align="center">Starter Vue em JavaScript com quatro páginas e um exemplo de portas e adaptadores.</p>

<p align="center">
  <img src="https://img.shields.io/badge/Vue-3-4FC08D?logo=vuedotjs&amp;logoColor=white" alt="Vue 3" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&amp;logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Sass-SCSS-CC6699?logo=sass&amp;logoColor=white" alt="Sass" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/licen%C3%A7a-MIT-blue" alt="Licença MIT" /></a>
  <a href="https://github.com/rupasoftware/vue-hexagonal-template/actions/workflows/ci.yml"><img src="https://github.com/rupasoftware/vue-hexagonal-template/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
</p>

---

## Visão Geral

Use este starter como base para um site institucional com Vue 3, Vue Router, Vite e Sass. A organização em `src/app`, `src/domains` e `src/shared` segue o [Law Practice Portfolio](https://github.com/rupasoftware/law-practice-portfolio). O formulário de contato demonstra como testar regras e casos de uso sem iniciar o Vue ou subir um servidor.

## Sumário

- [Instalação Local](#instalação-local)
- [Páginas](#páginas)
- [Arquitetura](#arquitetura)
- [Configuração](#configuração)
- [Build e Deploy](#build-e-deploy)
- [Desenvolvimento](#desenvolvimento)
- [Licença](#licença)

---

## Instalação Local

Use Node.js 22.18 ou superior na série 22, ou Node.js 24.12 ou superior, com npm.

```sh
npm ci
npm run dev
```

Abra [localhost:5173](http://localhost:5173). Se o PowerShell bloquear `npm.ps1`, use `npm.cmd`.

---

## Páginas

| Domínio | Rota | Conteúdo |
|---|---|---|
| `home` | `/` | Apresentação do starter e links para as outras páginas |
| `services` | `/services` | Catálogo de serviços de exemplo |
| `about` | `/about` | Apresentação e demonstração da arquitetura |
| `contact` | `/contact` | Formulário com validação e confirmação de prévia ou envio |

Uma rota coringa exibe a página 404 do Vue Router quando o caminho não existe.

---

## Arquitetura

| Caminho | Responsabilidade |
|---|---|
| [`src/main.js`](src/main.js) | Ponto de entrada, composição dos adaptadores e configuração do Vue |
| [`src/app/`](src/app/) | Layout, metadados, navegação e rotas |
| [`src/domains/`](src/domains/) | Páginas e regras agrupadas por domínio |
| [`src/shared/`](src/shared/) | Estilos e interface compartilhada |

No domínio de contato, a página chama o caso de uso `createSubmitContact`. O caso de uso valida a mensagem com as regras de domínio e delega o envio à porta `ContactGateway`. O ponto de entrada escolhe o adaptador de prévia ou o adaptador HTTP. O domínio e o caso de uso dependem apenas de JavaScript.

Ao adicionar uma página, crie o componente no domínio correspondente e registre a rota em [`src/app/router/index.js`](src/app/router/index.js). Atualize a [navegação](src/app/config/navigation.js) se a página fizer parte do menu. Páginas que só exibem conteúdo podem ficar na camada de interface.

---

## Configuração

Edite [`src/app/config/site.js`](src/app/config/site.js) para trocar nome, descrição, idioma, mantenedor e URL do repositório. Ajuste o catálogo em [`services.js`](src/domains/services/domain/services.js) e a aparência em [`_tokens.scss`](src/shared/styles/_tokens.scss).

O formulário começa em modo de prévia. Para ativar a entrega, copie [`.env.example`](.env.example) para `.env` e defina `VITE_CONTACT_ENDPOINT` com uma URL pública. O endpoint deve aceitar `POST` com JSON contendo `name`, `email` e `message`, validar os campos no servidor e responder com um status 2xx quando aceitar a mensagem. Se a origem for diferente da do site, configure CORS no backend. O endpoint é incorporado ao bundle na compilação e deve conter apenas informação pública. [Variáveis de ambiente do Vite](https://vite.dev/guide/env-and-mode)

---

## Build e Deploy

```sh
npm run build
npm run preview
```

Publique `dist/` em um host estático com fallback para `index.html`. O Nginx incluído já resolve as rotas do Vue Router e responde com 404 para assets ausentes. [Modo history do Vue Router](https://router.vuejs.org/guide/essentials/history-mode.html)

```sh
docker compose up --build --wait
npm run test:security
docker compose down
```

O Compose publica o site em [127.0.0.1:8080](http://127.0.0.1:8080). Use `HOST_PORT` para trocar a porta publicada. O Compose fornece `VITE_CONTACT_ENDPOINT` ao build quando a variável está definida.

---

## Desenvolvimento

| Tarefa | Comando |
|---|---|
| Executar ESLint | `npm run lint` |
| Testar domínio, caso de uso e adaptadores | `npm run test:unit` |
| Instalar Chromium para o Playwright | `npx playwright install chromium` |
| Testar navegação e contato no desktop e mobile | `npm run test:e2e` |
| Verificar o tamanho comprimido dos bundles | `npm run test:performance:budgets` |
| Medir desempenho da Home e do Contato com Lighthouse e Chrome | `npm run test:performance` |
| Verificar Nginx com o contêiner em execução | `npm run test:security` |

O Vite inclui Vue DevTools no servidor de desenvolvimento. O [workflow de CI](.github/workflows/ci.yml) roda lint, testes unitários e Playwright no Linux e Windows e valida o contêiner no Linux.

---

## Licença

[MIT](LICENSE).

---

<p align="center">
  <strong>Vue Hexagonal Template</strong>
  <br />
  <sub>Mantido por <a href="https://github.com/rupasoftware">RUPA Software</a></sub>
</p>
