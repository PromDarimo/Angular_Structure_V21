import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { AbmntAddJobComponent } from './abmnt-add-job.component';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTimepickerModule } from '@angular/material/timepicker';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AbmntSharedDirectiveModule } from '../../directives/shared-directive';
import { AbmntSharedPipeModule } from '../../pipe/share-pipe.module';
import { AbmntEndpointFieldComponent } from './endpoint-field/endpoint-field.component';

const _components = [
  AbmntAddJobComponent,
  AbmntEndpointFieldComponent
];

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
  declarations: _components,
  imports: _modules,
  exports: [AbmntAddJobComponent]
})
export class AbmntAddJobModule {}