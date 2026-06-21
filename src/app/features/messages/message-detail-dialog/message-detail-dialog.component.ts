import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ContactMessage } from '../../../core/models/message.model';

@Component({
  selector: 'app-message-detail-dialog',
  standalone: true,
  imports: [DatePipe, MatDialogModule, MatButtonModule],
  templateUrl: './message-detail-dialog.component.html',
})
export class MessageDetailDialogComponent {
  readonly data = inject<ContactMessage>(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<MessageDetailDialogComponent>);

  close(): void {
    this.dialogRef.close();
  }
}
