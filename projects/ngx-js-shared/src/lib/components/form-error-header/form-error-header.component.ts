import { ChangeDetectionStrategy, Component, input, signal, viewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormHelper } from '../../util/form.helper';
import { AlertComponent } from '../alert/alert.component';

@Component({
  imports: [
    AlertComponent
  ],
  selector: 'app-form-error-header',
  templateUrl: './form-error-header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FormErrorHeaderComponent {
  readonly errorFormGroup =
    input<FormGroup<any>>();
  readonly errorMessage =
    input<string>();

  readonly errorCountMessage =
    signal<string>('');

  /* istanbul ignore start */
  readonly alert =
    viewChild(AlertComponent);
  /* istanbul ignore stop */

  clearErrors() {
    this.errorCountMessage.set('');
  }

  countErrors() {
    const formGroup =
      this.errorFormGroup();

    if (formGroup) {
      this.errorCountMessage.set(
        FormHelper.getErrorCountMessage(formGroup));

      this.focus();
    }
  }

  focus() {
    setTimeout(() =>
      this.alert()?.focus());
  }
}