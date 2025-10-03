import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { NgbDatepickerModule, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { CoreModule } from '@abp/ng.core';
import { EducationComponent } from './education.component';
import { EducationRoutingModule } from './education-routing.module';

@NgModule({
  declarations: [],
  imports: [
    SharedModule,
    EducationRoutingModule,
    NgbDatepickerModule,
    NgbDropdownModule,
    CoreModule,
    EducationComponent,
  ],
})
export class EducationModule {}
