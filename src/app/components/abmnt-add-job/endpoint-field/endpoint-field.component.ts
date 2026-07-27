/* eslint-disable @angular-eslint/prefer-inject */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @angular-eslint/component-selector */
import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { shortScaleAnimation } from '../../../common/animation';
import { SECURITY_TYPE } from '../../../models/main';
import { AbmntModifyJob } from '../../../models/modify-job';

@Component({
  selector: 'abmnt-job-endpoint',
  standalone: false,
  templateUrl: './endpoint-field.component.html',
  styleUrl: './endpoint-field.component.scss',
  animations: [ shortScaleAnimation ]
})
export class AbmntEndpointFieldComponent extends AbmntModifyJob{
  @Input() declare formGroups: any;

  securityTypes = SECURITY_TYPE;

  get securityTypesCrel() {
    return this.formGroups?.get('securityType');
  }

  get shellScriptCtrl() {
    return this.formGroups?.get('shellScript');
  }

  get urlCtrl() {
    return this.formGroups?.get('url');
  }

  get codeCtrl() {
    return this.formGroups?.get('code');
  }

  get logDirCtrl() {
    return this.formGroups?.get('logDir');
  }

  get backDateCtrl() {
    return this.formGroups?.get('backDate');
  }

  get isRunningCtrl() {
    return this.formGroups?.get('isRunning');
  }

  get intervalCheckCtrl() {
    return this.formGroups?.get('intervalCheck');
  }

  constructor(cdr: ChangeDetectorRef) {
    super(cdr);
  }
}
