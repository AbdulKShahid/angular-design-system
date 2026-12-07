# Text area

## Purpose

Use a text area for multiline text, such as notes on a customer record.

## Public API

- Selector `ui-text-area`.
- Required inputs `inputId: string` and `label: string`. Use a unique input ID on the page.
- Optional `hint: string` and `error: string` default to empty. Optional `rows: number` defaults to 4.
- Angular reactive forms supply the string value, touched state, and disabled state.

## Accessibility

Use a native textarea with a visible associated label. Associate hints and displayed errors, expose the invalid state when present, and keep native editing and focus behaviour.

## Acceptance checks

- Enter inserts a line break. The control preserves line breaks when synchronizing with the form. Blur marks it touched.
- A disabled form control prevents editing. Text, feedback, and focus remain clear in Blue Light and Dark.

## Examples

Planned for the showcase and the customer directory's notes field.
