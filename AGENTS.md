# Working on the Angular design system

Read the [product context](docs/product-context.md), [constitution](docs/constitution.md), [roadmap](docs/roadmap.md), and [architecture](docs/architecture.md) before changing the project. Use the roadmap to identify the current milestone and its verification criteria.

## Implementation conventions

- For every component, create a spec in `docs/components/` from the [required template](docs/components/_template.md) before implementation. Include the required Accessibility section. Keep the spec and example current with public API or behaviour changes.
- Use Angular and Angular CLI 21 with Node.js 24. Keep the workspace lockfile with dependency changes.
- Build original standalone Angular components and CSS. Prefer native HTML where it meets the interaction requirements. Use a native text input and native button for the first two components. Evaluate CDK when a later component needs it.
- Keep reusable components and tokens in the UI library. Use the showcase for standalone examples through the public entry point. Keep app-specific screens, workflows, and fixtures in the separate consumer project.
- Update the documented examples when changing public inputs, outputs, styling contracts, or keyboard behaviour. Build the examples against the public package API.
- Verify the relevant build and interactions for each change. For the text field, verify reactive forms integration, label association, disabled state, and associated validation messages. For the button, verify keyboard activation, disabled behaviour, and action and submit behaviour inside a form. Check visible focus for both. Before release, install the production tarball in a fresh Angular 21 app and follow the consumer setup instructions.
- Keep Storybook and the read-only MCP server separate from the UI package runtime. Publishing to npm requires explicit user authorization.
