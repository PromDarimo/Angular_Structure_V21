import { provideHttpClient } from '@angular/common/http';
import { isDevMode, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule, provideAnimations } from '@angular/platform-browser/animations';
import { ServiceWorkerModule } from '@angular/service-worker';
import { NgxSpinnerModule } from 'ngx-spinner';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AbmntAddJobModule } from './components/abmnt-add-job/abmnt-add-job.module';
import { AbmntAddServerModule } from './components/abmnt-add-server/add-server.module';
import { AbmntModifyJobModule } from './components/modify-job/abmnt-modify-job.module';
import { AbmntUpdateJobModule } from './components/update-job/update-job.module';
import { AlertDialogModule } from './components/util/dialog/abmnt-alert-dialog/abmnt-alert-dialog.module';
import { ConfirmDialogModule } from './components/util/dialog/abmnt-confirm-dialog/abmnt-confirm-dialog.module';
import { AbmntOverlayService } from './components/util/overlay/abmnt-overlay.service';
import { AbmntViewlogJobModule } from './components/viewlog-job/abmnt-viewlog-job.module';
import { AbmntStaticService } from './service/abmnt-static.service';
import { AbmntCookieService } from './service/cookie.service';
import { CoreService } from './service/core.service';
import { AbmntDialogBoxService } from './service/dialog-box.service';
import { AbmntSecureAuthService } from './service/secure-auth.service';

const _components = [
  AppComponent
];

const _modules = [
  BrowserModule,
  AppRoutingModule,
  BrowserAnimationsModule,
  AlertDialogModule,
  ConfirmDialogModule,
  AbmntViewlogJobModule,
  AbmntModifyJobModule,
  AbmntUpdateJobModule,
  AbmntAddServerModule,
  AbmntAddJobModule,
  NgxSpinnerModule.forRoot({
    type: 'ball-scale-multiple'
  }),
  ServiceWorkerModule.register('ngsw-worker.js', {
    enabled: !isDevMode(),
    registrationStrategy: 'registerImmediately',
  }),
];

const _services = [
  AbmntDialogBoxService,
  AbmntOverlayService,
  CoreService,
  AbmntCookieService,
  AbmntSecureAuthService,
  AbmntStaticService,
  provideAnimations(),
  provideHttpClient()
];

@NgModule({
  declarations: _components,
  imports: _modules,
  bootstrap: [AppComponent],
  providers: [_services]
})
export class AppModule {}
