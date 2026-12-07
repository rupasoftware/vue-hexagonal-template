<p align="center">
  <img src="public/favicon.svg" alt="Vue Hexagonal" width="88" />
</p>

<h1 align="center">Vue Hexagonal Template</h1>

<p align="center">A JavaScript Vue starter with four pages and a working example of ports and adapters.</p>

<p align="center">
  <img src="https://img.shields.io/badge/Vue-3-4FC08D?logo=vuedotjs&amp;logoColor=white" alt="Vue 3" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&amp;logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Sass-SCSS-CC6699?logo=sass&amp;logoColor=white" alt="Sass" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license" /></a>
  <a href="https://github.com/rupasoftware/vue-hexagonal-template/actions/workflows/ci.yml"><img src="https://github.com/rupasoftware/vue-hexagonal-template/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
</p>

---

## Overview

Use this starter to build a business website with Vue 3, Vue Router, Vite, and Sass. The organization of `src/app`, `src/domains`, and `src/shared` follows the [Law Practice Portfolio](https://github.com/rupasoftware/law-practice-portfolio). The contact form shows how to test business rules and use cases without starting Vue or a server.

## Contents

- [Local Installation](#local-installation)
- [Pages](#pages)
- [Architecture](#architecture)
- [Configuration](#configuration)
- [Build and Deployment](#build-and-deployment)
- [Development](#development)
- [License](#license)

---

## Local Installation

Use Node.js 22.18 or later in the 22.x series, or Node.js 24.12 or later, with npm.

The reference Node.js version is in [`.node-version`](.node-version).

```sh
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173). If PowerShell blocks `npm.ps1`, use `npm.cmd`.

---

## Pages

| Domain | Route | Content |
|---|---|---|
| `home` | `/` | Starter overview and links to the other pages |
| `services` | `/services` | Sample service catalog |
| `about` | `/about` | Introduction and architecture overview |
| `contact` | `/contact` | Form with validation and preview or delivery feedback |

A catch-all route displays the Vue Router 404 page for unknown paths.

---

## Architecture

| Path | Responsibility |
|---|---|
| [`src/main.js`](src/main.js) | Entry point, adapter wiring, and Vue setup |
| [`src/app/`](src/app/) | Layout, metadata, navigation, and routes |
| [`src/domains/`](src/domains/) | Pages and rules grouped by domain |
| [`src/shared/`](src/shared/) | Shared styles and UI |

The contact page calls the `createSubmitContact` use case. The use case validates the message using the domain rules and delegates delivery to the `ContactGateway` port. The entry point chooses the preview or HTTP adapter. The domain and use case run in plain JavaScript.

To add a page, create a component in the corresponding domain and register its route in [`src/app/router/index.js`](src/app/router/index.js). Update the [navigation configuration](src/app/config/navigation.js) if the page belongs in the menu. Pages that only display content can live in the UI layer.

---

## Configuration

Edit [`src/app/config/site.js`](src/app/config/site.js) to change the site name, description, language, maintainer, and repository URL. Customize the service catalog in [`services.js`](src/domains/services/domain/services.js) and the visual styles in [`_tokens.scss`](src/shared/styles/_tokens.scss).

The form starts in preview mode. To enable delivery, copy [`.env.example`](.env.example) to `.env` and set `VITE_CONTACT_ENDPOINT` to a public URL. The endpoint should accept JSON `POST` requests with `name`, `email`, and `message`, validate those fields on the server, and return a 2xx status when it accepts the message. Configure CORS on the backend if the endpoint uses a different origin. Vite includes the endpoint in the bundle at build time, so use a public URL. [Vite environment variables](https://vite.dev/guide/env-and-mode)

---

## Build and Deployment

```sh
npm run build
npm run preview
```

Deploy `dist/` to a static host with an `index.html` fallback for client-side routes. The included Nginx configuration handles Vue Router routes and returns 404 for missing assets. [Vue Router history mode](https://router.vuejs.org/guide/essentials/history-mode.html)

```sh
docker compose up --build --wait
npm run test:security
docker compose down
```

Compose serves the site at [127.0.0.1:8080](http://127.0.0.1:8080). Set `HOST_PORT` to use a different host port. Compose passes `VITE_CONTACT_ENDPOINT` to the build when set.

---

## Development

| Task | Command |
|---|---|
| Run ESLint | `npm run lint` |
| Test the contact domain, use case, and adapters | `npm run test:unit` |
| Install Chromium for Playwright | `npx playwright install chromium` |
| Test navigation and contact on desktop and mobile | `npm run test:e2e` |
| Check compressed bundle sizes | `npm run test:performance:budgets` |
| Measure Home and Contact performance with Lighthouse and Chrome | `npm run test:performance` |
| Verify Nginx with the container running | `npm run test:security` |

Vite enables Vue DevTools in development. The [CI workflow](.github/workflows/ci.yml) runs lint, unit tests, bundle size checks, and Playwright on Linux and Windows, and verifies the container on Linux.

Set `PLAYWRIGHT_PREBUILT=1` when the production build already exists. GitHub Actions reuses the build from the asset budget check and uploads the JUnit report and traces from failed browser tests.

---

## License

[MIT](LICENSE).

---

<p align="center">
  <strong>Vue Hexagonal Template</strong>
  <br />
  <sub>Maintained by <a href="https://github.com/rupasoftware">RUPA Software</a></sub>
</p>
