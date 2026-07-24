import { AnimationEvent } from '@angular/animations';
import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Inject, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { isEmpty, toNumber } from 'lodash-es';
import { filter } from 'rxjs';
import { HIDE, shortScaleAnimation, SHOW } from '../../common/animation';
import { customSecurityValidator } from '../../common/helper';
import { CLOSE_SVG } from '../../common/svg';
import { EMPTY_STRING, MONITORING_SWITCH_SITE } from '../../models/main';
import { AbmntDialogBoxService } from '../../service/dialog-box.service';
import { AbmntMonitoringService } from '../../service/monitoring.service';
import { AbmntOverlayRef } from '../util/overlay/abmnt-overlay-ref';
import { OVERLAY_DATA } from '../util/overlay/abmnt-overlay.token';

@Component({
  selector: 'abmnt-add-server',
  standalone: false,
  templateUrl: './abmnt-add-server.component.html',
  styleUrl: './abmnt-add-server.component.scss',
  animations: [shortScaleAnimation]
})
export class AbmntAddServerComponent implements AfterViewInit {
  @ViewChild('serverInput', { static: false }) serverInput!: ElementRef;

  formGroup!: FormGroup;
  animationState = HIDE;
  icon = CLOSE_SVG;

  get serverName() {
    return this.formGroup?.get('serverName');
  }

  get serverIp() {
    return this.formGroup?.get('serverIp');
  }

  get serverPort() {
    return this.formGroup?.get('serverPort');
  }

  constructor(
    @Inject(OVERLAY_DATA) public data: any,
    private readonly _overlayRef: AbmntOverlayRef,
    private readonly _monitoringService: AbmntMonitoringService,
    private readonly _cdr: ChangeDetectorRef,
    private readonly _dialogBoxService: AbmntDialogBoxService
  ) {
    this._initFormGroup();
  }

  ngAfterViewInit() {
    setTimeout(() => this.animationState = SHOW);
    const _inputServer = this.serverInput.nativeElement;
    _inputServer.focus();
    this._cdr.detectChanges();
  }

  submit() {
    const { serverName, serverIp, serverPort } = this.formGroup.value;
    const _payload = {
      servername: serverName,
      host: serverIp,
      port: toNumber(serverPort)
    }

    let _obs$ = this._monitoringService.addLinuxServer(_payload);
    (this.data === MONITORING_SWITCH_SITE.REST_API) && (_obs$ = this._monitoringService.addRestApiServer(_payload));
    const _sub$ = _obs$
      .pipe(filter((res) => !isEmpty(res)))
      .subscribe((res: any) => {
        this._dialogBoxService.openDialogBox('Success', res?.data, 'SUCCESS');
        this.close();
        setTimeout(() => _sub$.unsubscribe());
      });
  }

  close() {
    this.animationState = HIDE;
  }

  onAnimationEnd(event: AnimationEvent) {
    (event.fromState === SHOW && event.toState === HIDE) && this._closeOverlay();
  }

  private _closeOverlay() {
    this._overlayRef.close();
  }

  private _initFormGroup() {
    const _forms = {
      serverName: new FormControl(EMPTY_STRING, [Validators.required, customSecurityValidator()]),
      serverIp: new FormControl(EMPTY_STRING, [Validators.required, customSecurityValidator()]),
      serverPort: new FormControl(EMPTY_STRING, [Validators.required, customSecurityValidator()])
    };

    this.formGroup = new FormGroup(_forms);
  }
}
