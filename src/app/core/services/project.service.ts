import { Injectable } from '@angular/core';
import { API_ENDPOINTS } from '../constants/api-endpoints.constant';
import { Project, ProjectPayload } from '../models/project.model';
import { CrudService } from './crud.service';

@Injectable({ providedIn: 'root' })
export class ProjectService extends CrudService<Project, ProjectPayload> {
  protected readonly endpoint = API_ENDPOINTS.projects;

  protected idEndpoint(id: string): string {
    return API_ENDPOINTS.projectById(id);
  }
}
