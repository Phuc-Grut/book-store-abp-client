import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { BookRoutingModule } from './book-routing.module';
import { NgbDatepickerModule, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { CoreModule  } from '@abp/ng.core';
import { BookComponent } from './book.component';

@NgModule({
  declarations: [
  ],
  imports: [
    SharedModule,
    BookRoutingModule,
    NgbDatepickerModule,
    NgbDropdownModule,
    CoreModule,
    BookComponent,
  ],
})
export class BookModule {}
