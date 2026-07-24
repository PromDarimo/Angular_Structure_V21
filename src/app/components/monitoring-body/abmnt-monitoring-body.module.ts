import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MAT_TOOLTIP_DEFAULT_OPTIONS } from '@angular/material/tooltip';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from '../../guards/auth.guard';
import { EMPTY_STRING } from '../../models/main';
import { AbmntStorageService } from '../../service/abmnt-storage.service';
import { AbmntMonitoringService } from '../../service/monitoring.service';
import { AbmntLinuxJobModule } from '../linux-job/abmnt-linux-job.module';
import { AbmntMonitoringHeaderModule } from '../monitoring-header/abmnt-monitoring-header.module';
import { AbmntRestApiModule } from '../rest-api/abmnt-rest-api.module';
import { AbmntCustomTooltipDefaults } from '../util/tooltip/abmnt-custom-tooltip';
import { AbmntMonitoringBodyComponent } from './abmnt-monitoring-body.component';

const routes: Routes = [
  {
    path: EMPTY_STRING,
    component: AbmntMonitoringBodyComponent,
    canActivate: [AuthGuard]
  }
];

const _modules = [
  RouterModule.forChild(routes),
  CommonModule,
  AbmntLinuxJobModule,
  AbmntRestApiModule,
  AbmntMonitoringHeaderModule,
  MatProgressBarModule
];

const _services = [
  AbmntMonitoringService,
  AuthGuard,
  AbmntStorageService
];

const _tooltipProvider = {
  provide: MAT_TOOLTIP_DEFAULT_OPTIONS,
  useValue: AbmntCustomTooltipDefaults
};

@NgModule({
  declarations: [AbmntMonitoringBodyComponent],
  imports: _modules,
  exports: [AbmntMonitoringBodyComponent],
  providers: [
    ..._services,
    _tooltipProvider
  ]
})
export class AbmntMonitoringBodyModule {}
