import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ERROR_401, ERROR_404, ERROR_500, LOGIN_ROUTE, HOMEPAGE_ROUTE, EMPTY_STRING } from './models/main'

const routes: Routes = [
  {
    path: EMPTY_STRING,
    redirectTo: LOGIN_ROUTE,
    pathMatch: 'full'
  },
  {
    path: LOGIN_ROUTE,
    data: { animation: 'loginPage' },
    loadChildren: () => import('./components/login/abmnt-login.module')
      .then(m => m.AbmntLoginModule)
  },
  {
    path: HOMEPAGE_ROUTE,
    data: { animation: 'monitoring' },
    loadChildren: () => import('./components/monitoring-body/abmnt-monitoring-body.module')
      .then(m => m.AbmntMonitoringBodyModule)
  },
  {
    path: ERROR_401,
    loadChildren: () => import('./components/error-page/abmnt-unauthorized/unauthorized.module')
      .then(m => m.UnauthorizedModule)
  },
  {
    path: ERROR_404,
    loadChildren: () => import('./components/error-page/not-found/abmnt-not-found.module')
      .then(m => m.AbmntNotFoundModule)
  },
  {
    path: ERROR_500,
    loadChildren: () => import('./components/error-page/error-server/error-server.module')
      .then(m => m.AbmntErrorServerModule)
  },
  {
    path: '**',
    redirectTo:`/${ERROR_404}`
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
