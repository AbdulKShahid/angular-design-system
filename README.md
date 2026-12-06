# Angular design system

An original Angular 21 component library for building accessible interfaces. It pairs a shared CSS theme with usage examples for developers and coding agents. The project name is provisional.

## Project status

The Angular 21 workspace and showcase are available locally. The showcase demonstrates the text field and button in a reactive form with Blue Light and Dark modes. The npm package is in development.

The customer directory is a separate consumer app. It will install the packaged library through the same public interface available to any Angular app.

## Run locally

Use Node.js 24 and npm. If you use nvm, run `nvm use` first.

```sh
npm ci
npm start
```

Open `http://localhost:4200` to see the showcase. Run `npm run build` for the production library and showcase builds, or `npm test` to check component behaviour and the showcase theme toggle.

## Workspace

- **UI library** contains the Angular components, public exports, and CSS tokens. The tokens can also be used independently of Angular.
- **Showcase** provides small, runnable examples of the library’s public APIs and theme.
- **Storybook and MCP** come later. Storybook documents component states in isolation. MCP gives coding agents read-only access to the component docs and examples.

See the [development roadmap](docs/roadmap.md) for milestones, verification steps, and the publishing checklist.

See the [architecture](docs/architecture.md) for workspace boundaries and [AGENTS.md](AGENTS.md) for coding-session guidance.

See the [product context](docs/product-context.md) for users and release goals, and the [constitution](docs/constitution.md) for project principles.

See the [contribution guide](CONTRIBUTING.md) for the component workflow and release checks, and the [changelog](CHANGELOG.md) for consumer-facing changes.
