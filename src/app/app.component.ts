import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PageFooterComponent } from 'ngx-js-shared';

@Component({
  imports: [
    PageFooterComponent,
    RouterOutlet
  ],
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
}