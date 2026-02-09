import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CustomButtonComponent } from 'shared-ui';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CustomButtonComponent],
  template: `
    <lib-custom-button 
      label="Standalone Library Works!"
      color="green">
    </lib-custom-button>
  `
})
export class App {}
