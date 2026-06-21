import { Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';
import { DashboardService } from '../../core/services/dashboard.service';
import { DashboardStats } from '../../core/models/dashboard.model';

interface StatCard {
  label: string;
  value: number;
  icon: string;
  route: string;
  color: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MatCardModule, MatIconModule, MatListModule, MatButtonModule, MatProgressSpinnerModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  private readonly dashboardService = inject(DashboardService);

  readonly stats = signal<DashboardStats | null>(null);
  readonly loading = signal(true);

  readonly statCards = computed<StatCard[]>(() => {
    const stats = this.stats();
    if (!stats) {
      return [];
    }
    return [
      { label: 'Blog Posts', value: stats.totalBlogs, icon: 'article', route: '/blogs', color: '#3f51b5' },
      { label: 'Projects', value: stats.totalProjects, icon: 'work', route: '/projects', color: '#009688' },
      { label: 'Services', value: stats.totalServices, icon: 'design_services', route: '/services', color: '#ff9800' },
      { label: 'Team Members', value: stats.totalTeamMembers, icon: 'groups', route: '/team', color: '#673ab7' },
      { label: 'Messages', value: stats.totalMessages, icon: 'mail', route: '/messages', color: '#e91e63' },
      {
        label: 'Unread Messages',
        value: stats.unreadMessages,
        icon: 'mark_email_unread',
        route: '/messages',
        color: '#f44336',
      },
    ];
  });

  constructor() {
    this.dashboardService.getStats().subscribe({
      next: (stats) => {
        this.stats.set(stats);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}
