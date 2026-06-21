import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { Router } from '@angular/router';
import { ServiceItem } from '../../../core/models/service.model';
import { ServiceItemService } from '../../../core/services/service-item.service';
import { BaseListComponent } from '../../../shared/base/base-list.component';
import { ListToolbarComponent } from '../../../shared/components/list-toolbar/list-toolbar.component';

@Component({
  selector: 'app-service-list',
  standalone: true,
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    ListToolbarComponent,
  ],
  templateUrl: './service-list.component.html',
})
export class ServiceListComponent extends BaseListComponent<ServiceItem> {
  protected readonly service = inject(ServiceItemService);
  private readonly router = inject(Router);

  readonly columns = ['icon', 'title', 'shortDescription', 'active', 'actions'];

  constructor() {
    super();
    this.loadData();
  }

  addNew(): void {
    this.router.navigate(['/services/new']);
  }

  edit(id: string): void {
    this.router.navigate(['/services', id, 'edit']);
  }
}
