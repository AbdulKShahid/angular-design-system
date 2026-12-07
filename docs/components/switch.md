# Switch

## Purpose

Use a switch for an on/off setting that takes effect immediately, such as enabling notifications.

## Public API

- Selector `ui-switch`.
- Required inputs `inputId: string` and `label: string`. Use a unique input ID on the page.
- Optional `hint: string` defaults to empty.
- Angular reactive forms supply the boolean value, touched state, and disabled state. The consumer handles saving or applying the setting.

## Accessibility

Use a native checkbox with switch semantics and an associated visible label. Keep the label stable as the state changes. Expose the on/off state to assistive technology and show it with more than colour alone.

## Acceptance checks

- Space or clicking the label changes the boolean value once. A form update changes the displayed state, and blur marks the control touched.
- A disabled switch prevents changes. Labels, state, and focus are clear in Blue Light and Dark.

## Examples

Planned for the showcase with an immediately applied notification setting.
