# Text field

## Purpose

A standalone Angular component for entering one line of text in a reactive form.

## Public API

- Selector `ui-text-field`.
- Required inputs `inputId: string` and `label: string`. Use a unique input ID on the page.
- Optional inputs `hint: string` and `error: string`, both empty by default.
- Value, touched state, and disabled state integrate with Angular reactive forms. The consumer form owns validation rules and when to show feedback.

## Accessibility

- Associate the visible label with the native input. Associate hint and displayed error text with the input so assistive technology can read it.
- Expose the invalid state when showing a validation error. Use native keyboard editing and disabled behaviour.
- Keep text, error feedback, and keyboard focus clear in Blue Light and Dark modes.

## Acceptance checks

- The visible label names the native input. The hint and any displayed error are associated with it.
- Typing updates the form control, and setting the form value updates the input. Blurring marks the control as touched.
- Disabling the form control disables the native input.
- Keyboard focus and validation feedback are clear in Blue Light and Dark modes.

## Examples

See the [reactive form example](../../projects/showcase/src/app/app.html).
