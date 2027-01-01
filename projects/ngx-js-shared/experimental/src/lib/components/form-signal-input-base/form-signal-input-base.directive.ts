import { booleanAttribute, computed, Directive, ElementRef, inject, input, output, viewChild } from '@angular/core';
import { FormField } from '@angular/forms/signals';

@Directive()
export abstract class FormSignalInputBaseDirective {
  readonly formField =
    inject(FormField, { self: true });

  readonly inputErrorMessageId =
    input<string>();
  readonly inputId =
    input<string>();
  readonly inputLabelInvisible =
    input(false, {
      transform: booleanAttribute
    });
  readonly inputLabelText =
    input<string>();
  readonly inputShowErrors =
    input(true, {
      transform: booleanAttribute
    });

  readonly disabled = input(false);
  readonly invalid  = input(false);
  readonly required = input(false);
  readonly touched  = input(false);

  readonly touch = output();

  readonly controlInvalid =
    computed(() =>
      this.invalid() && this.touched());

  /* istanbul ignore start */
  readonly input =
    viewChild.required<
      ElementRef<HTMLElement>>('input');
  /* istanbul ignore stop */

  abstract controlChanged(event : Event): void;

  controlTouched() {
    this.touch.emit();
  }

  focus() {
    this.input().nativeElement.focus();
  }
}