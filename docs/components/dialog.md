# Dialog

## Purpose

Use a modal dialog for confirmation or a short task that needs the user's attention.

## Public API

- Selector `ui-dialog`.
- Required input `title: string` provides the visible heading. Input `open: boolean` defaults to `false`.
- Output `openChange: boolean` emits `false` when the user requests dismissal through Escape or the built-in close button.
- Project the body and any action buttons. The consumer controls opening, confirmation behaviour, and closing after a successful action.

## Accessibility

Name the dialog from its heading and make background content inert while it is open. Move focus inside on opening, keep Tab and Shift+Tab within the dialog, and restore focus to the opener on close when it is still available. Support Escape and a visible close button.

## Acceptance checks

- Opening moves focus inside and prevents keyboard interaction with background content.
- Escape and the close button request dismissal. Closing restores focus to the opener if it is still available.
- The title, body, actions, and focus indicator remain clear in Blue Light and Dark.

## Examples

Planned for the showcase with a keyboard-operable confirmation dialog.
