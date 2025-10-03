import { mapEnumToOptions } from '@abp/ng.core';

export enum EducationStatus {
  Active = 0,
  Deleted = 1,
}

export const educationStatusOptions = mapEnumToOptions(EducationStatus);
