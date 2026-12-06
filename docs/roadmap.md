# Development roadmap

[Project overview](../README.md)

## Toolchain baseline

Use Angular 21 and Angular CLI 21 for the first release. Use Angular CDK 21 when a later component needs it. Use Node.js 24 for development and CI. Pin the resolved dependency versions with the workspace lockfile during setup. Verify the packed library in an Angular 21 consumer app.

## First installable release

Component specs follow the [required template](components/_template.md). See [Text field](components/text-field.md) and [Button](components/button.md).

The first public release will be a scoped Angular npm package with a Blue theme with Light and Dark modes, a text field, and a button. The package name and selector prefix stay provisional during development.

1. Scaffold an Angular workspace with a library and showcase. Establish a small CSS token set and add a Light/Dark control to a runnable showcase example.
2. Build a text field with Angular reactive forms integration, a label, optional hint text, and validation feedback. Build a native button with primary and secondary styles and support for actions and form submission. Both components support keyboard use and a disabled state.
3. Document install, theme import and a working form example. Build the production library, run `npm pack`, and install the tarball in a fresh Angular project outside the workspace.
4. Verify that the external app builds and both components work with a keyboard in the example form. Switch between Light and Dark and verify that both components update together, with readable text, visible focus, and distinguishable validation states. Add supported Angular versions, a license and a changelog before publishing a public `0.1.0` release.

## Milestones

Develop the library in the design-system workspace with small showcase examples. Use a separate customer directory app to verify that the packaged library works in a real workflow. Its filters, edit form, and fixture data belong to that consumer project.

| Increment | Deliverable | Verification |
| --- | --- | --- |
| 1 · Visual foundation | Angular workspace, runnable showcase, and CSS tokens for typography, colour, spacing and focus. | The showcase builds and renders at desktop and mobile widths. Examples use labelled controls and visible focus. |
| 2 · Angular components | A text field and a button built with Angular and CSS. | The text field works with reactive forms. The button supports both actions and form submission. The showcase demonstrates the two components together and verifies visible focus and disabled behaviour. |
| 3 · References | A showcase with installation and import instructions, public inputs and outputs, accessibility guidance, and runnable usage examples. | The documented examples compile against the library's public entry point. |
| 4 · Storybook | Add Storybook to the Angular workspace using the same components and theme as the showcase. | Build Storybook and exercise text field validation and button variants, focus, and disabled states in isolation. |
| 5 · MCP | A local read-only server for searching the component catalogue and retrieving API docs and examples from the same reference files used by the showcase. | An existing coding agent can find both components and retrieve a compiling reactive forms example for the library version under test. |
| 6 · Portfolio demo | An issue triage screen in a separate consumer project and a short case study. Give the same agent the same task in fresh sessions with and without the MCP reference access. | Record component reuse, API accuracy, whether the app builds, and whether the resulting form works by keyboard. Describe the setup so the comparison can be repeated. |

Add Storybook after the initial component APIs are established. Add the read-only MCP server after the public API and examples have been verified in a separate consumer app. Both run separately from the published UI package. Additional components, including a searchable select, can follow the first release.
