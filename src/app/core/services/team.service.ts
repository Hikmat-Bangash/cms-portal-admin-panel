import { Injectable } from '@angular/core';
import { API_ENDPOINTS } from '../constants/api-endpoints.constant';
import { TeamMember, TeamMemberPayload } from '../models/team.model';
import { CrudService } from './crud.service';

@Injectable({ providedIn: 'root' })
export class TeamService extends CrudService<TeamMember, TeamMemberPayload> {
  protected readonly endpoint = API_ENDPOINTS.team;

  protected idEndpoint(id: string): string {
    return API_ENDPOINTS.teamById(id);
  }
}
