# Button

## Purpose

A standalone Angular directive that styles a native button for actions and form submission.

## Public API

- Primary and secondary variants. Primary is the default.
- Defaults to `type="button"`. Set `type="submit"` explicitly to submit a form.
- Use native button text, click events, and the `disabled` property.

## Accessibility

- Use a native button with a meaningful accessible name from its text.
- Preserve Enter and Space activation and native disabled behaviour.
- Keep button text readable and keyboard focus visible in Blue Light and Dark modes.

## Acceptance checks

- Enter and Space activate an enabled button. A disabled button cannot be activated by pointer or keyboard.
- Inside a form, the default button leaves submission to an explicit submit button.
- Both variants remain readable and show keyboard focus in Blue Light and Dark modes.

## Examples

Planned for the showcase.
