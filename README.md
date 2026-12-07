# Angular design system

An original Angular 21 component library for building accessible interfaces. It pairs a shared CSS theme with usage examples for developers and coding agents. The project name is provisional.

## Project status

The Angular 21 workspace and showcase are available locally. The showcase demonstrates the text field and button in a reactive form with Blue Light and Dark modes. The package is used locally while the component library grows. npm publication is deferred.

The customer directory is a separate consumer app. It installs the local tarball through the same public component and theme imports available to any Angular app.

Try the [live showcase](https://abdulkshahid.github.io/angular-design-system/). GitHub Pages deploys the showcase from `main` after verification passes.

## Run locally

Use Node.js 24 and npm. If you use nvm, run `nvm use` first.

```sh
npm ci
npm start
```

Open `http://localhost:4200` to see the showcase. Run `npm run build` for the production library and showcase builds, or `npm test` to check component behaviour and the showcase theme toggle. The showcase includes a live form, usage snippets, and API tables.

Run `npx playwright install chromium` once, then `npm run test:e2e` for Chromium keyboard, validation, and theme checks. Run `npm run test:package` to build the npm tarball and verify it in a temporary Angular consumer app.

## Workspace

- **UI library** contains the Angular components, public exports, and CSS tokens. The tokens can also be used independently of Angular.
- **Showcase** provides small, runnable examples of the library’s public APIs and theme.
- **Storybook and MCP** come later. Storybook documents component states in isolation. MCP gives coding agents read-only access to the component docs and examples.

See the [development roadmap](docs/roadmap.md) for milestones, verification steps, and the publishing checklist.

See the [architecture](docs/architecture.md) for workspace boundaries and [AGENTS.md](AGENTS.md) for coding-session guidance.

See the [product context](docs/product-context.md) for users and release goals, and the [constitution](docs/constitution.md) for project principles.

See the [contribution guide](CONTRIBUTING.md) for the component workflow and release checks, and the [changelog](CHANGELOG.md) for consumer-facing changes.

The project is licensed under the [MIT License](LICENSE). See the [package README](projects/ui/README.md) for installation and theme setup.
