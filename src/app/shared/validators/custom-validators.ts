import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export class CustomValidators {
  static slug(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value as string;
      if (!value) {
        return null;
      }
      return SLUG_PATTERN.test(value) ? null : { slug: true };
    };
  }

  static minArrayLength(min: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value as unknown[] | null;
      if (!value || value.length < min) {
        return { minArrayLength: { required: min, actual: value?.length ?? 0 } };
      }
      return null;
    };
  }
}
