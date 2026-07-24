import { AfterViewInit, ChangeDetectorRef, Component, computed, inject } from '@angular/core';
import { HIDE, shortScaleAnimation, SHOW } from '../../common/animation';
import { ALERT_WARNING_SVG, CLOSE_SVG } from '../../common/svg';
import { AbmntOverlayRef } from '../util/overlay/abmnt-overlay-ref';
import { OVERLAY_DATA } from '../util/overlay/abmnt-overlay.token';

@Component({
  selector: 'abmnt-update-job',
  standalone: false,
  templateUrl: './abmnt-update-job.component.html',
  styleUrls: ['../util/dialog/abmnt-dialog-layout/abmnt-dialog-layout.component.scss'],
  animations: [shortScaleAnimation]
})
export class AbmntUpdateJobComponent implements AfterViewInit {
  isClose!: boolean;
  icon = ALERT_WARNING_SVG;
  closeIcon = CLOSE_SVG;
  animationState = HIDE;

  dialogData = computed(() => this.data.data);

  data = inject(OVERLAY_DATA);
  private readonly _cdr = inject(ChangeDetectorRef);
  private readonly _overlayRef = inject(AbmntOverlayRef);

  ngAfterViewInit(): void {
    this.animationState = SHOW;
    this._cdr.detectChanges();
  }

  onUpdateJobOrServer(): void {
    this._closeOverlay();
  }

  close(): void {
    this.animationState = HIDE;
  }

  onAnimationEnd(event: { fromState: string; toState: string }): void {
    if (event.fromState === SHOW && event.toState === HIDE) {
      this._closeOverlay();
    }
  }

  private _closeOverlay(): void {
    this._overlayRef.close(true);
  }
}
