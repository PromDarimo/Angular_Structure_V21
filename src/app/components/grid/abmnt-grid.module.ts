import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgGridModule } from 'ag-grid-angular';
import { AgGridComponent } from './abmnt-grid.component';

const _modules = [
  CommonModule,
  AgGridModule
];

@NgModule({
  declarations: [AgGridComponent],
  imports: _modules,
  exports: [AgGridComponent]
})
export class AgGridComponentModule {}
