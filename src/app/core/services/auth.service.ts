import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, map, tap } from 'rxjs';
import { API_ENDPOINTS } from '../constants/api-endpoints.constant';
import { AuthResponse, AuthUser, LoginPayload } from '../models/auth.model';
import { ApiService } from './api.service';
import { TokenStorageService } from './token-storage.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly tokenStorage = inject(TokenStorageService);
  private readonly router = inject(Router);

  readonly currentUser = signal<AuthUser | null>(this.tokenStorage.getUser());

  login(payload: LoginPayload): Observable<AuthResponse> {
    return this.api.post<AuthResponse, LoginPayload>(API_ENDPOINTS.authLogin, payload).pipe(
      map((res) => res.data),
      tap((auth) => {
        this.tokenStorage.setToken(auth.token);
        this.tokenStorage.setUser(auth.user);
        this.currentUser.set(auth.user);
      })
    );
  }

  logout(): void {
    this.tokenStorage.clear();
    this.currentUser.set(null);
    this.router.navigate(['/auth/login']);
  }

  isAuthenticated(): boolean {
    return !!this.tokenStorage.getToken();
  }
}
