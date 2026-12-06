# Architecture

The [roadmap](roadmap.md) defines delivery order and release checks. The paths below describe the intended workspace layout.

| Area | Responsibility |
| --- | --- |
| `projects/ui/` | Standalone Angular components and shared CSS tokens. Export only supported symbols through `src/public-api.ts`. Expose shared tokens and the Blue theme and its colour modes through a package CSS export. |
| `projects/showcase/` | Small, runnable examples using the same public imports and theme as a consumer. |
| `docs/` | Versioned install instructions, component APIs, accessibility behaviour, and links to runnable examples. |
| Storybook | Add in the workspace once the initial component APIs are established. Use the existing components and theme to exercise their states in isolation. |
| `tools/mcp/` | Later, provide read-only component discovery and access to the same API docs and examples used by developers. |

## First components

The **text field** uses a native text input with library styling, an associated label, optional hint text, and accessible validation messages. It integrates with Angular reactive forms. Consumer forms own validation rules and decide when to show feedback.

The **button** uses native button semantics for action and submit behaviour. It provides primary and secondary styles, visible focus, and a disabled state. Consumer apps own what happens on activation.

Both components consume the same theme tokens and require no CDK runtime dependency.

## Theming

Theme presets define semantic CSS custom properties for primary and secondary colours, foregrounds, surfaces, borders, focus, errors, and disabled states. Components reference those tokens so one theme choice updates the button and text field together. Primary and secondary button variants retain their roles in both colour modes.

Ship one Blue theme with Light and Dark token sets in the same stylesheet. Light is the default. Set `data-theme="blue"` on the application root and switch `data-mode` between `light` and `dark`. Each mode sets its matching CSS `color-scheme` for native controls. The showcase provides a Light/Dark control. Consumers can override documented tokens for their own palette.

## Consumer project

The customer directory lives in a separate Angular project outside the design-system workspace. It owns customer data, fixtures, and screens. During development it installs the library tarball produced by `npm pack`. After publication it can install a version from npm. Both paths use the same public component imports and theme export.

## Package boundary

Build the Angular library for distribution using the Angular CLI library builder. Declare the Angular packages the library uses as peer dependencies. Consumers import components from the published entry point and load the theme stylesheet once. Before the first public release, verify both imports in a clean Angular 21 app using the tarball from `npm pack`. The package name and selector prefix are provisional.
