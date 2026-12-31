import { Component } from "@angular/core";
import { FormA11yDirective } from "../form-a11y.directive";

@Component({
  imports: [
    FormA11yDirective
  ],
  selector: 'app-form-a11y-none-host',
  template: `
    <form
      appFormA11y
      autocomplete="off">
    </form>`
})
export class FormA11yNoneHostComponent {
}