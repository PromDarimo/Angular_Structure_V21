import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guard/auth.guard';
import { EMPTY_STRING } from './models/main';
import { HomePageComponent } from './components/home-page/homepage.component';
import { LoggedGuard } from './guard/logged.guard';

export const routes: Routes = [
  // {
  //   path: EMPTY_STRING,
  //   component: AbmntMonitoringBodyComponent,
  //   canActivate: [AuthGuard]
  // }
  {
    path: EMPTY_STRING,
    component: HomePageComponent,
    // canActivate: [LoggedGuard]
  },
  {
    path: 'homepage',
    component: HomePageComponent,
    // canActivate: [AuthGuard]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
