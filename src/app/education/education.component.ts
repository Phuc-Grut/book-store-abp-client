/* eslint-disable @angular-eslint/prefer-inject */
import { ListService, LocalizationModule, PagedResultDto, PermissionService } from '@abp/ng.core';
import { BaseThemeSharedModule, ConfirmationService } from '@abp/ng.theme.shared';
import { CommonModule } from '@angular/common';
import { Component, NO_ERRORS_SCHEMA, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  NgbDateNativeAdapter,
  NgbDateAdapter,
  NgbDatepickerModule,
  NgbDropdownModule,
} from '@ng-bootstrap/ng-bootstrap';
import { query } from '@angular/animations';
import { EducationService } from '../proxy/controllers';
import { educationStatusOptions } from '../proxy/enum';
import { EducationDto } from '../proxy/dto';

@Component({
  selector: 'app-book',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss'],
  schemas: [NO_ERRORS_SCHEMA],
  providers: [ListService, { provide: NgbDateAdapter, useClass: NgbDateNativeAdapter }],
  imports: [
    BaseThemeSharedModule,
    LocalizationModule,
    CommonModule,
    ReactiveFormsModule,
    NgbDatepickerModule,
    NgbDropdownModule,
  ],
})
export class EducationComponent implements OnInit {
  education = { items: [], totalCount: 0 } as PagedResultDto<EducationDto>;
  isModalOpen = false;
  form: FormGroup;
  educationTypes = educationStatusOptions;
  selectedEducation = {} as EducationDto;
  canCreate: boolean = false;

  canEdit: boolean = false;
  canDelete: boolean = false;

  constructor(
    private permissionService: PermissionService,
    public readonly list: ListService,
    private educationService: EducationService,
    private fb: FormBuilder,
    private confirmation: ConfirmationService
  ) {}

  ngOnInit() {
    this.buildForm();

    const educationStreamCreator = query => this.educationService.getList(query);

    this.list.hookToQuery(educationStreamCreator).subscribe(response => {
      this.education = response;
    });
  }

  buildForm() {
    this.form = this.fb.group({
      degree: [this.selectedEducation.degree || '', Validators.required],
    });
  }

  createEd() {
    this.selectedEducation = {} as EducationDto;
    this.buildForm();
    this.isModalOpen = true;
  }

  save() {
    if (this.form.invalid) {
      return;
    }

    const request = this.selectedEducation.id
      ? this.educationService.updateBook(this.selectedEducation.id, this.form.value)
      : this.educationService.createBook(this.form.value);

    request.subscribe(() => {
      this.isModalOpen = false;
      this.form.reset();
      this.list.get();
    });
  }
}
