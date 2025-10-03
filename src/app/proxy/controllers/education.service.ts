import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';
import type { CreateUpdateEducationDto, EducationDto } from '../dto/models';

@Injectable({
  providedIn: 'root',
})
export class EducationService {
  apiName = 'Default';
  

  createBook = (input: CreateUpdateEducationDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EducationDto>({
      method: 'POST',
      url: '/api/app/education',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  deleteBook = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/education/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getBook = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EducationDto>({
      method: 'GET',
      url: `/api/app/education/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<EducationDto>>({
      method: 'GET',
      url: '/api/app/education',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  updateBook = (id: string, input: CreateUpdateEducationDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, EducationDto>({
      method: 'PUT',
      url: `/api/app/education/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  // eslint-disable-next-line @angular-eslint/prefer-inject
  constructor(private restService: RestService) {}
}
