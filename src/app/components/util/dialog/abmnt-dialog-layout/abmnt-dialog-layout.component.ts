import { AnimationEvent } from '@angular/animations';
import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, inject, Input, OnChanges, SimpleChanges, ViewChild } from '@angular/core';
import { isEmpty } from 'lodash-es';
import { HIDE, shortScaleAnimation, SHOW } from '../../../../common/animation';
import { nvl } from '../../../../common/helper';
import { ALERT_ERROR_SVG, ALERT_SUCCESS_SVG, ALERT_WARNING_SVG, CLOSE_SVG, COPY_ALT_SVG } from '../../../../common/svg';
import { EMPTY_STRING } from '../../../../models/main';
import { IDialogBoxInfo } from '../../overlay/abmnt-overlay';
import { AbmntOverlayRef } from '../../overlay/abmnt-overlay-ref';

@Component({
  selector: 'abmnt-dialog-layout',
  standalone: false,
  templateUrl: './abmnt-dialog-layout.component.html',
  styleUrl: './abmnt-dialog-layout.component.scss',
  animations: [shortScaleAnimation]
})
export class AbmntDialogLayoutComponent implements OnChanges, AfterViewInit {
  @ViewChild('body') body!: ElementRef;

  @Input() dialogData!: IDialogBoxInfo;
  @Input() isClose!: boolean;
  @Input() emitData!: any;

  animationState = HIDE;
  lgHeight = 80;
  isLg!: boolean;
  copyTooltip = 'Copy message';
  copyIcon = COPY_ALT_SVG;
  closeIcon = CLOSE_SVG;

  get icon(): string {
    switch (this.dialogData.type) {
      case 'WARNING':
        case 'INFO':
        case 'ENABLE':
        case 'DISABLE':
        return ALERT_WARNING_SVG;
        // return ALERT_INFO_SVG;
      case 'SUCCESS':
        return ALERT_SUCCESS_SVG;
      case 'ERROR':
        return ALERT_ERROR_SVG;
      default:
        return CLOSE_SVG;
    }
  }

  get clsName(): string {
    switch (this.dialogData.type) {
      case 'WARNING':
          case 'INFO':
          case 'ENABLE':
          case 'DISABLE':
        return 'abmnt__alert_warning';
        // return 'abmnt__alert_info';
      case 'SUCCESS':
        return 'abmnt__alert_success';
      case 'ERROR':
        return 'abmnt__alert_error';
      default:
        return 'abmnt__alert_error';
    }
  }

  get isCopy(): boolean {
    return !isEmpty(this.dialogData?.content);
  }

  get content(): string {
    return nvl(this.dialogData?.content, EMPTY_STRING);
  }
  
  private readonly _overlayRef = inject(AbmntOverlayRef);
  private readonly _cdr = inject(ChangeDetectorRef);
  
  ngOnChanges(changes: SimpleChanges): void {
    if((changes['isClose'] && this.isClose)) {
      this._close();
    }
  }

  ngAfterViewInit(): void {
    this.animationState = SHOW;

    if (!this.dialogData?.isRef && isEmpty(this.dialogData?.content)) {
      setTimeout(() => this.animationState = HIDE, 5000);
    }

    this._cdr.detectChanges();
  }

  updateTooltip() {
    this.copyTooltip = 'Copied';
    setTimeout(() => this.copyTooltip = 'Copy message', 2000);
  }

  onAnimationEnd(event: AnimationEvent) {
    if ((event.fromState === SHOW && event.toState === HIDE)) {
      this._closeOverlay();
    } 
  }

  close() {
    this.animationState = 'hide';
  }

  private _closeOverlay() {
    if (isEmpty(this.emitData)) {
      this._overlayRef.close();
    } else {
      this._overlayRef.close(this.emitData);
    }
  }

  private _close() {
    this.animationState = HIDE;
  }
}
