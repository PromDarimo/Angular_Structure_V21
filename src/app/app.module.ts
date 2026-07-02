import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.component.module';
import { AppComponent } from './app.component';
import { NgxSpinnerModule } from 'ngx-spinner';
import { AbmntStaticService } from './services/static.service';
import { CoreService } from './services/core/core.service';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { AuthInterceptor } from './interceptor/app.interceptor';

const _components = [
  AppComponent,
];

const _modules = [
  BrowserModule,
  AppRoutingModule,
  NgxSpinnerModule,
];

const _services = [
  CoreService,
  AbmntStaticService,
  // interceptor provider
  provideHttpClient(withInterceptorsFromDi()),
  {
    provide: HTTP_INTERCEPTORS,
    useClass: AuthInterceptor,
    multi: true
  }
];

@NgModule({
  declarations: _components,
  imports: _modules,
  providers: _services,
  bootstrap: [AppComponent]
})
export class AppModule {}
