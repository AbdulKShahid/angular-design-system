interface ApiEntry {
  readonly name: string;
  readonly type: string;
  readonly defaultValue: string;
  readonly description: string;
}

interface ComponentReference {
  readonly id: string;
  readonly name: string;
  readonly selector: string;
  readonly source: string;
  readonly api: readonly ApiEntry[];
}

export const componentReferences: readonly ComponentReference[] = [
  {
    id: 'text-field',
    name: 'Text field',
    selector: 'ui-text-field',
    source: `<ui-text-field
  inputId="display-name"
  label="Display name"
  hint="Use the name you want others to see."
  [formControl]="name"
/>`,
    api: [
      {
        name: 'inputId',
        type: 'string',
        defaultValue: 'Required',
        description: 'Unique ID for the native input.',
      },
      {
        name: 'label',
        type: 'string',
        defaultValue: 'Required',
        description: 'Visible label and accessible name.',
      },
      {
        name: 'hint',
        type: 'string',
        defaultValue: 'Empty',
        description: 'Optional instructions associated with the input.',
      },
      {
        name: 'error',
        type: 'string',
        defaultValue: 'Empty',
        description: 'Validation message. A message also marks the input invalid.',
      },
      {
        name: 'formControl',
        type: 'FormControl<string>',
        defaultValue: '—',
        description: 'Angular forms binding for value, touched, and disabled state.',
      },
    ],
  },
  {
    id: 'button',
    name: 'Button',
    selector: 'button[uiButton]',
    source: `<button uiButton type="submit">Save name</button>
<button uiButton variant="secondary" (click)="clear()">Clear</button>`,
    api: [
      {
        name: 'variant',
        type: '"primary" | "secondary"',
        defaultValue: 'primary',
        description: 'Visual emphasis.',
      },
      {
        name: 'type',
        type: '"button" | "submit" | "reset"',
        defaultValue: 'button',
        description: 'Native action. Use submit to submit the enclosing form.',
      },
      {
        name: 'disabled',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Native property that prevents activation.',
      },
      {
        name: '(click)',
        type: 'MouseEvent',
        defaultValue: '—',
        description: 'Native event for button actions.',
      },
    ],
  },
];
