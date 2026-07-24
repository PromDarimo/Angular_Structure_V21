import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AbmntLoginComponent } from './abmnt-login.component';
import { AbmntSharedPipeModule } from '../../pipe/share-pipe.module';
import { AbmntMonitoringHeaderModule } from '../monitoring-header/abmnt-monitoring-header.module';
import { AbmntOverlayService } from '../util/overlay/abmnt-overlay.service';
import { AbmntDialogBoxService } from '../../service/dialog-box.service';
import { AbmntMonitoringService } from '../../service/monitoring.service';
import { LoggedGuard } from '../../guards/logged.guard';
import { AbmntCookieService } from '../../service/cookie.service';
import { CookieModule, CookieService } from 'ngx-cookie';
import { AbmntTokenStorageService } from '../../service/token-storage.service';
import { AuthService } from '../../service/auth.service';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { AuthInterceptor } from '../../interceptors/app.interceptor';
import { AbmntStaticService } from '../../service/abmnt-static.service';
import { EMPTY_STRING } from '../../models/main';
import { AbmntStorageService } from '../../service/abmnt-storage.service';
import { ReactiveFormsModule } from '@angular/forms';

const routes: Routes = [
  {
    path: EMPTY_STRING,
    component: AbmntLoginComponent,
    canActivate: [LoggedGuard]
  }
];

const _modules = [
  RouterModule.forChild(routes),
  CookieModule.withOptions(),
  CommonModule,
  AbmntSharedPipeModule,
  AbmntMonitoringHeaderModule,
  MatCardModule,
  MatButtonModule,
  MatFormFieldModule,
  MatInputModule,
  MatMenuModule,
  MatTooltipModule,
  ReactiveFormsModule
];

const _services = [
  AbmntDialogBoxService,
  AbmntOverlayService,
  AbmntMonitoringService,
  AbmntCookieService,
  AbmntTokenStorageService,
  AuthService,
  LoggedGuard,
  CookieService,
  AbmntStaticService,
  AbmntStorageService,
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
  declarations: [AbmntLoginComponent],
  imports: _modules,
  exports: [AbmntLoginComponent],
  providers: [
    ..._services,
    authInterceptorProviders
  ]
})
export class AbmntLoginModule {}
