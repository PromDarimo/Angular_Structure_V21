import { Component, Inject, NgZone } from '@angular/core';
import { isEmpty } from 'lodash-es';
import { nvl } from '../../../../common/helper';
import { EMPTY_STRING } from '../../../../models/main';
import { CONFIRMATION_ACTION, IDialogBoxInfo } from '../../overlay/abmnt-overlay';
import { OVERLAY_DATA } from '../../overlay/abmnt-overlay.token';

@Component({
  selector: 'abmnt-confirm-dialog',
  standalone: false,
  templateUrl: './abmnt-confirm-dialog.component.html'
})
export class AbmntConfirmDialogComponent {
  emitData: any;
  isClose!: boolean;

  get isCode(): boolean {
    return !isEmpty(this.data.code);
  }

  get code(): string {
    return nvl(this.data.code, EMPTY_STRING);
  }

  constructor(
    @Inject(OVERLAY_DATA) public data: IDialogBoxInfo,
    private readonly _zone: NgZone
  ) {}

  dismiss() {
    this._closeDialog(CONFIRMATION_ACTION.DISMISS);
  }

  accept() {
    this._closeDialog(CONFIRMATION_ACTION.ACCEPT);
  }

  private _closeDialog(action: CONFIRMATION_ACTION) {
    const _data: any = { action, closedAt: new Date() };
    this._zone.run(() => {
      this.isClose = true;
      this.emitData = _data;
    });
  }
}
