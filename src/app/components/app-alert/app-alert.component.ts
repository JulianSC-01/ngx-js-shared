import { ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AlertComponent, PageHeaderComponent } from 'ngx-js-shared';

@Component({
  imports: [
    AlertComponent,
    PageHeaderComponent,
    RouterLink
  ],
  selector: 'app-app-alert',
  templateUrl: './app-alert.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppAlertComponent {
  readonly dangerAlert =
    viewChild.required<
      AlertComponent>('dangerAlert');

  focusDangerAlert() {
    this.dangerAlert().focus();
  }
}