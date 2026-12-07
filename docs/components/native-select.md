# Native select

## Purpose

Use a native select to choose one option from a short list, such as a customer status filter.

## Public API

- Selector `ui-select`.
- Required inputs `inputId: string`, `label: string`, and `options: readonly { value: string; label: string; disabled?: boolean }[]`. Option values must be unique.
- Optional `hint: string` and `error: string` default to empty. Include an explicit option for an unfiltered choice when needed.
- Angular reactive forms supply the selected string, touched state, and disabled state.

## Accessibility

Associate the visible label, hint, and displayed error with the native select. Preserve browser keyboard behaviour, visible focus, and disabled option semantics.

## Acceptance checks

- Selecting an option updates the form. Setting a matching form value selects its option. Blur marks the control touched.
- A disabled control or option cannot be selected by the user. Focus and validation are clear in Blue Light and Dark.

## Examples

Planned for the showcase and the customer directory's status filter.
