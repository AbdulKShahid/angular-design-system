# Angular design system

An original Angular 21 component library for building accessible interfaces. It pairs a shared CSS theme with usage examples for developers and coding agents. The project name is provisional.

## Project status

The workspace is in planning. The first release is a public npm package with a Blue theme with Light and Dark modes, a text field for Angular reactive forms, and a button. Installation and usage instructions will accompany the first release.

The customer directory is a separate consumer app. It will install the packaged library through the same public interface available to any Angular app.

## Planned workspace

- **UI library** contains the Angular components, public exports, and CSS tokens. The tokens can also be used independently of Angular.
- **Showcase** provides small, runnable examples of the library’s public APIs and theme.
- **Storybook and MCP** come later. Storybook documents component states in isolation. MCP gives coding agents read-only access to the component docs and examples.

See the [development roadmap](docs/roadmap.md) for milestones, verification steps, and the publishing checklist.

See the [architecture](docs/architecture.md) for workspace boundaries and [AGENTS.md](AGENTS.md) for coding-session guidance.

See the [product context](docs/product-context.md) for users and release goals, and the [constitution](docs/constitution.md) for project principles.

See the [contribution guide](CONTRIBUTING.md) for the component workflow and release checks, and the [changelog](CHANGELOG.md) for consumer-facing changes.
