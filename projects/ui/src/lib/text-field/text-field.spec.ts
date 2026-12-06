import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { UiTextField } from './text-field';

@Component({
  imports: [ReactiveFormsModule, UiTextField],
  template: `
    <ui-text-field
      inputId="name"
      label="Name"
      hint="Enter your name."
      [error]="error()"
      [formControl]="control"
    />
  `,
})
class FieldExample {
  readonly control = new FormControl('Ada');
  readonly error = signal('');
}

describe('UiTextField', () => {
  it('associates the label and messages with the native input', () => {
    const fixture = TestBed.createComponent(FieldExample);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const input = host.querySelector('input')!;
    const label = host.querySelector('label')!;

    expect(label.htmlFor).toBe(input.id);
    expect(input.getAttribute('aria-describedby')).toBe('name-hint');
    expect(input.hasAttribute('aria-invalid')).toBe(false);

    fixture.componentInstance.error.set('A name is required.');
    fixture.detectChanges();
    expect(input.getAttribute('aria-describedby')).toBe('name-hint name-error');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(host.querySelector('#name-error')?.textContent).toBe('A name is required.');
  });

  it('keeps form value, touched state, and disabled state in sync', () => {
    const fixture = TestBed.createComponent(FieldExample);
    fixture.detectChanges();
    const input = (fixture.nativeElement as HTMLElement).querySelector('input')!;
    const control = fixture.componentInstance.control;

    expect(input.value).toBe('Ada');
    input.value = 'Grace';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new Event('blur'));
    expect(control.value).toBe('Grace');
    expect(control.touched).toBe(true);

    control.reset();
    control.disable();
    fixture.detectChanges();
    expect(input.value).toBe('');
    expect(input.disabled).toBe(true);
    control.enable();
    fixture.detectChanges();
    expect(input.disabled).toBe(false);
  });
});
