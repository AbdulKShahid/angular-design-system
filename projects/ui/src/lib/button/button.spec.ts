import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { UiButton } from './button';

@Component({
  imports: [UiButton],
  template: `
    <form (submit)="submit($event)">
      <button uiButton>Action</button>
      <button uiButton type="submit" variant="secondary">Save</button>
      <button uiButton type="submit" disabled>Disabled</button>
    </form>
  `,
})
class ButtonExample {
  submissions = 0;

  submit(event: Event): void {
    event.preventDefault();
    this.submissions++;
  }
}

describe('UiButton', () => {
  it('uses native button types and preserves disabled submission behaviour', () => {
    const fixture = TestBed.createComponent(ButtonExample);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const buttons = host.querySelectorAll('button');
    const action = buttons.item(0);
    const save = buttons.item(1);
    const disabled = buttons.item(2);

    expect(action.type).toBe('button');
    expect(action.dataset['uiVariant']).toBe('primary');
    expect(save.type).toBe('submit');
    expect(save.dataset['uiVariant']).toBe('secondary');
    action.click();
    disabled.click();
    expect(fixture.componentInstance.submissions).toBe(0);
    save.click();
    expect(fixture.componentInstance.submissions).toBe(1);
  });
});
