/* eslint-disable no-useless-assignment */
/* eslint-disable no-case-declarations */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @angular-eslint/prefer-inject */
import { AnimationEvent } from '@angular/animations';
import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Inject, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { find as finds, first, includes, isEmpty, last, map, replace, sortBy, toNumber, toUpper, trim } from 'lodash-es';
import { NgxSpinnerService } from 'ngx-spinner';
import { filter, finalize } from 'rxjs';
import { HIDE, shortScaleAnimation, SHOW } from '../../common/animation';
import { customSecurityValidator, nvl, toCamelCaseHash } from '../../common/helper';
import { CLOSE_SVG } from '../../common/svg';
import { COLON_SYMBL, EMPTY_STRING, IAbmntServer, MONITORING_SPINNER, SCHEDULE_DATE_TYPE } from '../../models/main';
import { AbmntModifyJob } from '../../models/modify-job';
import { AbmntDialogBoxService } from '../../service/dialog-box.service';
import { AbmntMonitoringService } from '../../service/monitoring.service';
import { AbmntUpdateJobComponent } from '../update-job/abmnt-update-job.component';
import { AbmntOverlayRef } from '../util/overlay/abmnt-overlay-ref';
import { OVERLAY_DATA } from '../util/overlay/abmnt-overlay.token';

const DOUBLEZERO = ':00';

@Component({
  selector: 'abmnt-modify-job',
  standalone: false,
  templateUrl: './abmnt-modify-job.component.html',
  styleUrl: './abmnt-modify-job.component.scss',
  animations: [ shortScaleAnimation ]
})
export class AbmntModifyJobComponent extends AbmntModifyJob implements AfterViewInit {
  @ViewChild('inputProject', { static: false }) inputProject!: ElementRef;
  @ViewChild('inputNote', { static: false }) inputNote!: ElementRef;

  icon = CLOSE_SVG;
  selectedServer!: IAbmntServer;
  serverFilterList!: Array<IAbmntServer>;
  intervalType!: string;
  isHasPreModifyJob!: boolean;
  title!: string;

  private _isUpdated!: boolean;
  private readonly _defaultTime = '00:00';
  private readonly _selectedTab!: string;

  get newServerNameCtrl() {
    return this.formGroups?.get('newServerName');
  }

  get newIpCtrl() {
    return this.formGroups?.get('newIp');
  }

  get newPortCtrl() {
    return this.formGroups?.get('newPort');
  }

  get hiddenNoteCtrl() {
    return this.formGroups?.get('hiddenNote');
  }

  get isActionHidden() {
    return this.data?.isActionHidden;
  }

  get isActionUnhidden() {
    return this.data?.isActionUnhidden;
  }

  get isHasNote() {
    return this.isActionHidden || this.isActionUnhidden;
  }

  constructor(
    @Inject(OVERLAY_DATA) public data: any,
    cdr: ChangeDetectorRef,
    private readonly _overlayRef: AbmntOverlayRef,
    private readonly _monitoringService: AbmntMonitoringService,
    private readonly _spinnerService: NgxSpinnerService,
    private readonly _dialogBoxService: AbmntDialogBoxService
  ) {
    super(cdr);
    this._initFormGroup();
    const _requestHost = first(data) as any;
    this._selectedTab = _requestHost?.selectedTab;
  }

  ngAfterViewInit() {
    setTimeout(() => this.animationState = SHOW);
    if (!this.data?.isModifyJob) {
      this.serverFilterList = this.data;
      this.onSelectServer(first(this.serverFilterList));
    } else {
      this.isHasNote ? this._hiddenJobAction() : this._modifyJobAction();
    }

    this._cdr.detectChanges();
  }

  submit() {
    this._spinnerService.show(MONITORING_SPINNER);
    this.data?.isModifyJob ? this._modifyJob() : this._modifyServer();
  }

  close() {
    this.animationState = HIDE;
  }

  onAnimationEnd(event: AnimationEvent) {
    (event.fromState === SHOW && event.toState === HIDE) && this._closeOverlay();
  }

  onSelectServer(selectedServer: any) {
    this.selectedServer = nvl(selectedServer?.value, selectedServer);
    this._getHostServer();
  }

  onDeleteServer() {
    const { serverName } = this.selectedServer;
    const _data = {
      data: this.selectedServer,
      title: 'Confirmation',
      content: `Are you sure you want to delete <b>${serverName}</b>?`,
      allowRenderHTML: true,
      isDeleteServer: true
    };

    const _ref = this._monitoringService.openActionComponent(AbmntUpdateJobComponent, _data);
    const _sub$ = _ref.afterClosed()
      .subscribe(() => {
        this.close();
        setTimeout(() => _sub$.unsubscribe());
      });
  }

  private _modifyJobAction() {
    const _inputPro = this.inputProject?.nativeElement;
    _inputPro?.focus();
  }

  private _hiddenJobAction() {
    if (this.isActionHidden) {
      this.title = 'Hidden';
      this.disableControls();
      this.updateControlValidation(this.hiddenNoteCtrl, [Validators.required, customSecurityValidator()], false);
      this._cdr.detectChanges();
      const _inputNote = this.inputNote?.nativeElement;
      _inputNote?.focus();
    }

    if (this.isActionUnhidden) {
      this.title = 'Unhidden';
      this.disableControls();
      this.updateControlValidation(this.hiddenNoteCtrl, [], false);
      this.hiddenNoteCtrl?.disable();
      this._cdr.detectChanges();
    }
  }

  private _closeOverlay() {
    this._overlayRef.close(this._isUpdated);
  }

  private _modifyJob() {
    const { projectSlug, code, logFolder, url } = this.data;
    const { endpoint, interval, maxResponse, hiddenNote, intervalType, optionType, scheduleType, fromTime, toTime } = this.formGroups.getRawValue();
    const _interval = !this.schedule.isSpecificDay && !this.schedule.isSpecificTime && !this.schedule.isLastDay ? interval : null;
    const _isHasTime = !this.schedule.isInterval && !this.schedule.isTimeRange && this.isEnableSchedule; // if has time selection
    const _days = !this.schedule.isLastDay ? map(this.daysCtrl?.value, (day: any) => day.code) : ['last_day'];
    const _times = (_isHasTime && !isEmpty(this.timesCtrl?.value)) ? map(this.timesCtrl?.value, (time: any) => time.code) : [];
    const _fromTime = replace(nvl(fromTime?.code, EMPTY_STRING), `${ DOUBLEZERO }`, EMPTY_STRING); // time rang format [07..11:30] or [07:30..11]
    const _toTime = replace(nvl(toTime?.code, EMPTY_STRING), `${ DOUBLEZERO }`, EMPTY_STRING); // time rang format [07..11:30] or [07:30..11]
    const _mergeTime = [`${ _fromTime }..${ _toTime }`]; // from time to time
    const _hiddenParams = this.isActionHidden ? this._getHiddenParams(hiddenNote) : this._getHiddenParams(EMPTY_STRING); // if action hidden job return params, else return {}

    const _payload = {
      ..._hiddenParams, // add more params for hidden job
      code: nvl(code, logFolder),
      interval: Number(_interval),
      intervalType: intervalType?.type, // interval type: o, s,
      optiontype: optionType?.type, // optionType type: s, c, w
      type: scheduleType?.type, // schedule type: SCHEDULE_TYPES
      projectSlug,
      name: endpoint,
      maxResponse: nvl(toNumber(maxResponse), 0),
      days: _days, // MON, TUE or 1, 2, 4
      times: this.schedule.isTimeRange ? _mergeTime : _times // 13..15 : ['10:00', '13:00']
    };

    const _sub$ = this._monitoringService.updateLinuxJobStatus(url, _payload)
      .pipe(
        filter((res) => !isEmpty(res)),
        finalize(() => this._spinnerService.hide(MONITORING_SPINNER))
      )
      .subscribe((res: any) => {
        this._isUpdated = true;
        const _content = nvl(res?.data?.Message, 'Job has been Updated');
        !isEmpty(res) && this._dialogBoxService.openDialogBox('Success', _content, 'SUCCESS');
        this.close();
        setTimeout(() => _sub$.unsubscribe());
      });
  }

  private _getHiddenParams(hiddenNote: string) {
    const _value = nvl(hiddenNote, EMPTY_STRING);
    const note = trim(_value);
    return { note: note, hidden: this.isActionHidden };
  }

  private _modifyServer() {
    // const { newServerName, newIp, newPort } = this.formGroups.value;
    // const _payload = {
    //   serverName: this.selectedServer?.serverName,
    //   newServerName,
    //   host: newIp,
    //   port: toNumber(newPort)
    // };

    // let _obs$ = this._monitoringService.updateLinuxServer(_payload);
    // (this._selectedTab === MONITORING_SWITCH_SITE.REST_API) && (_obs$ = this._monitoringService.updateRestApiServer(_payload));
    // const _sub$ = _obs$
    //   .pipe(
    //     filter((res) => !isEmpty(res)),
    //     finalize(() => this._spinnerService.hide(MONITORING_SPINNER))
    //   )
    //   .subscribe((res: any) => {
    //     !isEmpty(res) && this._dialogBoxService.openDialogBox('Success', `Server has been updated`, 'SUCCESS');
    //     this.close();
    //     setTimeout(() => _sub$.unsubscribe());
    //   });
  }

  private _getHostServer() {
    // let _obs$ = this._monitoringService.getLinuxHostServer(this.selectedServer);
    // (this._selectedTab === MONITORING_SWITCH_SITE.REST_API) && (_obs$ = this._monitoringService.getRestApiHostServer(this.selectedServer));
    // const _sub$ = _obs$
    //   .pipe(filter((res) => !isEmpty(res)))
    //   .subscribe((res: any) => {
    //     const _host: IAbmntServer = first(res);
    //     this.formGroups.patchValue({
    //       port: nvl(_host?.port, EMPTY_STRING),
    //       ip: nvl(_host?.host, EMPTY_STRING)
    //     });

    //     setTimeout(() => _sub$.unsubscribe());
    //   })
  }

  private _initFormGroup() {
    let _forms = {};
    if (this.data.isModifyJob) {
      const { name, note, maxResponse, schedule } = this.data;
      const { days, times, type, interval } = toCamelCaseHash(schedule);
      const _selectedIntervalType = finds(this.intervalTypes, ['type', toUpper(this.data?.type)]); // S or O
      const _selectedoptionType = finds(this.optionTypes, ['type', toUpper(this.data?.type)]); // C, W or S
      const _selectedScheduleType = finds(this.scheduleTypes, ['type', 'interval']);
      const _timeRange = this._checkTypeSchedule(type, times); // check type of schedule
      const _fromTime = nvl(this._getDefaultFromTime(_timeRange.fromTime), first(this.fromTimes));
      const _toTime = nvl(this._getDefaultToTime(_timeRange.toTime), first(this.toTimes));
      const _selectedDates = this._getDfaultDate(days);
      const _selectedTimes = !isEmpty(times) ? nvl(this._getDefaultTime(times), [first(this.times)]) : [first(this.times)];
      const _note = nvl(note, EMPTY_STRING);
      !isEmpty(_selectedTimes) && (this.isEnableSchedule = true);
      this.intervalType = type;
      this._preAction();

      _forms = {
        endpoint: new FormControl(name, [Validators.required, customSecurityValidator()]),
        intervalType: new FormControl(_selectedIntervalType, [Validators.required]),
        optionType: new FormControl(_selectedoptionType, []),
        scheduleType: new FormControl(_selectedScheduleType, [Validators.required]),
        interval: new FormControl(interval, [Validators.required, customSecurityValidator()]),
        maxResponse: new FormControl(maxResponse, [Validators.required]),
        days: new FormControl(_selectedDates),
        times: new FormControl(_selectedTimes),
        fromTime: new FormControl(_fromTime),
        toTime: new FormControl(_toTime),
        hiddenNote: new FormControl(_note)
      };
    } else {
      _forms = {
        ip: new FormControl({ value: EMPTY_STRING, disabled: true }),
        port: new FormControl({ value: EMPTY_STRING, disabled: true }),
        newServerName: new FormControl(EMPTY_STRING, [Validators.required, customSecurityValidator()]),
        newIp: new FormControl(EMPTY_STRING, [Validators.required, customSecurityValidator()]),
        newPort: new FormControl(EMPTY_STRING, [Validators.required, customSecurityValidator()])
      };
    }

    this.formGroups = new FormGroup(_forms);
    this.onCheckTypeModifyJob(this.intervalType, this.data.isModifyJob);
  }

  private _preAction() {
  }

  private _mapPreModifyJobRes(response: any) {
    const { name, maxResponse, schedule } = toCamelCaseHash(response);
    const { days, times, type, interval } = toCamelCaseHash(schedule);

    const _selectedIntervalType = finds(this.intervalTypes, ['type', toUpper(response.Type)]); // S or O
    const _selectedoptionType = finds(this.optionTypes, ['type', toUpper(response.Type)]); // C, W or S
    const _selectedScheduleType = finds(this.scheduleTypes, ['type', 'interval']);
    const _timeRange = this._checkTypeSchedule(type, times); // check type of schedule
    const _fromTime = nvl(this._getDefaultFromTime(_timeRange.fromTime), first(this.fromTimes));
    const _toTime = nvl(this._getDefaultToTime(_timeRange.toTime), first(this.toTimes));
    const _selectedDates = this._getDfaultDate(days);
    const _selectedTimes = !isEmpty(times) ? nvl(this._getDefaultTime(times), [first(this.times)]) : [first(this.times)];

    this.endpointCtrl?.setValue(name);
    this.intervalTypeCtrl?.setValue(_selectedIntervalType);
    this.optionTypeCtrl?.setValue(_selectedoptionType);
    this.scheduleTypeCtrl?.setValue(_selectedScheduleType);
    this.intervalCtrl?.setValue(interval);
    this.maxResponseCtrl?.setValue(maxResponse);
    this.daysCtrl?.setValue(_selectedDates);
    this.timesCtrl?.setValue(_selectedTimes);
    this.fromTimeCtrl?.setValue(_fromTime);
    this.toTimeCtrl?.setValue(_toTime);
  }

  private _hasPreModifyJobData(response: any) {
    !isEmpty(response) && (this.isHasPreModifyJob = true);

    return !isEmpty(response);
  }

  private _getDefaultFromTime(fromTime: string) {
    return finds(this.times, ['code', fromTime]);
  }

  private _getDefaultToTime(toTime: string) {
    return finds(this.times, ['code', toTime]);
  }

  private _getDefaultTime(times: any) {
    return map(times, (timeCode: string) => {
      const foundTime = finds(this.times, ['code', timeCode]);
      if (foundTime) {
        return nvl(foundTime, first(this.times));
      }

      return this._setTime(timeCode);
    });
  }

  private _setTime(newTime: string) {
    const newtime = { name: newTime, code: newTime };
    this.times.push(newtime);
    this.times = sortBy(this.times, 'code');
    return newtime;
  }

  private _getDfaultDate(days: string[]) {
    // is schedule type is last specific time
    if (this.schedule.isSpecificTime) {
      return [last(this.days)];
    }
    // dateSource base on this.schedule.isSpecificDay (1,2,3... or MON, TUE)
    const dateSource = this.schedule.isSpecificDay ? this.specificDays : this.days;
    return nvl(map(days, (dayCode: string) => finds(dateSource, ['code', dayCode])), [first(dateSource)]);
  }

  /**
   * To check is schedule type is time range(from time to time)
   * @param type : string
   * @param times : string [fromTime..toTime]
   * @returns object { lastDay, fromTime, toTime }
   */
  private _checkTypeSchedule(type: string, times: any): { fromTime: string, toTime: string } {
    let fromTime = EMPTY_STRING;
    let toTime = EMPTY_STRING;
    switch(type) {
      case SCHEDULE_DATE_TYPE.INTERVAL:
        this.setScheduleType({ isInterval: true });
        this.isAllDay = true;
      break;
      case SCHEDULE_DATE_TYPE.SPECIFIC_TIME:
        this.setScheduleType({ isSpecificTime: true });
      break;
      case SCHEDULE_DATE_TYPE.TIME_RANGE:
        this.setScheduleType({ isTimeRange: true });
        const [startStr, endStr] = times[0].split('..'); // [08..21] -> 08, 21
        fromTime = this._fromTimeToTimeFormat(startStr); // 08 -> 08:00
        toTime = this._fromTimeToTimeFormat(endStr); // 21 -> 21:00
      break;
      case SCHEDULE_DATE_TYPE.SPECIFIC_DAY:
        this.setScheduleType({ isSpecificDay: true });
      break;
      case SCHEDULE_DATE_TYPE.LAST_DAY:
        this.setScheduleType({ isLastDay: true });
      break;
      default:
        this.setScheduleType({ isInterval: true });
      break;
    }

    return { fromTime: nvl(fromTime, this._defaultTime), toTime: nvl(toTime, this._defaultTime) };
  }

  private _fromTimeToTimeFormat(time: string){
    const _fullTimeFormat = `${ nvl(time, '00') }${ DOUBLEZERO }`;
    return includes(time, `${ COLON_SYMBL }`) ? nvl(time, `00:00`) : _fullTimeFormat;
  }
}
