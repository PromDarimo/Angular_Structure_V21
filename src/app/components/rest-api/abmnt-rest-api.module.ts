import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbmntRestApiComponent } from './abmnt-rest-api.component';
import { AgGridComponentModule } from '../grid/abmnt-grid.module';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { AuthInterceptor } from '../../interceptors/app.interceptor';
import { AbmntMonitoringService } from '../../service/monitoring.service';
import { AbmntOverlayService } from '../util/overlay/abmnt-overlay.service';
import { AbmntDialogBoxService } from '../../service/dialog-box.service';
import { CoreService } from '../../service/core.service';
import { AbmntCookieService } from '../../service/cookie.service';
import { AbmntTokenStorageService } from '../../service/token-storage.service';
import { CookieService } from 'ngx-cookie';
import { AbmntViewlogJobModule } from '../viewlog-job/abmnt-viewlog-job.module';

const _module = [
  CommonModule,
  AgGridComponentModule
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
  declarations: [AbmntRestApiComponent],
  imports: _module,
  exports: [AbmntRestApiComponent],
  providers: [
    ..._services,
    authInterceptorProviders
  ]
})
export class AbmntRestApiModule {}
