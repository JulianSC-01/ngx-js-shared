import { Component, input } from "@angular/core";
import { PageHeaderComponent } from "../page-header.component";

@Component({
  imports: [
    PageHeaderComponent
  ],
  selector: 'app-page-header-host',
  template: `
    <app-page-header
      [pageTitle]="pageTitle()">
      Page header
    </app-page-header>`
})
export class PageHeaderHostComponent {
  protected readonly pageTitle =
    input('');
}