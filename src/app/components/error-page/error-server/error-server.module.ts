import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbmntSharedPipeModule } from '../../../pipe/share-pipe.module';
import { CoreService } from '../../../service/core.service';
import { AbmntMonitoringService } from '../../../service/monitoring.service';
import { CookieService } from 'ngx-cookie';
import { AbmntTokenStorageService } from '../../../service/token-storage.service';
import { RouterModule, Routes } from '@angular/router';
import { AbmntErrorServerComponent } from './abmnt-error-server.component';
import { EMPTY_STRING } from '../../../models/main';

const routes: Routes = [
  {
    path: EMPTY_STRING,
    component: AbmntErrorServerComponent
  }
];

const _modules = [
  RouterModule.forChild(routes),
  CommonModule,
  AbmntSharedPipeModule,
];

const _sevices = [
  CoreService,
  CookieService,
  AbmntMonitoringService,
  AbmntTokenStorageService
];

@NgModule({
  declarations: [AbmntErrorServerComponent],
  imports: _modules,
  exports: [AbmntErrorServerComponent],
  providers: _sevices
})
export class AbmntErrorServerModule {}
