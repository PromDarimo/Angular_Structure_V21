import { Injectable, NgZone } from '@angular/core';
import { DIALOG_BOX_TYPE, IAbmntOverlayConfig, IDialogBoxInfo } from '../components/util/overlay/abmnt-overlay';
import { AbmntOverlayService } from '../components/util/overlay/abmnt-overlay.service';
import { AbmntAlertDialogComponent } from '../components/util/dialog/abmnt-alert-dialog/abmnt-alert-dialog.component';
import { AbmntConfirmDialogComponent } from '../components/util/dialog/abmnt-confirm-dialog/abmnt-confirm-dialog.component';

const DEFAULT_INFO: IDialogBoxInfo = {
  title: 'Confirmation',
  content: 'Are you sure?',
  type: 'WARNING',
  dismissTextButton: 'No',
  acceptTextButton: 'Yes'
};

@Injectable()
export class AbmntDialogBoxService {
  constructor(
    private readonly _zone: NgZone,
    private readonly _overlayService: AbmntOverlayService
  ) {}

  openDialogBox(
    title: string,
    content: string,
    type: DIALOG_BOX_TYPE,
    allowRenderHTML = false
  ) {
    let overlayRef = null;
    const _config = {
      title,
      content,
      type,
      allowRenderHTML
    };
    this._zone.run(() => overlayRef = this._openDialog(AbmntAlertDialogComponent, _config));
    return overlayRef;
  }

  openConfirmDialog(data: IDialogBoxInfo = DEFAULT_INFO) {
    return this._zone.run(() =>
      this._openDialog(AbmntConfirmDialogComponent, { ...data, isConfirmDialog: true }));
  }

  private _openDialog(component: any, data: IDialogBoxInfo) {
    return this._overlayService.open(component, this._getOverlayConfig(data));
  }

  private _getOverlayConfig(data: IDialogBoxInfo): IAbmntOverlayConfig {
    return {
      data,
      disableClose: true,
      backdropClass: 'cdk-overlay-dark-backdrop'
    };
  }
}
