import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const notification = inject(NotificationService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let message = 'Something went wrong. Please try again.';
      const isLoginRequest = req.url.includes('/auth/login');

      if (error.status === 0) {
        message = 'Unable to connect to the server. Please check your connection.';
      } else if (error.status === 401 && isLoginRequest) {
        message = typeof error.error?.message === 'string' ? error.error.message : 'Invalid email or password.';
      } else if (error.status === 401) {
        message = 'Your session has expired. Please log in again.';
        authService.logout();
      } else if (error.status === 403) {
        message = 'You do not have permission to perform this action.';
      } else if (error.status === 404) {
        message = 'The requested resource was not found.';
      } else if (typeof error.error?.message === 'string') {
        message = error.error.message;
      }

      notification.error(message);
      return throwError(() => new Error(message));
    })
  );
};
