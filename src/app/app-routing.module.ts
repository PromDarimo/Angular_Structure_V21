import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guard/auth.guard';
import { EMPTY_STRING } from './models/main';

const routes: Routes = [
  // {
  //   path: EMPTY_STRING,
  //   component: AbmntMonitoringBodyComponent,
  //   canActivate: [AuthGuard]
  // }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
