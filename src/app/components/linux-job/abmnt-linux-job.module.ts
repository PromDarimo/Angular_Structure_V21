import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbmntLinuxJobComponent } from './abmnt-linux-job.component';
import { AgGridComponentModule } from '../grid/abmnt-grid.module';
import { AbmntDialogBoxService } from '../../service/dialog-box.service';
import { AbmntOverlayService } from '../util/overlay/abmnt-overlay.service';
import { CoreService } from '../../service/core.service';
import { AbmntCookieService } from '../../service/cookie.service'
import { AbmntTokenStorageService } from '../../service/token-storage.service';
import { CookieService } from 'ngx-cookie';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { AuthInterceptor } from '../../interceptors/app.interceptor';
import { AbmntMonitoringService } from '../../service/monitoring.service';
import { AbmntViewlogJobModule } from '../viewlog-job/abmnt-viewlog-job.module';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AbmntIntervalService } from '../../service/interval.service';

const _modules = [
  CommonModule,
  AgGridComponentModule,
  MatMenuModule,
  MatButtonModule,
  MatTooltipModule
];

const _services = [
  AbmntDialogBoxService,
  AbmntOverlayService,
  CoreService,
  AbmntCookieService,
  AbmntTokenStorageService,
  CookieService,
  AbmntMonitoringService,
  AbmntViewlogJobModule,
  AbmntIntervalService,
  provideHttpClient(withInterceptorsFromDi())
];

const authInterceptorProviders = [
  {
    provide: HTTP_INTERCEPTORS,
    useClass: AuthInterceptor,
    multi: true
  }
];

@NgModule({
  declarations: [AbmntLinuxJobComponent],
  imports: _modules,
  exports: [AbmntLinuxJobComponent],
  providers: [
    ..._services,
    authInterceptorProviders
  ]
})
export class AbmntLinuxJobModule {}
