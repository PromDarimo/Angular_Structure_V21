import { AnimationEvent } from '@angular/animations';
import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Inject, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { isEmpty, join, map, replace, toLower, toNumber, trim } from 'lodash-es';
import { NgxSpinnerService } from 'ngx-spinner';
import { filter } from 'rxjs/internal/operators/filter';
import { finalize } from 'rxjs/internal/operators/finalize';
import { HIDE, shortScaleAnimation, SHOW } from '../../common/animation';
import { customSecurityValidator, nvl } from '../../common/helper';
import { CLOSE_SVG } from '../../common/svg';
import { EMPTY_STRING, MONITORING_SPINNER, SCHEDULE_TYPE, ZERO_NUMBER } from '../../models/main';
import { AbmntDialogBoxService } from '../../service/dialog-box.service';
import { AbmntMonitoringService } from '../../service/monitoring.service';
import { AbmntOverlayRef } from '../util/overlay/abmnt-overlay-ref';
import { OVERLAY_DATA } from '../util/overlay/abmnt-overlay.token';

const INTERVAL_TYPE = SCHEDULE_TYPE[0].type;
const SPECIFICTIME_TYPE = SCHEDULE_TYPE[1].type;
const TIMERANGE_TYPE = SCHEDULE_TYPE[2].type;
const SPECIFICDAY_TYPE = SCHEDULE_TYPE[3].type;
const LASTDAY_TYPE = SCHEDULE_TYPE[4].type;
const JOBPREFIX = 'job_';

@Component({
  selector: 'abmnt-add-job',
  standalone: false,
  templateUrl: './abmnt-add-job.component.html',
  styleUrl: './abmnt-add-job.component.scss',
  animations: [ shortScaleAnimation ]
})
export class AbmntAddJobComponent implements AfterViewInit {
  @ViewChild('inputProject', { static: false }) inputProject!: ElementRef;
  @ViewChild('bodyRef') bodyRef!: ElementRef;

  formGroup!: FormGroup;
  animationState = HIDE;
  icon = CLOSE_SVG;

  private readonly _isAddJob!: boolean;

  get jobNameCtrl() {
    return this.formGroup?.get('jobName'); // slug
  }

  get projectNameCtrl() {
    return this.formGroup?.get('projectName');
  }

  get descriptionCtrl() {
    return this.formGroup?.get('description');
  }

  get endpoints() {
    return this.formGroup?.get('endpoints') as FormArray; // list of endpoint
  }

  constructor(
    @Inject(OVERLAY_DATA) public requestNode: any,
    private readonly _overlayRef: AbmntOverlayRef,
    private readonly _cdr: ChangeDetectorRef,
    private readonly _spinnerService: NgxSpinnerService,
    private readonly _monitoringService: AbmntMonitoringService,
    private readonly _dialogBoxService: AbmntDialogBoxService,
    private readonly _fb: FormBuilder
  ) {
    this._initFormGroup();
    this.onAddEndpoint();
  }

  ngAfterViewInit() {
    setTimeout(() => this.animationState = SHOW);
    const _inputPro = this.inputProject?.nativeElement;
    _inputPro?.focus();
    this._cdr.detectChanges();
  }

  submit() {
    this._onCreateNewJob();
  }

  close() {
    this.animationState = HIDE;
  }

  onAnimationEnd(event: AnimationEvent) {
    (event.fromState === SHOW && event.toState === HIDE) && this._closeOverlay();
  }

  onAddEndpoint() {
    const _forms = {
      endpoint: new FormControl(EMPTY_STRING, [Validators.required, customSecurityValidator()]),
      intervalType: new FormControl(EMPTY_STRING, [Validators.required]),
      securityType: new FormControl(EMPTY_STRING, [Validators.required]),
      optionType: new FormControl(EMPTY_STRING, [Validators.required]),
      scheduleType: new FormControl(EMPTY_STRING, [Validators.required]),
      interval: new FormControl(EMPTY_STRING, [Validators.required, customSecurityValidator()]),
      maxResponse: new FormControl(EMPTY_STRING, [Validators.required]),
      shellScript: new FormControl(EMPTY_STRING, [customSecurityValidator()]),
      url: new FormControl(EMPTY_STRING, [Validators.required, customSecurityValidator()]),
      code: new FormControl(EMPTY_STRING, [Validators.required, customSecurityValidator()]),
      logDir: new FormControl(EMPTY_STRING, [customSecurityValidator()]),
      backDate: new FormControl(EMPTY_STRING, [Validators.required, customSecurityValidator()]),
      isRunning: new FormControl(false),
      intervalCheck: new FormControl(true),
      days: new FormControl(EMPTY_STRING),
      times: new FormControl(EMPTY_STRING),
      fromTime: new FormControl(EMPTY_STRING),
      toTime: new FormControl(EMPTY_STRING)
    };

    const _newEndpoint = this._fb.group(_forms);
    this.endpoints.push(_newEndpoint);
    setTimeout(() => (this.bodyRef.nativeElement.scrollTop = this.bodyRef.nativeElement.scrollHeight), 100);
  }

  onRemoveEndpoint(index: number) {
    this.endpoints.removeAt(index);
  }

  private _closeOverlay() {
    this._overlayRef.close(this._isAddJob);
  }

  private _onCreateNewJob() {
    if (this.formGroup.invalid) {
      this._getValidate();
      return;
    }

    this._spinnerService.show(MONITORING_SPINNER);
    const _payload = this._getPayload();
    const _sub$ = this._monitoringService.addLinuxJob(this.requestNode, _payload)
      .pipe(
        filter((res) => !isEmpty(res)),
        finalize(() => this._spinnerService.hide(MONITORING_SPINNER))
      )
      .subscribe((res: any) => {
        const _resMessage = nvl(res?.data?.Message, EMPTY_STRING);
        this._dialogBoxService.openDialogBox('Success', _resMessage, 'WARNING');
        this.close();
        setTimeout(() => _sub$.unsubscribe());
      });
  }

  private _getValidate() {
    const _jobName = this.jobNameCtrl?.invalid ? 'Job Name field is required' : EMPTY_STRING;
    const _projectName = this.projectNameCtrl?.invalid ? 'Project Name field is required' : EMPTY_STRING;
    const _endpoint = this.endpoints?.invalid ? 'Endpoints field(s) is required' : EMPTY_STRING;
    this._dialogBoxService.openDialogBox('Warning', `${ _jobName }<br>${ _projectName }<br> ${ _endpoint }`, 'WARNING', true);
  }

  private _getPayload() {
    const { jobName, projectName, description, endpoints } = this.formGroup.value;
    const _mergeJobName = join([JOBPREFIX, jobName], '');
    const _jobName = toLower(trim(_mergeJobName));
    const _projectName = toLower(trim(projectName));
    const _description = toLower(trim(description));
    const _endpoints = this._getEndPoints(endpoints);

    return {
      slug: _jobName,
      job_name: _projectName,
      description: _description,
      endpoints : _endpoints
    };
  }

  private _getEndPoints(endpoints: Array<any>) {
    return map(endpoints, (end) => {
      const {
        code,
        backDate,
        days,
        endpoint,
        fromTime,
        toTime,
        interval,
        securityType,
        intervalType,
        logDir,
        maxResponse,
        optionType,
        scheduleType,
        shellScript,
        times,
        url,
        intervalCheck,
        isRunning
      } = end;

      const _isHasInterval = scheduleType.type === INTERVAL_TYPE || scheduleType.type === TIMERANGE_TYPE; // return true => when scheduleType has interval input
      const _isIntervalType = scheduleType.type === INTERVAL_TYPE; // return true => when user select scheduleType interval
      const _isSpecificTime = scheduleType.type === SPECIFICTIME_TYPE; // return true => when user select scheduleType specific time
      const _isLastDay = scheduleType.type === LASTDAY_TYPE; // return true => when user select scheduleType last day
      const _isTimeRange = scheduleType.type === TIMERANGE_TYPE; // return true => when user select scheduleType time range
      const _isSpaceDay = scheduleType.type === SPECIFICDAY_TYPE; // return true => when user select scheduleType specific day

      const _checkTime = _isSpecificTime || _isLastDay || _isSpaceDay;  // return true => when scheduleType has Schedule Time selection

      const _times = _checkTime ? map(times, (time: any) => time.code) : null; // return null => when scheduleType no time selection
      const _fromTime = replace(nvl(fromTime?.code, EMPTY_STRING), ':00', EMPTY_STRING);
      const _toTime = replace(nvl(toTime?.code, EMPTY_STRING), ':00', EMPTY_STRING);
      const _mergeTime = _isTimeRange ? [`${ _fromTime }..${ _toTime }`] : []; // return [] => when scheduleType no time selection
      const _day = _isIntervalType ? ['*'] : map(days, (day: any) => day.code); // return [*] => when user select scheduleType interval

      const _schedule = {
        type: scheduleType.type,
        interval: _isHasInterval ? toNumber(interval) : toNumber(ZERO_NUMBER),
        times: _checkTime ? _times : _mergeTime,
        days: !_isLastDay ? _day : ['last_day']
      }

      return {
        code: nvl(code, EMPTY_STRING),
        name: nvl(endpoint, EMPTY_STRING),
        shellscript: nvl(shellScript, EMPTY_STRING),
        url: nvl(url, EMPTY_STRING),
        log_dir: nvl(logDir, EMPTY_STRING),
        type: nvl(intervalType.type, EMPTY_STRING),
        security_type: nvl(securityType.type, EMPTY_STRING),
        optiontype: nvl(optionType.type, EMPTY_STRING),
        interval: _isHasInterval ? toNumber(interval) : toNumber(ZERO_NUMBER),
        max_response: toNumber(maxResponse),
        back_date: toNumber(backDate),
        is_running: !isRunning,
        interval_check: !intervalCheck,
        is_debug: true,
        schedule: _schedule
      }
    });
  }

  private _initFormGroup() {
    let _forms = {};

    _forms = {
      jobName: new FormControl(EMPTY_STRING, [Validators.required, customSecurityValidator()]),
      projectName: new FormControl(EMPTY_STRING, [Validators.required, customSecurityValidator()]),
      description: new FormControl(EMPTY_STRING, [customSecurityValidator()]),
      endpoints: this._fb.array([])
    };

    this.formGroup = this._fb.group(_forms);
  }
}
