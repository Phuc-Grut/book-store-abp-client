import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { ThemeSharedModule } from '@abp/ng.theme.shared';

@NgModule({
  imports: [CommonModule, NgxDatatableModule, ThemeSharedModule],
  exports: [CommonModule, NgxDatatableModule, ThemeSharedModule],
})
export class SharedModule {}


