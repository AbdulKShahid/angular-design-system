import { Component, computed, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'ui-text-field',
  templateUrl: './text-field.html',
  styleUrl: './text-field.css',
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: UiTextField, multi: true }],
})
export class UiTextField implements ControlValueAccessor {
  readonly inputId = input.required<string>();
  readonly label = input.required<string>();
  readonly hint = input('');
  readonly error = input('');

  protected readonly value = signal('');
  protected readonly disabled = signal(false);
  protected readonly describedBy = computed(() => {
    const ids = [];
    if (this.hint()) ids.push(this.inputId() + '-hint');
    if (this.error()) ids.push(this.inputId() + '-error');
    return ids.join(' ') || null;
  });

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(callback: (value: string) => void): void {
    this.onChange = callback;
  }

  registerOnTouched(callback: () => void): void {
    this.onTouched = callback;
  }

  setDisabledState(disabled: boolean): void {
    this.disabled.set(disabled);
  }

  protected updateValue(value: string): void {
    this.value.set(value);
    this.onChange(value);
  }

  protected markTouched(): void {
    this.onTouched();
  }
}
