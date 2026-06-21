import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { Router } from '@angular/router';
import { Project } from '../../../core/models/project.model';
import { ProjectService } from '../../../core/services/project.service';
import { BaseListComponent } from '../../../shared/base/base-list.component';
import { ListToolbarComponent } from '../../../shared/components/list-toolbar/list-toolbar.component';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [
    DatePipe,
    MatTableModule,
    MatPaginatorModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    ListToolbarComponent,
  ],
  templateUrl: './project-list.component.html',
})
export class ProjectListComponent extends BaseListComponent<Project> {
  protected readonly service = inject(ProjectService);
  private readonly router = inject(Router);

  readonly columns = ['title', 'client', 'category', 'completedAt', 'featured', 'actions'];

  constructor() {
    super();
    this.loadData();
  }

  addNew(): void {
    this.router.navigate(['/projects/new']);
  }

  edit(id: string): void {
    this.router.navigate(['/projects', id, 'edit']);
  }
}
