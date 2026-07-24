import { ChangeDetectorRef } from '@angular/core';
import { AbstractControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { isEmpty, last, some } from 'lodash-es';
import { HIDE } from '../common/animation';
import { customSecurityValidator } from '../common/helper';
import { TRASH_SVG } from '../common/svg';
import { INTERVAL_TYPE, OPTION_TYPE, SCHEDULE_DATE_TYPE, SCHEDULE_DAYS, SCHEDULE_TIMES, SCHEDULE_TYPE, SPECIFIC_DAY } from './main';

export class AbmntModifyJob {
  formGroups!: FormGroup;
  animationState = HIDE;
  deleteIcon = TRASH_SVG;
  days = SCHEDULE_DAYS;
  times = SCHEDULE_TIMES;
  fromTimes = SCHEDULE_TIMES;
  toTimes = SCHEDULE_TIMES;
  intervalTypes = INTERVAL_TYPE;
  optionTypes = OPTION_TYPE;
  scheduleTypes = SCHEDULE_TYPE;
  specificDays = SPECIFIC_DAY;
  isEnableSchedule!: boolean;
  isAllDay!: boolean;

  schedule = {
    isInterval: false, // interval = do every (interval) as second -> set interval=20, times = [], days=["*"]
    isSpecificTime: false, // specific_times = do at specific time -> set in times = ["10:00", "11:00" ], days=["*"], interval=null, type="o"
    isTimeRange: false, // time_range = from 8 AM-> 15 PM do very 30 second -> set in times = ["8..15"] , interval = 30, days=["*"] , type="o"
    isSpecificDay: false, // specific_day = run 1 day in every month on 4th at 10PM -> set in times = ["22:00"], interval=null, days=["4"] , type ="o"
    isLastDay: false // last_day = last day of every month at 9AM-> set times =["09:00"], interval=null, days=['last_day'], type="o"
  }

  get endpointCtrl() {
    return this.formGroups?.get('endpoint');
  }

  get intervalCtrl() {
    return this.formGroups?.get('interval');
  }

  get intervalTypeCtrl() {
    return this.formGroups?.get('intervalType');
  }

  get optionTypeCtrl() {
    return this.formGroups?.get('optionType');
  }

  get scheduleTypeCtrl() {
    return this.formGroups?.get('scheduleType');
  }

  get maxResponseCtrl() {
    return this.formGroups?.get('maxResponse');
  }

  // only when type is interval and time range
  get isEnableIntervalAmount() {
    return this.schedule.isInterval || this.schedule.isTimeRange;
  }

  get daysCtrl() {
    return this.formGroups?.get('days');
  }

  get timesCtrl() {
    return this.formGroups?.get('times');
  }

  get fromTimeCtrl() {
    return this.formGroups?.get('fromTime');
  }

  get toTimeCtrl() {
    return this.formGroups?.get('toTime');
  }

  get isDisplayTime() {
    return this.schedule.isSpecificDay || this.schedule.isSpecificTime || this.schedule.isLastDay;
  }

  get isSpecificTimeOrLastDay() {
    return this.schedule.isSpecificTime || this.schedule.isLastDay;
  }

  get isInterval() {
    return this.schedule.isInterval;
  }

  constructor(readonly _cdr: ChangeDetectorRef) {}

  onSelectTime({ value }: any) {
    this.timesCtrl?.setValue(value);
  }

  onSelectScheduleType({ value }: any) {
    const _type = value.type;
    this.onCheckTypeModifyJob(_type, false);
  }

  onCheckTypeModifyJob(type: string, isModify: boolean) {
    const _typeHandlers: Record<string, () => void> = {
      [SCHEDULE_DATE_TYPE.INTERVAL]: () => this._handlerIntervalType(),
      [SCHEDULE_DATE_TYPE.SPECIFIC_TIME]: () => this._handlerSpecificTimeType(isModify),
      [SCHEDULE_DATE_TYPE.TIME_RANGE]: () => this._handlerTimeRangeType(isModify),
      [SCHEDULE_DATE_TYPE.SPECIFIC_DAY]: () => this._handlerSpecificDayType(isModify),
      [SCHEDULE_DATE_TYPE.LAST_DAY]: () => this._handlerLastDayType(isModify)
    };

    // each type || default is interval type
    const _handler = _typeHandlers[type] || _typeHandlers[SCHEDULE_DATE_TYPE.INTERVAL];
    _handler();
  }
  
  onSelectDay({ value }: any) {
    const _allDaysOption = last(this.days);
    const _isAllDaysSelected = some(value, (day: any) => day.code === '*');

    if (_isAllDaysSelected) {
      // all day selected *
      this.daysCtrl?.setValue([_allDaysOption]);
      this.isAllDay = true;
    } else {
      // single day
      this.isAllDay = false;
      this.daysCtrl?.setValue(value);
    }
  }

  onToggleChange({ checked }: MatSlideToggleChange) {
    if (checked) {
      this._updateControlValidation(this.timesCtrl, []);
      this.timesCtrl?.disable();
      this.isEnableSchedule = false;
    } else {
      this.timesCtrl?.enable();
      this._updateControlValidation(this.timesCtrl, [Validators.required], true);
      this.isEnableSchedule = true;
    }
    this._cdr.detectChanges();
  }

  setScheduleType({ isInterval, isSpecificTime, isTimeRange, isSpecificDay, isLastDay }: any){
    this._setScheduleType({ isInterval, isSpecificTime, isTimeRange, isSpecificDay, isLastDay })
  }

  updateControlValidation(control: AbstractControl | null, validators: ValidatorFn[], markAsTouched = false) {
    this._updateControlValidation(control, validators, markAsTouched);
  }

  disableControls() {
    this.endpointCtrl?.disable();
    this.intervalCtrl?.disable();
    this.intervalTypeCtrl?.disable();
    this.optionTypeCtrl?.disable();
    this.scheduleTypeCtrl?.disable();
    this.maxResponseCtrl?.disable();
    this.daysCtrl?.disable();
    this.timesCtrl?.disable();
    this.fromTimeCtrl?.disable();
    this.toTimeCtrl?.disable();
  }

  private _handlerIntervalType() {
    this._setScheduleType({ isInterval: true });
    this.daysCtrl?.setValue([last(this.days)]);
    this._updateControlValidation(this.timesCtrl, []);
    this._updateControlValidation(this.fromTimeCtrl, []);
    this._updateControlValidation(this.toTimeCtrl, []);
    this._updateControlValidation(this.intervalCtrl, [Validators.required, customSecurityValidator()], false);
    this.daysCtrl?.disable();
  }

  private _handlerSpecificTimeType(isModify: boolean) {
    this._setScheduleType({ isSpecificTime: true });
    this.timesCtrl?.enable();
    this.daysCtrl?.enable();
    if (!isModify) {
      this.daysCtrl?.setValue([last(this.days)]);
      this.timesCtrl?.setValue([]);
    }
    this._updateControlValidation(this.timesCtrl, [Validators.required], true);
    this._updateControlValidation(this.daysCtrl, [Validators.required], true);
    this._clearValidationCtrl();
    this.isAllDay = true;
  }

  private _handlerTimeRangeType(isModify: boolean) {
    this._setScheduleType({ isTimeRange: true });
    if (!isModify) {
      this.daysCtrl?.setValue([]);
      this.fromTimeCtrl?.setValue([]);
      this.toTimeCtrl?.setValue([]);
    }
    this._updateControlValidation(this.timesCtrl, [], true);
    this._updateControlValidation(this.daysCtrl, [Validators.required], true);
    this._updateControlValidation(this.fromTimeCtrl, [Validators.required], true);
    this._updateControlValidation(this.toTimeCtrl, [Validators.required], true);
    this._updateControlValidation(this.intervalCtrl, [Validators.required, customSecurityValidator()], false);
    this.daysCtrl?.enable();
    this.isAllDay = false;
  }

  private _handlerSpecificDayType(isModify: boolean) {
    this._setScheduleType({ isSpecificDay: true });
    const hasDay = some(this.specificDays, ['code', this.daysCtrl?.value]);
    if (!isModify) {
      this.daysCtrl?.setValue([]);
      this.timesCtrl?.setValue([]);
    }
    // if empty times, disable select time control
    if (isEmpty(this.timesCtrl?.value)) {
      this.timesCtrl?.disable();
      this.isEnableSchedule = false;
    } else {
      this.timesCtrl?.enable();
      this._updateControlValidation(this.timesCtrl, [Validators.required], true);
      this.isEnableSchedule = true;
    }

    const validators = hasDay ? [] : [Validators.required];
    this._updateControlValidation(this.daysCtrl, validators, true);
    this._clearValidationCtrl();
    this.daysCtrl?.enable();
  }

  private _handlerLastDayType(isModify: boolean) {
    this._setScheduleType({ isLastDay: true });
    this._clearValidationCtrl();
    this.timesCtrl?.enable();
    this.fromTimeCtrl?.updateValueAndValidity();
    !isModify && this.timesCtrl?.setValue([]);
    this._updateControlValidation(this.timesCtrl, [Validators.required], true);
    this._updateControlValidation(this.daysCtrl, []);
  }

  private _clearValidationCtrl() {
    this._updateControlValidation(this.intervalCtrl, []);
    this._updateControlValidation(this.fromTimeCtrl, []);
    this._updateControlValidation(this.toTimeCtrl, []);
  }

  /**
    * ex: this._updateControlValidation(this.fromTimeCtrl, [Validators.required], true);
   * @param control any ctrl
   * @param validators [Validators.required]
   * @param markAsTouched  boolean
   * @returns
   */
  private _updateControlValidation(control: AbstractControl | null, validators: ValidatorFn[], markAsTouched = false) {
    if (!control) {
      return;
    }

    setTimeout(() => {
      control.clearValidators();
      if (validators.length > 0) {
        control.setValidators(validators);
      }
      control.updateValueAndValidity();
      if (markAsTouched) {
        control.markAsTouched();
      }
    });
  }

  /**
   * to set which schedule type
   * @param isInterval boolean
   * @param isSpecificTime boolean
   * @param isTi0meRange boolean
   * @param isSpecificDay boolean
   * @param isLastDay boolean
   */
  private _setScheduleType({ isInterval, isSpecificTime, isTimeRange, isSpecificDay, isLastDay }: any) {
    this.schedule = {
      isInterval: isInterval ?? false,
      isSpecificTime: isSpecificTime ?? false,
      isTimeRange: isTimeRange ?? false,
      isSpecificDay: isSpecificDay ?? false,
      isLastDay: isLastDay ?? false
    };
  }
}