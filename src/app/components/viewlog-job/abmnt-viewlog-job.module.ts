import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbmntViewlogJobComponent } from './abmnt-viewlog-job.component';
import { MatButtonModule } from '@angular/material/button';
import { AgGridComponentModule } from "../grid/abmnt-grid.module";
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatTimepickerModule } from '@angular/material/timepicker';
import { AbmntSharedPipeModule } from '../../pipe/share-pipe.module';
import { MomentDateAdapter, MAT_MOMENT_DATE_ADAPTER_OPTIONS } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import { DATE_PICKER_FORMAT } from '../../models/main';
import { AbmntMonitoringService } from '../../service/monitoring.service';
import { AbmntStaticService } from '../../service/abmnt-static.service';
import { MatTooltipModule } from '@angular/material/tooltip';

const _modules = [
  CommonModule,
  MatButtonModule,
  AgGridComponentModule,
  MatFormFieldModule,
  MatDatepickerModule,
  MatInputModule,
  FormsModule,
  MatTimepickerModule,
  ReactiveFormsModule,
  AbmntSharedPipeModule,
  MatTooltipModule
];

const _services = [
  AbmntMonitoringService,
  AbmntStaticService,
  provideNativeDateAdapter(),
  { provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE, MAT_MOMENT_DATE_ADAPTER_OPTIONS] },
  { provide: MAT_DATE_FORMATS, useValue: DATE_PICKER_FORMAT }
];

@NgModule({
  declarations: [AbmntViewlogJobComponent],
  imports: _modules,
  providers: [_services]
})
export class AbmntViewlogJobModule {}
