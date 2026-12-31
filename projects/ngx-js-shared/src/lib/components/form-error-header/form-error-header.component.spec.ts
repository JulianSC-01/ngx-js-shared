import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, NonNullableFormBuilder, Validators } from '@angular/forms';
import { beforeEach, describe, expect, test, vi } from "vitest";
import { FormErrorHeaderComponent } from './form-error-header.component';

interface TestForm {
  firstName: FormControl<string>;
  lastName: FormControl<string>;
}

describe('FormErrorHeaderComponent', () => {
  let component: FormErrorHeaderComponent;
  let fixture: ComponentFixture<FormErrorHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        FormErrorHeaderComponent
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormErrorHeaderComponent);
    component = fixture.componentInstance;

    await fixture.whenStable();
  });

  test('should create', () => {
    expect(component).toBeDefined();
  });

  test('should clear errors', () => {
    component.errorCountMessage.
      set('Error');

    component.clearErrors();

    expect(component.errorCountMessage()).
      toBe('');
  });

  test('should not count errors', async () => {
    component.errorCountMessage.
      set('Error');

    await fixture.whenStable();

    component.countErrors();

    expect(component.alert()).
      toBeDefined();
    expect(component.errorCountMessage()).
      toBe('Error');
  });

  describe('should count errors', () => {
    let form: FormGroup<TestForm>;

    beforeEach(() => {
      const formBuilder =
        TestBed.inject(NonNullableFormBuilder);

      form = formBuilder.group<TestForm>({
        firstName: formBuilder.control('',
          Validators.required),
        lastName: formBuilder.control('',
          Validators.required),
      });

      form.markAllAsDirty();

      fixture.componentRef.setInput(
        'errorFormGroup', form);
    });

    test('should count 0 errors', async () => {
      form.controls.firstName.setValue('Julian');
      form.controls.lastName.setValue('Salati');

      component.countErrors();

      await fixture.whenStable();

      expect(component.alert()).
        toBeUndefined();
      expect(component.errorCountMessage()).
        toBe('');
    })

    test('should count 1 error', async () => {
      form.controls.firstName.setValue('Julian');

      component.countErrors();

      await fixture.whenStable();

      expect(component.alert()).
        toBeDefined();
      expect(component.errorCountMessage()).
        toBe('Please correct the error on this page.');
    });

    test('should count 2 errors', async () => {
      component.countErrors();

      await fixture.whenStable();

      expect(component.alert()).
        toBeDefined();
      expect(component.errorCountMessage()).
        toBe('Please correct the 2 errors on this page.');
    });
  });

  test('should focus', async () => {
    component.errorCountMessage.
      set('Error');

    await fixture.whenStable();

    const alertComponent =
      component.alert();

    vi.spyOn(alertComponent!, 'focus');
    vi.useFakeTimers();

    component.focus();

    vi.runAllTimers();

    expect(alertComponent!.focus).
      toHaveBeenCalledOnce();

    vi.useRealTimers();
  });
});