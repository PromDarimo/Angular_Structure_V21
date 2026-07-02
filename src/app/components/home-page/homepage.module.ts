
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { AbmntStaticService } from '../../services/static.service';
import { HomePageComponent } from './homepage.component';
import { CoreService } from '../../services/core/core.service';

const _modules = [
  CommonModule,
];

const _services = [
  CoreService,
  AbmntStaticService,
  provideHttpClient(withInterceptorsFromDi())
];

// const authInterceptorProviders = [
//   {
//     provide: HTTP_INTERCEPTORS,
//     useClass: AuthInterceptor,
//     multi: true
//   }
// ];

@NgModule({
  declarations: [HomePageComponent],
  imports: _modules,
  exports: [HomePageComponent],
  providers: [
    ..._services,
    // ...authInterceptorProviders
  ]
})
export class HomePageModule {}
