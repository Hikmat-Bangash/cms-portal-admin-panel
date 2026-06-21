import { Injectable } from '@angular/core';
import { API_ENDPOINTS } from '../constants/api-endpoints.constant';
import { ServiceItem, ServiceItemPayload } from '../models/service.model';
import { CrudService } from './crud.service';

@Injectable({ providedIn: 'root' })
export class ServiceItemService extends CrudService<ServiceItem, ServiceItemPayload> {
  protected readonly endpoint = API_ENDPOINTS.services;

  protected idEndpoint(id: string): string {
    return API_ENDPOINTS.serviceById(id);
  }
}
