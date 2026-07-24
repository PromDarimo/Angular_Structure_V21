import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbmntAlertDialogComponent } from './abmnt-alert-dialog.component';
import { AbmntSharedPipeModule } from '../../../../pipe/share-pipe.module';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ClipboardModule } from '@angular/cdk/clipboard';
import { DialogLayoutModule } from '../abmnt-dialog-layout/dialog-layout.module';
import { AbmntDialogBoxService } from '../../../../service/dialog-box.service';
import { AbmntOverlayService } from '../../overlay/abmnt-overlay.service';
import { AbmntMonitoringHeaderModule } from '../../../monitoring-header/abmnt-monitoring-header.module';

const _modules = [
  CommonModule,
  AbmntSharedPipeModule,
  MatTooltipModule,
  MatButtonModule,
  ClipboardModule,
  DialogLayoutModule,
  AbmntMonitoringHeaderModule
];

const _services = [
  AbmntDialogBoxService,
  AbmntOverlayService
];

@NgModule({
  declarations: [AbmntAlertDialogComponent],
  imports: _modules,
  exports: [AbmntAlertDialogComponent],
  providers: _services
})
export class AlertDialogModule {}
