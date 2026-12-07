# Template refresh - 2026-12-07

vue-hexagonal-template is prepared as 0.1.1. The existing Vue and Vite dependencies already matched corporate-website and aurora-health. CI draws on the reference website workflows for pinned actions, Chromium setup by OS, and Playwright artifacts. CI reuses the build produced by the asset budget check.

Reference directories were aurora-health, corporate-website, foundry-barbell, law-practice-portfolio-template, and photography-portfolio-helena-duarte.

## Verification

npm ci, npm run lint, npm run test:unit (3 passed), npm run test:performance:budgets (1 passed), and npm run test:e2e -- --reporter=list,junit (4 passed with the prebuilt bundle across desktop and mobile). JUnit output was written to test-results/junit.xml.

Validation ran on Windows with Node.js 26.13.1. Sinatra checks used Ruby 4.0.9. npm reported zero vulnerabilities after installation. The workflow YAML parsed and docker compose config --quiet passed. The Docker daemon was unavailable for container execution. GitHub Actions runners were not exercised.
