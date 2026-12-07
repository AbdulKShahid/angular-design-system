# Status badge

## Purpose

Display a short, passive label for the state of a record, such as Active or Inactive.

## Public API

- Selector `ui-status-badge`. Project a short text label into the component.
- Input `variant: "neutral" | "positive"` defaults to `neutral`.

## Accessibility

Expose the badge's text to assistive technology. The label conveys the status and the colour reinforces it. Keep the badge out of the tab order.

## Acceptance checks

- Active and Inactive remain distinguishable from their text alone and readable in Blue Light and Dark.
- Tabbing skips the badge and proceeds to the next interactive element.

## Examples

Planned for the showcase and customer rows in the directory.
