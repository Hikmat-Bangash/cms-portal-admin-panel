import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { Observable, delay, of, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { API_ENDPOINTS } from '../constants/api-endpoints.constant';
import {
  MOCK_BLOGS,
  MOCK_CREDENTIALS,
  MOCK_MESSAGES,
  MOCK_PROJECTS,
  MOCK_SERVICES,
  MOCK_TEAM,
  MOCK_USER,
} from '../data/mock-data';
import { ApiResponse, PaginatedResult } from '../models/api-response.model';
import { AuthResponse, LoginPayload } from '../models/auth.model';
import { DashboardStats } from '../models/dashboard.model';

interface MockEntity {
  id: string;
  [key: string]: unknown;
}

interface CollectionResource {
  items: MockEntity[];
  searchFields: string[];
}

function ok<T>(data: T): ApiResponse<T> {
  return { data, success: true };
}

function respond<T>(data: T): Observable<HttpResponse<ApiResponse<T>>> {
  return of(new HttpResponse({ body: ok(data), status: 200 })).pipe(delay(environment.mockDelayMs));
}

function fail(status: number, message: string): Observable<never> {
  return throwError(
    () => new HttpErrorResponse({ status, error: { message }, statusText: message })
  ).pipe(delay(environment.mockDelayMs));
}

function paginate<T>(items: readonly T[], page: number, pageSize: number): PaginatedResult<T> {
  const start = (page - 1) * pageSize;
  return { items: items.slice(start, start + pageSize), total: items.length, page, pageSize };
}

function search(items: readonly MockEntity[], term: string | null, fields: string[]): MockEntity[] {
  if (!term) {
    return [...items];
  }
  const needle = term.toLowerCase();
  return items.filter((item) => fields.some((field) => String(item[field] ?? '').toLowerCase().includes(needle)));
}

function isAuthorized(req: { headers: { get(name: string): string | null } }): boolean {
  return !!req.headers.get('Authorization')?.startsWith('Bearer ');
}

function buildCollections(): Record<string, CollectionResource> {
  return {
    [API_ENDPOINTS.blogs]: {
      items: MOCK_BLOGS as unknown as MockEntity[],
      searchFields: ['title', 'category', 'author'],
    },
    [API_ENDPOINTS.projects]: {
      items: MOCK_PROJECTS as unknown as MockEntity[],
      searchFields: ['title', 'client', 'category'],
    },
    [API_ENDPOINTS.services]: {
      items: MOCK_SERVICES as unknown as MockEntity[],
      searchFields: ['title', 'shortDescription'],
    },
    [API_ENDPOINTS.team]: {
      items: MOCK_TEAM as unknown as MockEntity[],
      searchFields: ['name', 'role', 'email'],
    },
    [API_ENDPOINTS.messages]: {
      items: MOCK_MESSAGES as unknown as MockEntity[],
      searchFields: ['name', 'email', 'subject'],
    },
  };
}

export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  if (!environment.useMockData || !req.url.startsWith(environment.apiUrl)) {
    return next(req);
  }

  const path = req.url.replace(environment.apiUrl, '');

  if (req.method === 'POST' && path === API_ENDPOINTS.authLogin) {
    const payload = req.body as LoginPayload;
    if (payload.email === MOCK_CREDENTIALS.email && payload.password === MOCK_CREDENTIALS.password) {
      const auth: AuthResponse = {
        token: `mock-jwt-${btoa(payload.email)}-${Date.now()}`,
        user: MOCK_USER,
      };
      return respond(auth);
    }
    return fail(401, 'Invalid email or password.');
  }

  if (!isAuthorized(req)) {
    return fail(401, 'You must be logged in to access this resource.');
  }

  if (req.method === 'GET' && path === API_ENDPOINTS.authMe) {
    return respond(MOCK_USER);
  }

  if (req.method === 'GET' && path === API_ENDPOINTS.dashboardStats) {
    const stats: DashboardStats = {
      totalBlogs: MOCK_BLOGS.length,
      totalProjects: MOCK_PROJECTS.length,
      totalServices: MOCK_SERVICES.length,
      totalTeamMembers: MOCK_TEAM.length,
      totalMessages: MOCK_MESSAGES.length,
      unreadMessages: MOCK_MESSAGES.filter((m) => !m.read).length,
      recentMessages: [...MOCK_MESSAGES]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 5),
    };
    return respond(stats);
  }

  const collections = buildCollections();
  const collectionEntry = Object.entries(collections).find(
    ([base]) => path === base || path.startsWith(`${base}/`)
  );

  if (collectionEntry) {
    const [base, resource] = collectionEntry;
    const id = path === base ? null : path.slice(base.length + 1);

    if (!id && req.method === 'GET') {
      const page = Number(req.params.get('page')) || 1;
      const pageSize = Number(req.params.get('pageSize')) || 10;
      const filtered = search(resource.items, req.params.get('search'), resource.searchFields);
      return respond(paginate(filtered, page, pageSize));
    }

    if (!id && req.method === 'POST') {
      const newItem: MockEntity = { ...(req.body as object), id: crypto.randomUUID() };
      resource.items.push(newItem);
      return respond(newItem);
    }

    if (id) {
      const index = resource.items.findIndex((item) => item.id === id);

      if (req.method === 'GET') {
        return index === -1 ? fail(404, 'The requested resource was not found.') : respond(resource.items[index]);
      }

      if (req.method === 'PUT' || req.method === 'PATCH') {
        if (index === -1) {
          return fail(404, 'The requested resource was not found.');
        }
        resource.items[index] = { ...resource.items[index], ...(req.body as object), id };
        return respond(resource.items[index]);
      }

      if (req.method === 'DELETE') {
        if (index === -1) {
          return fail(404, 'The requested resource was not found.');
        }
        resource.items.splice(index, 1);
        return respond(undefined);
      }
    }
  }

  return next(req);
};
