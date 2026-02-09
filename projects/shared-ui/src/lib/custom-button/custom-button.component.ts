import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-custom-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button [style.background]="color">
      {{ label }}
    </button>
  `
})
export class CustomButtonComponent {
  @Input() label = 'Click Me';
  @Input() color = 'blue';
}
