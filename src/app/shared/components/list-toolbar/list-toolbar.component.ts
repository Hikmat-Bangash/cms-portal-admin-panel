import { Component, EventEmitter, Input, OnDestroy, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Subscription, debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-list-toolbar',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule],
  templateUrl: './list-toolbar.component.html',
  styleUrl: './list-toolbar.component.scss',
})
export class ListToolbarComponent implements OnDestroy {
  @Input() title = '';
  @Input() addLabel = 'Add New';
  @Input() searchPlaceholder = 'Search...';
  @Input() showAddButton = true;
  @Output() search = new EventEmitter<string>();
  @Output() add = new EventEmitter<void>();

  readonly searchControl = new FormControl('', { nonNullable: true });
  private readonly subscription: Subscription;

  constructor() {
    this.subscription = this.searchControl.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((value) => this.search.emit(value.trim()));
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
