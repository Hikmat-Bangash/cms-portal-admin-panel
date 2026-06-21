import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Component, inject, signal } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { map } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { DashboardService } from '../../../core/services/dashboard.service';
import { LoadingService } from '../../../core/services/loading.service';

interface NavItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatProgressBarModule,
    MatBadgeModule,
  ],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss',
})
export class AdminLayoutComponent {
  private readonly authService = inject(AuthService);
  private readonly dashboardService = inject(DashboardService);
  protected readonly loadingService = inject(LoadingService);
  private readonly breakpointObserver = inject(BreakpointObserver);

  readonly currentUser = this.authService.currentUser;
  readonly unreadMessages = signal(0);
  readonly isHandset = signal(false);

  readonly navItems: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Blogs', icon: 'article', route: '/blogs' },
    { label: 'Projects', icon: 'work', route: '/projects' },
    { label: 'Services', icon: 'design_services', route: '/services' },
    { label: 'Team', icon: 'groups', route: '/team' },
    { label: 'Messages', icon: 'mail', route: '/messages' },
  ];

  constructor() {
    this.breakpointObserver
      .observe(Breakpoints.Handset)
      .pipe(map((result) => result.matches))
      .subscribe((matches) => this.isHandset.set(matches));

    this.dashboardService.getStats().subscribe({
      next: (stats) => this.unreadMessages.set(stats.unreadMessages),
      error: () => this.unreadMessages.set(0),
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
