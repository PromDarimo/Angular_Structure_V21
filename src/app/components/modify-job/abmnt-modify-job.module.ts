import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbmntModifyJobComponent } from './abmnt-modify-job.component';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { AbmntSharedPipeModule } from '../../pipe/share-pipe.module';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AbmntSharedDirectiveModule } from '../../directives/shared-directive';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTimepickerModule } from '@angular/material/timepicker';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

const _modules = [
  CommonModule,
  MatButtonModule,
  MatDialogModule,
  MatSelectModule,
  MatFormFieldModule,
  MatInputModule,
  FormsModule,
  AbmntSharedPipeModule,
  MatIconModule,
  ReactiveFormsModule,
  AbmntSharedDirectiveModule,
  MatTooltipModule,
  MatTimepickerModule,
  MatSlideToggleModule
];

@NgModule({
  declarations: [AbmntModifyJobComponent],
  imports: _modules,
  exports: [AbmntModifyJobComponent]
})
export class AbmntModifyJobModule {}
