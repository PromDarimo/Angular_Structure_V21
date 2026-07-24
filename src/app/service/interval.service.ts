import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { MONITOR_ACTION_TYPE } from '../models/grid';
import { CoreService } from './core.service';

@Injectable({
  providedIn: 'root'
})
export class AbmntIntervalService {
  isUpdate$: BehaviorSubject<boolean> = new BehaviorSubject(false);
  hiddenType$ = new BehaviorSubject(MONITOR_ACTION_TYPE.UNHIDDEN);
  intervalValue$: BehaviorSubject<number> = new BehaviorSubject<number>(0);

  constructor(private readonly _coreService: CoreService) {}

  setIntervalId(componentName: string, intervalId: string) {
    // this._coreService.registerInterval(componentName, intervalId);
  }

  setInterval(value: any) {
    this.intervalValue$.next(value);
  }

  /**
   * for track when rowData is loaded
   * @param value boolean
   */
  setIsIUpdate(value: boolean) {
    this.isUpdate$.next(value);
  }

  setHiddenType(value: any) {
    this.hiddenType$.next(value);
  }
}
