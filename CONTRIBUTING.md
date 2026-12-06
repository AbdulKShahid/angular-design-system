# Contributing

Use Node.js 24 and Angular CLI 21. See the [roadmap](docs/roadmap.md) for the current milestone and [AGENTS.md](AGENTS.md) for implementation conventions. Use the [local commands](README.md#run-locally) to build the workspace, run the showcase, and test changes.

## Component changes

1. Write or update the component spec using the [required template](docs/components/_template.md). Capture public API and accessibility changes before implementation.
2. Update the implementation and runnable example together. The showcase uses the public library entry point and the shipped theme.
3. Verify the acceptance checks. For interactive changes, check keyboard use and focus in Blue Light and Dark modes.
4. Record consumer-facing changes in the [changelog](CHANGELOG.md). Include migration guidance for breaking changes.

## Release verification

Build the production library, inspect the files in the npm tarball, and install it in a fresh Angular 21 app. Follow the consumer README to import the components and theme. Verify both modes and keyboard use in the example form before publishing.
