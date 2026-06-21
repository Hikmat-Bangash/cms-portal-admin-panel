import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipInputEvent, MatChipsModule } from '@angular/material/chips';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';
import { ProjectPayload } from '../../../core/models/project.model';
import { ProjectService } from '../../../core/services/project.service';
import { NotificationService } from '../../../core/services/notification.service';
import { CustomValidators } from '../../../shared/validators/custom-validators';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatChipsModule,
    MatCheckboxModule,
    MatAutocompleteModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './project-form.component.html',
})
export class ProjectFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly projectService = inject(ProjectService);
  private readonly notification = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly projectId = this.route.snapshot.paramMap.get('id');
  readonly isEditMode = !!this.projectId;
  readonly submitting = signal(false);
  readonly loading = signal(this.isEditMode);

  readonly categories = ['FinTech', 'E-Commerce', 'Healthcare', 'Architecture', 'CleanTech', 'EdTech'];

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    slug: ['', [Validators.required, CustomValidators.slug()]],
    client: ['', Validators.required],
    category: ['', Validators.required],
    shortDescription: ['', [Validators.required, Validators.maxLength(200)]],
    description: ['', Validators.required],
    imageUrl: ['', Validators.required],
    completedAt: [new Date(), Validators.required],
    featured: [false],
    technologies: this.fb.nonNullable.control<string[]>([], CustomValidators.minArrayLength(1)),
  });

  constructor() {
    if (this.isEditMode && this.projectId) {
      this.projectService.getById(this.projectId).subscribe({
        next: (project) => {
          this.form.patchValue({ ...project, completedAt: new Date(project.completedAt) });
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

  addTechnology(event: MatChipInputEvent): void {
    const value = event.value.trim();
    if (value) {
      this.form.controls.technologies.setValue([...this.form.controls.technologies.value, value]);
      this.form.controls.technologies.markAsTouched();
    }
    event.chipInput.clear();
  }

  removeTechnology(tech: string): void {
    this.form.controls.technologies.setValue(this.form.controls.technologies.value.filter((t) => t !== tech));
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const payload: ProjectPayload = {
      ...value,
      completedAt: value.completedAt.toISOString().slice(0, 10),
    };

    this.submitting.set(true);
    const request =
      this.isEditMode && this.projectId
        ? this.projectService.update(this.projectId, payload)
        : this.projectService.create(payload);

    request.pipe(finalize(() => this.submitting.set(false))).subscribe({
      next: () => {
        this.notification.success(`Project ${this.isEditMode ? 'updated' : 'created'} successfully.`);
        this.router.navigate(['/projects']);
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/projects']);
  }
}
