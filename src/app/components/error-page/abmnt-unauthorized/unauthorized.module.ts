import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { EMPTY_STRING } from '../../../models/main';
import { AbmntUnauthorizedComponent } from './abmnt-unauthorized.component';
import { AbmntSharedPipeModule } from '../../../pipe/share-pipe.module';
import { CoreService } from '../../../service/core.service';
import { CookieService } from 'ngx-cookie';
import { AbmntMonitoringService } from '../../../service/monitoring.service';
import { AbmntTokenStorageService } from '../../../service/token-storage.service';

const routes: Routes = [
  {
    path: EMPTY_STRING,
    component: AbmntUnauthorizedComponent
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
  declarations: [AbmntUnauthorizedComponent],
  imports: _modules,
  providers: _sevices
})
export class UnauthorizedModule {}
