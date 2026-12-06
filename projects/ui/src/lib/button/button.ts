import { Directive, input } from '@angular/core';

@Directive({
  selector: 'button[uiButton]',
  host: {
    class: 'ui-button',
    '[attr.type]': 'type()',
    '[attr.data-ui-variant]': 'variant()',
  },
})
export class UiButton {
  readonly variant = input<'primary' | 'secondary'>('primary');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
}
