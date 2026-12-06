# Product context

The design system helps Angular developers build consistent, accessible interfaces with reusable components, a shared theme, and examples they can run. Coding agents are a secondary audience. They need the same versioned references to choose components and use their public APIs correctly.

## Product boundary

The product is a reusable Angular UI library. It provides components, CSS tokens, a theme, and guidance for using them across Angular applications. The library workspace contains small component examples. Applications that adopt the package own their own domain logic, screens, and data.

## First release

Ship a public npm package with a text field, a button, shared CSS tokens, and a Blue theme with Light and Dark modes. A developer following the installation guide in a fresh Angular 21 app should be able to build a small reactive form, enter text, and submit it by keyboard. Switching between Light and Dark updates both components together. The examples demonstrate text field hints and validation, primary and secondary button styles, and disabled states.

## Later milestones

Storybook makes component states easy to explore in isolation. A read-only MCP server gives existing coding agents access to the component catalogue and the same API docs and examples developers use. A portfolio demo in a separate consumer project evaluates whether an agent can use the library in a new workflow by checking public API usage, build output, and keyboard interaction.

See the [roadmap](roadmap.md) for milestones and the [constitution](constitution.md) for release principles.
