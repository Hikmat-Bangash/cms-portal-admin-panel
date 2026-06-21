import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { Router } from '@angular/router';
import { TeamMember } from '../../../core/models/team.model';
import { TeamService } from '../../../core/services/team.service';
import { BaseListComponent } from '../../../shared/base/base-list.component';
import { ListToolbarComponent } from '../../../shared/components/list-toolbar/list-toolbar.component';

@Component({
  selector: 'app-team-list',
  standalone: true,
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    ListToolbarComponent,
  ],
  templateUrl: './team-list.component.html',
})
export class TeamListComponent extends BaseListComponent<TeamMember> {
  protected readonly service = inject(TeamService);
  private readonly router = inject(Router);

  readonly columns = ['avatar', 'name', 'role', 'email', 'actions'];

  constructor() {
    super();
    this.loadData();
  }

  addNew(): void {
    this.router.navigate(['/team/new']);
  }

  edit(id: string): void {
    this.router.navigate(['/team', id, 'edit']);
  }
}
