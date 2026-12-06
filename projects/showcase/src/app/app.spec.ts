import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('Showcase', () => {
  it('switches the Blue theme between light and dark', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const toggle = host.querySelector('button')!;

    expect(host.dataset['theme']).toBe('blue');
    expect(host.dataset['mode']).toBe('light');
    expect(toggle.getAttribute('aria-pressed')).toBe('false');

    toggle.click();
    fixture.detectChanges();
    expect(host.dataset['mode']).toBe('dark');
    expect(toggle.getAttribute('aria-pressed')).toBe('true');

    toggle.click();
    fixture.detectChanges();
    expect(host.dataset['mode']).toBe('light');
  });
});
