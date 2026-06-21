import { inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { PaginatedResult, QueryParams } from '../models/api-response.model';
import { ApiService } from './api.service';

export interface ListDataService<T> {
  getAll(query?: QueryParams): Observable<PaginatedResult<T>>;
  delete(id: string): Observable<void>;
}

export abstract class CrudService<T extends { id: string }, P = Partial<T>> implements ListDataService<T> {
  protected readonly api = inject(ApiService);
  protected abstract readonly endpoint: string;
  protected abstract idEndpoint(id: string): string;

  getAll(query?: QueryParams): Observable<PaginatedResult<T>> {
    return this.api
      .get<PaginatedResult<T>>(this.endpoint, {
        page: query?.page,
        pageSize: query?.pageSize,
        search: query?.search,
      })
      .pipe(map((res) => res.data));
  }

  getById(id: string): Observable<T> {
    return this.api.get<T>(this.idEndpoint(id)).pipe(map((res) => res.data));
  }

  create(payload: P): Observable<T> {
    return this.api.post<T, P>(this.endpoint, payload).pipe(map((res) => res.data));
  }

  update(id: string, payload: P): Observable<T> {
    return this.api.put<T, P>(this.idEndpoint(id), payload).pipe(map((res) => res.data));
  }

  delete(id: string): Observable<void> {
    return this.api.delete<void>(this.idEndpoint(id)).pipe(map((res) => res.data));
  }
}
