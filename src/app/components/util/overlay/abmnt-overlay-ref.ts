import { OverlayRef } from '@angular/cdk/overlay';
import { Subject, Observable } from 'rxjs';
import { IAbmntOverlayConfig } from './abmnt-overlay';

export class AbmntOverlayRef {
  componentInstance: any;

  private readonly _beforeClose = new Subject<void>();
  private readonly _afterClosed = new Subject<void>();

  private readonly _exitAnimationDuration;
  private readonly _disableClose;

  constructor(private readonly _overlayRef: OverlayRef) {
    const { exitAnimationDuration, disableClose } = _overlayRef.getConfig() as IAbmntOverlayConfig;

    this._exitAnimationDuration = exitAnimationDuration;
    this._disableClose = disableClose;

    if (!this._disableClose) {
      this._subscribeBackdropClick();
    }
  }

  close(result?: any): void {
    this._setResultBeforeClose(result);

    if (this._exitAnimationDuration === 0) {
      this._closeOverlay(result);
    } else {
      setTimeout(() => this._closeOverlay(result), this._exitAnimationDuration);
    }
  }

  afterClosed(): Observable<void> {
    return this._afterClosed.asObservable();
  }

  beforeClose(): Observable<void> {
    return this._beforeClose.asObservable();
  }

  backdropClick(): Observable<MouseEvent> {
    return this._overlayRef.backdropClick();
  }

  private _closeOverlay(value: any) {
    this._overlayRef.dispose();
    this._setResultAfterClosed(value);
  }

  private _setResultBeforeClose(value: any) {
    this._beforeClose.next(value);
    this._beforeClose.complete();
  }

  private _setResultAfterClosed(value: any) {
    this._afterClosed.next(value);
    this._afterClosed.complete();
  }

  private _subscribeBackdropClick() {
    const _backdropClicked$ = this._overlayRef.backdropClick()
      .subscribe(() => {
        this.close();
        _backdropClicked$.unsubscribe();
      });
  }
}
