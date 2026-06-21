import { Directive, inject, signal } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { ListDataService } from '../../core/services/crud.service';
import { NotificationService } from '../../core/services/notification.service';
import { ConfirmDialogService } from '../services/confirm-dialog.service';

@Directive()
export abstract class BaseListComponent<T extends { id: string }> {
  protected abstract readonly service: ListDataService<T>;
  protected readonly confirmDialog = inject(ConfirmDialogService);
  protected readonly notification = inject(NotificationService);

  readonly items = signal<T[]>([]);
  readonly total = signal(0);
  readonly pageIndex = signal(0);
  readonly pageSize = signal(10);
  readonly searchTerm = signal('');
  readonly loading = signal(false);

  loadData(): void {
    this.loading.set(true);
    this.service
      .getAll({ page: this.pageIndex() + 1, pageSize: this.pageSize(), search: this.searchTerm() })
      .subscribe({
        next: (result) => {
          this.items.set(result.items);
          this.total.set(result.total);
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
  }

  onSearch(term: string): void {
    this.searchTerm.set(term);
    this.pageIndex.set(0);
    this.loadData();
  }

  onPage(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
    this.loadData();
  }

  deleteItem(id: string, label: string): void {
    this.confirmDialog
      .confirm({
        title: 'Delete confirmation',
        message: `Are you sure you want to delete "${label}"? This action cannot be undone.`,
        confirmLabel: 'Delete',
        destructive: true,
      })
      .subscribe((confirmed) => {
        if (!confirmed) {
          return;
        }
        this.service.delete(id).subscribe({
          next: () => {
            this.notification.success('Deleted successfully.');
            this.loadData();
          },
        });
      });
  }
}
