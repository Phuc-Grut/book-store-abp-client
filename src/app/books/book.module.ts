import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { BookRoutingModule } from './book-routing.module';
import { BookComponent } from './book.component';
import { NgbDatepickerModule, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  imports: [
    SharedModule,
    BookRoutingModule,
    BookComponent,
    NgbDatepickerModule,
    NgbDropdownModule, // << thêm
  ],
})
export class BookModule {}
