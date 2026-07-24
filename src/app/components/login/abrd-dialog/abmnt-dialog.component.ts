import { DialogModule } from '@angular/cdk/dialog';
import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { CommonModule } from '@angular/common';
import { Component, Inject, Optional } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatStepperModule } from '@angular/material/stepper';
import { first, size, toString } from 'lodash-es';
import { CLOSE_SVG } from '../../../common/svg';
import { IAbmntLoginSubDialogContent } from '../../../models/main';
import { AbmntSharedPipeModule } from '../../../pipe/share-pipe.module';


@Component({
  selector: 'abmnt-abmnt-dialog',
  standalone: true,
  templateUrl: './abmnt-dialog.component.html',
  styleUrl: './abmnt-dialog.component.scss',
  imports: [
    CommonModule,
    MatStepperModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule,
    AbmntSharedPipeModule,
    MatIconModule,
    DialogModule
  ],
  providers: [
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: {
        displayDefaultIndicatorType: false
      }
    }
  ]
})
export class AbmntDialogComponent {
  // Icons
  closeIcon = CLOSE_SVG;

  get isStepper(): boolean {
    return size(this.data.content) > 1;
  }

  get description(): string {
    const { desc } = first(this.data.content) as IAbmntLoginSubDialogContent;

    return desc;
  }

  constructor(@Optional() @Inject(MAT_DIALOG_DATA) public data: any) {}

  getStepLabel(i: number) {
    return toString(i);
  }
}
