import { Injectable } from '@angular/core';
import { API_ENDPOINTS } from '../constants/api-endpoints.constant';
import { BlogPost, BlogPostPayload } from '../models/blog.model';
import { CrudService } from './crud.service';

@Injectable({ providedIn: 'root' })
export class BlogService extends CrudService<BlogPost, BlogPostPayload> {
  protected readonly endpoint = API_ENDPOINTS.blogs;

  protected idEndpoint(id: string): string {
    return API_ENDPOINTS.blogById(id);
  }
}
