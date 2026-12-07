# Radio group

## Purpose

Use a radio group to select one option from a short list when all choices should be visible.

## Public API

- Selector `ui-radio-group`.
- Required inputs `groupId: string`, `label: string`, and `options: readonly { value: string; label: string; disabled?: boolean }[]`. Use a unique group ID and unique option values.
- Optional `hint: string` and `error: string` default to empty.
- Angular reactive forms supply the selected value, touched state, and disabled state.

## Accessibility

Group native radio buttons in a fieldset with a visible legend and associate each option with its label. Associate hint and error text with the group and preserve native Tab, arrow-key, and Space behaviour.

## Acceptance checks

- Selecting an enabled option clears the previous selection and updates the form. Setting a matching form value checks its option. Leaving the group marks the control touched.
- Disabled options and groups prevent selection. Labels, feedback, and focus remain clear in Blue Light and Dark.

## Examples

Planned for the showcase with a short list of contact preferences.
