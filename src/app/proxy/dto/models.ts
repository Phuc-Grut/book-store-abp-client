import type { AuditedEntityDto } from '@abp/ng.core';
import type { BookType } from '../enum/book-type.enum';
import type { EducationStatus } from '../enum/education-status.enum';

export interface BookDto extends AuditedEntityDto<string> {
  name?: string;
  type?: BookType;
  publishDate?: string;
  price: number;
}

export interface CreateUpdateBookDto {
  name: string;
  type: BookType;
  publishDate: string;
  price: number;
}

export interface CreateUpdateEducationDto {
  degree: string;
}

export interface EducationDto extends AuditedEntityDto<string> {
  degree?: string;
  status?: EducationStatus;
}
