import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTabsModule } from '@angular/material/tabs';
import { CookieModule, CookieService } from 'ngx-cookie';
import { AbmntSharedPipeModule } from '../../pipe/share-pipe.module';
import { AbmntCookieService } from '../../service/cookie.service';
import { CoreService } from '../../service/core.service';
import { ThemeService } from '../../service/theme.service';
import { AbmntTokenStorageService } from '../../service/token-storage.service';
import { MonitoringFilterModule } from '../monitoring-header/header-filter/monitoring-filter.module';
import { AbmntMonitoringHeaderComponent } from './abmnt-monitoring-header.component';

const _modules = [
  CommonModule,
  AbmntSharedPipeModule,
  MatIconModule,
  MonitoringFilterModule,
  MatButtonModule,
  MatMenuModule,
  MatTabsModule,
  MatSlideToggleModule,
  FormsModule,
  CookieModule.withOptions()
];

const _services = [
  CoreService,
  AbmntCookieService,
  CookieService,
  AbmntTokenStorageService,
  ThemeService
];

@NgModule({
  declarations: [AbmntMonitoringHeaderComponent],
  imports: _modules,
  exports: [AbmntMonitoringHeaderComponent],
  providers: _services
})
export class AbmntMonitoringHeaderModule {}
