import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';
import { TeamMemberPayload } from '../../../core/models/team.model';
import { TeamService } from '../../../core/services/team.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-team-form',
  standalone: true,
  imports: [ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatProgressSpinnerModule],
  templateUrl: './team-form.component.html',
})
export class TeamFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly teamService = inject(TeamService);
  private readonly notification = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly memberId = this.route.snapshot.paramMap.get('id');
  readonly isEditMode = !!this.memberId;
  readonly submitting = signal(false);
  readonly loading = signal(this.isEditMode);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    role: ['', Validators.required],
    bio: ['', [Validators.required, Validators.maxLength(300)]],
    email: ['', [Validators.required, Validators.email]],
    imageUrl: ['', Validators.required],
    linkedIn: [''],
    twitter: [''],
  });

  constructor() {
    if (this.isEditMode && this.memberId) {
      this.teamService.getById(this.memberId).subscribe({
        next: (member) => {
          this.form.patchValue(member);
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const payload: TeamMemberPayload = {
      ...value,
      linkedIn: value.linkedIn || undefined,
      twitter: value.twitter || undefined,
    };

    this.submitting.set(true);
    const request =
      this.isEditMode && this.memberId
        ? this.teamService.update(this.memberId, payload)
        : this.teamService.create(payload);

    request.pipe(finalize(() => this.submitting.set(false))).subscribe({
      next: () => {
        this.notification.success(`Team member ${this.isEditMode ? 'updated' : 'added'} successfully.`);
        this.router.navigate(['/team']);
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/team']);
  }
}
