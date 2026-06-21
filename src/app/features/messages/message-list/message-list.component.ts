import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { ContactMessage } from '../../../core/models/message.model';
import { MessageService } from '../../../core/services/message.service';
import { BaseListComponent } from '../../../shared/base/base-list.component';
import { ListToolbarComponent } from '../../../shared/components/list-toolbar/list-toolbar.component';
import { MessageDetailDialogComponent } from '../message-detail-dialog/message-detail-dialog.component';

@Component({
  selector: 'app-message-list',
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
  templateUrl: './message-list.component.html',
  styleUrl: './message-list.component.scss',
})
export class MessageListComponent extends BaseListComponent<ContactMessage> {
  protected readonly service = inject(MessageService);
  private readonly dialog = inject(MatDialog);

  readonly columns = ['status', 'name', 'subject', 'createdAt', 'actions'];

  constructor() {
    super();
    this.loadData();
  }

  openMessage(message: ContactMessage): void {
    this.dialog.open(MessageDetailDialogComponent, { data: message, width: '480px' });

    if (!message.read) {
      this.service.markAsRead(message.id).subscribe((updated) => {
        this.items.update((list) => list.map((item) => (item.id === updated.id ? updated : item)));
      });
    }
  }
}
