# Angular design system UI

Text field and button for Angular 21.2, with a Blue theme in Light and Dark modes. The first public npm release is in preparation.

## Install from a local tarball

In the design-system workspace:

```sh
npm ci
npm run build:ui
npm pack ./dist/ui
```

In your Angular application:

```sh
npm install /path/to/abdulkshahid-ui-0.1.0.tgz
```

## Load the theme

Add this import to your application's global stylesheet.

```css
@import '@abdulkshahid/ui/theme.css';
```

Set `data-theme="blue"` on the application root. Light is the default. Set `data-mode="dark"` on that same element for Dark mode. Override semantic properties such as `--ui-primary`, `--ui-on-primary`, and `--ui-focus` on your theme root to customize the palette.

## Use both components

```ts
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UiButton, UiTextField } from '@abdulkshahid/ui';

@Component({
  selector: 'app-name-form',
  imports: [ReactiveFormsModule, UiButton, UiTextField],
  template: `
    <form [formGroup]="form" (ngSubmit)="save()">
      <ui-text-field
        inputId="display-name"
        label="Display name"
        hint="Use the name you want others to see."
        [error]="name.touched && name.invalid ? 'Enter a display name.' : ''"
        formControlName="name"
      />
      <button uiButton type="submit">Save name</button>
    </form>
  `,
})
export class NameForm {
  readonly name = new FormControl('', { nonNullable: true, validators: Validators.required });
  readonly form = new FormGroup({ name: this.name });

  save(): void {
    this.form.markAllAsTouched();
    if (this.form.valid) console.log(this.name.value);
  }
}
```

Omit `type` for a regular action button. Use `variant="secondary"` for secondary emphasis. The native `disabled` property prevents activation.

Run the local showcase from the [project repository](https://github.com/AbdulKShahid/angular-design-system) for live examples and the complete component API reference.
