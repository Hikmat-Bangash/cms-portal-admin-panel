import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipInputEvent, MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';
import { ServiceItemPayload } from '../../../core/models/service.model';
import { ServiceItemService } from '../../../core/services/service-item.service';
import { NotificationService } from '../../../core/services/notification.service';
import { CustomValidators } from '../../../shared/validators/custom-validators';

@Component({
  selector: 'app-service-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatSlideToggleModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './service-form.component.html',
})
export class ServiceFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly serviceItemService = inject(ServiceItemService);
  private readonly notification = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly serviceId = this.route.snapshot.paramMap.get('id');
  readonly isEditMode = !!this.serviceId;
  readonly submitting = signal(false);
  readonly loading = signal(this.isEditMode);

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    slug: ['', [Validators.required, CustomValidators.slug()]],
    icon: ['', Validators.required],
    shortDescription: ['', [Validators.required, Validators.maxLength(200)]],
    description: ['', Validators.required],
    active: [true],
    features: this.fb.nonNullable.control<string[]>([], CustomValidators.minArrayLength(1)),
  });

  constructor() {
    if (this.isEditMode && this.serviceId) {
      this.serviceItemService.getById(this.serviceId).subscribe({
        next: (item) => {
          this.form.patchValue(item);
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
    }
  }

  generateSlugFromTitle(): void {
    const title = this.form.controls.title.value;
    if (!this.form.controls.slug.dirty && title) {
      const slug = title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      this.form.controls.slug.setValue(slug);
    }
  }

  addFeature(event: MatChipInputEvent): void {
    const value = event.value.trim();
    if (value) {
      this.form.controls.features.setValue([...this.form.controls.features.value, value]);
      this.form.controls.features.markAsTouched();
    }
    event.chipInput.clear();
  }

  removeFeature(feature: string): void {
    this.form.controls.features.setValue(this.form.controls.features.value.filter((f) => f !== feature));
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: ServiceItemPayload = this.form.getRawValue();

    this.submitting.set(true);
    const request =
      this.isEditMode && this.serviceId
        ? this.serviceItemService.update(this.serviceId, payload)
        : this.serviceItemService.create(payload);

    request.pipe(finalize(() => this.submitting.set(false))).subscribe({
      next: () => {
        this.notification.success(`Service ${this.isEditMode ? 'updated' : 'created'} successfully.`);
        this.router.navigate(['/services']);
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/services']);
  }
}
