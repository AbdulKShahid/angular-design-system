import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UiButton, UiTextField } from '@abdulkshahid/ui';
import { componentReferences } from './component-reference';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, UiButton, UiTextField],
  host: {
    'data-theme': 'blue',
    '[attr.data-mode]': 'mode()',
  },
  templateUrl: './app.html',
})
export class App {
  protected readonly references = componentReferences;
  protected readonly disabledName = new FormControl(
    { value: 'Ada', disabled: true },
    { nonNullable: true },
  );
  protected readonly mode = signal<'light' | 'dark'>('light');
  protected readonly name = new FormControl('', {
    nonNullable: true,
    validators: Validators.required,
  });
  protected readonly form = new FormGroup({ name: this.name });
  protected readonly submittedName = signal('');

  protected toggleMode(): void {
    this.mode.update((mode) => (mode === 'light' ? 'dark' : 'light'));
  }

  protected submit(): void {
    this.form.markAllAsTouched();
    if (this.form.valid) this.submittedName.set(this.name.value);
  }

  protected clear(): void {
    this.form.reset();
    this.submittedName.set('');
  }
}
