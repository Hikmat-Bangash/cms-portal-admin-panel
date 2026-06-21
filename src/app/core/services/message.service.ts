import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_ENDPOINTS } from '../constants/api-endpoints.constant';
import { PaginatedResult, QueryParams } from '../models/api-response.model';
import { ContactMessage } from '../models/message.model';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class MessageService {
  private readonly api = inject(ApiService);

  getAll(query?: QueryParams): Observable<PaginatedResult<ContactMessage>> {
    return this.api
      .get<PaginatedResult<ContactMessage>>(API_ENDPOINTS.messages, {
        page: query?.page,
        pageSize: query?.pageSize,
        search: query?.search,
      })
      .pipe(map((res) => res.data));
  }

  getById(id: string): Observable<ContactMessage> {
    return this.api.get<ContactMessage>(API_ENDPOINTS.messageById(id)).pipe(map((res) => res.data));
  }

  markAsRead(id: string): Observable<ContactMessage> {
    return this.api
      .patch<ContactMessage, { read: boolean }>(API_ENDPOINTS.messageById(id), { read: true })
      .pipe(map((res) => res.data));
  }

  delete(id: string): Observable<void> {
    return this.api.delete<void>(API_ENDPOINTS.messageById(id)).pipe(map((res) => res.data));
  }
}
