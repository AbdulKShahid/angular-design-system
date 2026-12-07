# Checkbox

## Purpose

Use a checkbox to turn an independent setting on or off, such as whether a customer is active.

## Public API

- Selector `ui-checkbox`.
- Required inputs `inputId: string` and `label: string`. Use a unique input ID on the page.
- Optional `hint: string` and `error: string` default to empty.
- Angular reactive forms supply the boolean value, touched state, and disabled state.

## Accessibility

Use a native checkbox with an associated visible label. Associate hint and error text and expose the invalid state when an error is shown. Preserve native keyboard operation and visible focus.

## Acceptance checks

- Space and clicking the label toggle the checkbox. Form updates set its checked state, and blur marks it touched.
- Disabling the form control prevents changes. Labels, feedback, and focus remain clear in Blue Light and Dark.

## Examples

Planned for the showcase and the customer directory's Active customer field.
