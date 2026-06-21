import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { Router } from '@angular/router';
import { BlogPost } from '../../../core/models/blog.model';
import { BlogService } from '../../../core/services/blog.service';
import { BaseListComponent } from '../../../shared/base/base-list.component';
import { ListToolbarComponent } from '../../../shared/components/list-toolbar/list-toolbar.component';

@Component({
  selector: 'app-blog-list',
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
  templateUrl: './blog-list.component.html',
})
export class BlogListComponent extends BaseListComponent<BlogPost> {
  protected readonly service = inject(BlogService);
  private readonly router = inject(Router);

  readonly columns = ['title', 'category', 'status', 'publishedAt', 'actions'];

  constructor() {
    super();
    this.loadData();
  }

  addNew(): void {
    this.router.navigate(['/blogs/new']);
  }

  edit(id: string): void {
    this.router.navigate(['/blogs', id, 'edit']);
  }
}
