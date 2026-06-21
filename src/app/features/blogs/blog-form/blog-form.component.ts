import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipInputEvent, MatChipsModule } from '@angular/material/chips';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';
import { BlogPostPayload, BlogStatus } from '../../../core/models/blog.model';
import { BlogService } from '../../../core/services/blog.service';
import { NotificationService } from '../../../core/services/notification.service';
import { CustomValidators } from '../../../shared/validators/custom-validators';

@Component({
  selector: 'app-blog-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatDatepickerModule,
    MatChipsModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './blog-form.component.html',
})
export class BlogFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly blogService = inject(BlogService);
  private readonly notification = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly blogId = this.route.snapshot.paramMap.get('id');
  readonly isEditMode = !!this.blogId;
  readonly submitting = signal(false);
  readonly loading = signal(this.isEditMode);

  readonly categories = ['Technology', 'Design', 'Development', 'Business', 'Marketing'];
  readonly statuses: BlogStatus[] = ['draft', 'published'];

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    slug: ['', [Validators.required, CustomValidators.slug()]],
    excerpt: ['', [Validators.required, Validators.maxLength(200)]],
    content: ['', Validators.required],
    author: ['', Validators.required],
    category: ['', Validators.required],
    imageUrl: ['', Validators.required],
    status: this.fb.nonNullable.control<BlogStatus>('draft', Validators.required),
    publishedAt: [new Date(), Validators.required],
    tags: this.fb.nonNullable.control<string[]>([], CustomValidators.minArrayLength(1)),
  });

  constructor() {
    if (this.isEditMode && this.blogId) {
      this.blogService.getById(this.blogId).subscribe({
        next: (post) => {
          this.form.patchValue({ ...post, publishedAt: new Date(post.publishedAt) });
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

  addTag(event: MatChipInputEvent): void {
    const value = event.value.trim();
    if (value) {
      this.form.controls.tags.setValue([...this.form.controls.tags.value, value]);
      this.form.controls.tags.markAsTouched();
    }
    event.chipInput.clear();
  }

  removeTag(tag: string): void {
    this.form.controls.tags.setValue(this.form.controls.tags.value.filter((t) => t !== tag));
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const payload: BlogPostPayload = {
      ...value,
      publishedAt: value.publishedAt.toISOString().slice(0, 10),
    };

    this.submitting.set(true);
    const request =
      this.isEditMode && this.blogId
        ? this.blogService.update(this.blogId, payload)
        : this.blogService.create(payload);

    request.pipe(finalize(() => this.submitting.set(false))).subscribe({
      next: () => {
        this.notification.success(`Blog post ${this.isEditMode ? 'updated' : 'created'} successfully.`);
        this.router.navigate(['/blogs']);
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/blogs']);
  }
}
