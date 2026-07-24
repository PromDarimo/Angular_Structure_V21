import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbmntAddServerComponent } from './abmnt-add-server.component';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AbmntSharedPipeModule } from '../../pipe/share-pipe.module';
import { AbmntSharedDirectiveModule } from '../../directives/shared-directive';
import { MatIconModule } from '@angular/material/icon';

const _modules = [
  CommonModule,
  MatButtonModule,
  MatDialogModule,
  MatSelectModule,
  MatFormFieldModule,
  MatInputModule,
  FormsModule,
  MatIconModule,
  ReactiveFormsModule,
  AbmntSharedDirectiveModule,
  AbmntSharedPipeModule
];

@NgModule({
  declarations: [AbmntAddServerComponent],
  imports: _modules,
  exports: [AbmntAddServerComponent]
})
export class AbmntAddServerModule {}
