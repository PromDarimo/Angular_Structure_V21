import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { AbmntUpdateJobComponent } from './abmnt-update-job.component';
import { DialogLayoutModule } from '../util/dialog/abmnt-dialog-layout/dialog-layout.module';
import { AbmntSharedPipeModule } from '../../pipe/share-pipe.module';
import { MatTooltip } from '@angular/material/tooltip';

const _modules = [
  CommonModule,
  MatButtonModule,
  MatDialogModule,
  MatFormFieldModule,
  DialogLayoutModule,
  AbmntSharedPipeModule,
  MatTooltip
];

@NgModule({
  declarations: [AbmntUpdateJobComponent],
  imports: _modules,
  exports: [AbmntUpdateJobComponent]
})
export class AbmntUpdateJobModule {}
