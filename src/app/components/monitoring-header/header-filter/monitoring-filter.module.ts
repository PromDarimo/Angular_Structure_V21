import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AbmntSharedPipeModule } from '../../../pipe/share-pipe.module';
import { MonitoringFilterComponent } from './monitoring-filter.component';

const _modules = [
  CommonModule,
  MatButtonModule,
  MatToolbarModule,
  MatTooltipModule,
  MatFormField,
  MatSelect,
  MatLabel,
  MatOption,
  FormsModule,
  MatInputModule,
  AbmntSharedPipeModule
];

@NgModule({
  declarations: [MonitoringFilterComponent],
  imports: _modules,
  exports: [MonitoringFilterComponent]
})
export class MonitoringFilterModule {}
