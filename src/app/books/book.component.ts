/* eslint-disable @angular-eslint/prefer-inject */
import { ListService, LocalizationModule, PagedResultDto, PermissionService  } from '@abp/ng.core';
import { Component, OnInit, NO_ERRORS_SCHEMA } from '@angular/core';
import { BookDto } from '../proxy/dto';
import { BaseThemeSharedModule, Confirmation, ConfirmationService } from '@abp/ng.theme.shared';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { bookTypeOptions } from '../proxy/enum';
import {
  NgbDateNativeAdapter,
  NgbDateAdapter,
  NgbDatepickerModule,
  NgbDropdownModule,
} from '@ng-bootstrap/ng-bootstrap';
import { BookService } from '../proxy/controllers';

@Component({
  selector: 'app-book',
  templateUrl: './book.component.html',
  styleUrls: ['./book.component.scss'],
  schemas: [NO_ERRORS_SCHEMA],
  providers: [
    ListService,
    { provide: NgbDateAdapter, useClass: NgbDateNativeAdapter },
  ],
  imports: [
    BaseThemeSharedModule,
    LocalizationModule,
    CommonModule,
    DatePipe,
    CurrencyPipe,
    ReactiveFormsModule,
    NgbDatepickerModule,
    NgbDropdownModule
  ],
})
export class BookComponent implements OnInit {
  book = { items: [], totalCount: 0 } as PagedResultDto<BookDto>;
  isModalOpen = false;
  form: FormGroup;
  bookTypes = bookTypeOptions;
  selectedBook = {} as BookDto;
  canCreate: boolean = false; 
  
  canEdit: boolean = false; 
  canDelete: boolean = false; 

  constructor(
    private permissionService: PermissionService,
    public readonly list: ListService,
    private bookService: BookService,
    private fb: FormBuilder,
    private confirmation: ConfirmationService 
  ) {}

  ngOnInit() {
    this.buildForm();
    const bookStreamCreator = query => this.bookService.getBooks(query);

    this.list.hookToQuery(bookStreamCreator).subscribe(response => {
      this.book = response;
    });

    this.canCreate = this.permissionService.getGrantedPolicy('BookStore.Books.Create');
    this.canDelete = this.permissionService.getGrantedPolicy('BookStore.Books.Delete');
    this.canEdit = this.permissionService.getGrantedPolicy('BookStore.Books.Edit');
  }
  
  createBook() {
    this.selectedBook = {} as BookDto;
    this.buildForm();
    this.isModalOpen = true;
  }

  editBook(id: string) {
    console.log("🚀 ~ BookComponent ~ editBook ~ id:", id);
    this.bookService.getBook(id).subscribe(book => {
      this.selectedBook = book;
      this.buildForm();
      this.isModalOpen = true;
    });
  }

  buildForm() {
    this.form = this.fb.group({
      name: [this.selectedBook.name || '', Validators.required],
      type: [this.selectedBook.type || null, Validators.required],
      publishDate: [
        this.selectedBook.publishDate ? new Date(this.selectedBook.publishDate) : null,
        Validators.required,
      ],
      price: [this.selectedBook.price || null, Validators.required],
    });
  }

  save() {
    if (this.form.invalid) {
      return;
    }

    const request = this.selectedBook.id
      ? this.bookService.updateBook(this.selectedBook.id, this.form.value)
      : this.bookService.createBook(this.form.value);

    request.subscribe(() => {
      this.isModalOpen = false;
      this.form.reset();
      this.list.get();
    });
  }

  delete(id: string) {
    this.confirmation.warn('::AreYouSureToDelete', '::AreYouSure').subscribe((status) => {
      if (status === Confirmation.Status.confirm) {
        this.bookService.deleteBook(id).subscribe(() => this.list.get());
      }
    });
  }
}
