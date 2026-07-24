import { Component, Inject } from '@angular/core';
import { isEmpty, replace } from 'lodash-es';
import { nvl } from '../../../../common/helper';
import { EMPTY_STRING } from '../../../../models/main';
import { IDialogBoxInfo } from '../../overlay/abmnt-overlay';
import { OVERLAY_DATA } from '../../overlay/abmnt-overlay.token';

@Component({
  selector: 'abmnt-alert-dialog',
  standalone: false,
  templateUrl: './abmnt-alert-dialog.component.html',
  styleUrls: ['../abmnt-dialog-layout/abmnt-dialog-layout.component.scss']
})
export class AbmntAlertDialogComponent {
  isClose!: boolean;

  get isCode(): boolean {
    return !isEmpty(this.data?.code);
  }

  get isContent(): boolean {
    return !isEmpty(this.data?.content);
  }

  get content(): string {
    return replace(this.data.content || EMPTY_STRING, /^ERROR:\s*/, EMPTY_STRING);
  }

  get code(): string {
    return nvl(this.data?.code, EMPTY_STRING);
  }

  constructor(@Inject(OVERLAY_DATA) public data: IDialogBoxInfo) {}

  close() {
    this.isClose = true;
  }
}
