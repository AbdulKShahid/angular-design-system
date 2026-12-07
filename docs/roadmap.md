# Development roadmap

[Project overview](../README.md)

## Toolchain baseline

Use Angular 21 and Angular CLI 21 for the first release. Use Angular CDK 21 when a later component needs it. Use Node.js 24 for development and CI. Pin the resolved dependency versions with the workspace lockfile during setup. Verify the packed library in an Angular 21 consumer app.

## Local development before publication

The text field, button, and Blue Light/Dark theme are available as a local tarball. The library build, Chromium checks, and installation in a separate Angular workspace are verified in CI. Component specs follow the [required template](components/_template.md). See the [text field](components/text-field.md) and [button](components/button.md) specs.

1. Use the packaged library in a separate Angular 21 customer directory with a small editing and filtering workflow.
2. Build the checkbox and native select first. Follow with the text area, alert, and status badge.
3. Add the radio group and switch, then the dialog. For each component, implement the spec, verify the interactions, add a showcase example, and install the updated tarball in the consumer app.
4. Revisit npm publication once the components work together in a complete local workflow.

## Component roadmap

| Component | Status | Build increment |
| --- | --- | --- |
| [Button](components/button.md) | Built | Foundation |
| [Text field](components/text-field.md) | Built | Foundation |
| [Checkbox](components/checkbox.md) | Spec ready | Form controls and feedback |
| [Native select](components/native-select.md) | Spec ready | Form controls and feedback |
| [Text area](components/text-area.md) | Spec ready | Form controls and feedback |
| [Alert](components/alert.md) | Spec ready | Form controls and feedback |
| [Status badge](components/status-badge.md) | Spec ready | Form controls and feedback |
| [Radio group](components/radio-group.md) | Spec ready | Settings and modal interactions |
| [Switch](components/switch.md) | Spec ready | Settings and modal interactions |
| [Dialog](components/dialog.md) | Spec ready | Settings and modal interactions |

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

Add Storybook after the initial component APIs are established. Add the read-only MCP server after the public API and examples have been verified in a separate consumer app. Both run separately from the published UI package. Consider a searchable select once the consumer workflow needs search across a longer option list.
