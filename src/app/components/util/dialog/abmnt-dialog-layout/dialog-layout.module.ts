import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbmntDialogLayoutComponent } from './abmnt-dialog-layout.component';
import { AbmntSharedPipeModule } from '../../../../pipe/share-pipe.module';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ReactiveFormsModule } from '@angular/forms';
import { AbmntDialogBoxService } from '../../../../service/dialog-box.service';
import { AbmntOverlayService } from '../../overlay/abmnt-overlay.service';
import { ClipboardModule } from '@angular/cdk/clipboard';
import { MatButton } from '@angular/material/button';

const _modules = [
  CommonModule,
  MatTooltipModule,
  ReactiveFormsModule,
  AbmntSharedPipeModule,
  MatTooltipModule,
  ClipboardModule,
  MatButton
];

const _services = [
  AbmntDialogBoxService,
  AbmntOverlayService
];

@NgModule({
  declarations: [AbmntDialogLayoutComponent],
  imports: _modules,
  exports: [AbmntDialogLayoutComponent],
  providers: _services
})
export class DialogLayoutModule {}
