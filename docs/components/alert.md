# Alert

## Purpose

Show form-level information, success feedback, or errors, such as a failed customer save.

## Public API

- Selector `ui-alert`. Project the message into the component.
- Input `variant: "info" | "success" | "error"` defaults to `info`.
- The consumer controls when the message appears and clears.

## Accessibility

Include meaningful message text and use colour as a supporting cue. Announce dynamic info and success with a polite status region. Announce urgent errors with an alert region. Keep focus on the current control when feedback appears.

## Acceptance checks

- A message added to an already mounted live region is announced with the expected urgency.
- Each variant stays readable and understandable in Blue Light and Dark.

## Examples

Planned for the showcase and the customer directory's save feedback.
