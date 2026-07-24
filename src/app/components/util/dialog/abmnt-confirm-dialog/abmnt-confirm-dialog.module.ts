import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbmntConfirmDialogComponent } from './abmnt-confirm-dialog.component';
import { ClipboardModule } from '@angular/cdk/clipboard';
import { AbmntSharedPipeModule } from '../../../../pipe/share-pipe.module';
import { DialogLayoutModule } from '../abmnt-dialog-layout/dialog-layout.module';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';

const _module = [
  CommonModule,
  ClipboardModule,
  AbmntSharedPipeModule,
  DialogLayoutModule,
  MatButtonModule,
  MatTooltipModule
];

@NgModule({
  declarations: [AbmntConfirmDialogComponent],
  imports: _module,
  exports: [AbmntConfirmDialogComponent]
})
export class ConfirmDialogModule {}
