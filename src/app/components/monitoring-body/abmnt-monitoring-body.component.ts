import { AfterViewInit, Component, inject, OnDestroy } from '@angular/core';
import { GridApi } from 'ag-grid-community';
import { isEmpty } from 'lodash-es';
import { filter, takeUntil } from 'rxjs';
import { DestroyObservable } from '../../common/destroy-observable';
import { MONITORING_SWITCH_SITE } from '../../models/main';
import { AbmntCookieService } from '../../service/cookie.service';
import { AbmntIntervalService } from '../../service/interval.service';
import { AbmntMonitoringService } from '../../service/monitoring.service';

@Component({
  selector: 'abmnt-monitoring-body',
  standalone: false,
  templateUrl: './abmnt-monitoring-body.component.html',
  styleUrl: './abmnt-monitoring-body.component.scss'
})
export class AbmntMonitoringBodyComponent extends DestroyObservable implements AfterViewInit, OnDestroy {
  selectedTab = MONITORING_SWITCH_SITE.LINUX_JOB;
  linuxUrl!: string;
  apiUrl!: string;
  filterGirdInputApi!: any;
  interval!: number;
  requestUrl!: string;
  progressValue!: number;
  currentServer!: string;
  isUpdated = false;
  rowData: Array<any> = [];

  private _progressInterval!: any;

  get isSelectedLinux(): boolean {
    return this.selectedTab === MONITORING_SWITCH_SITE.LINUX_JOB;
  }

  private readonly _cookieService = inject(AbmntCookieService);
  private readonly _intervalService = inject(AbmntIntervalService);
  private readonly _monitoringService = inject(AbmntMonitoringService);

  constructor() {
    super();
  }

  ngAfterViewInit() {
    this.onTabChange(this.selectedTab);
    this._subscibeIsUpdate();
  }

  override ngOnDestroy() {
    if (this._progressInterval) {
      clearInterval(this._progressInterval);
      this._progressInterval = null;
    }

    this._onDestroy$.next();
    this._onDestroy$.complete();
  }

  onTabChange(tabValue: any) {
    this.rowData = [];
    this.selectedTab = tabValue;
  }

  requestLinuxUrl(url: string) {
    this.linuxUrl = url;
    this._onTabChanged(url);
  }

  requestApiUrl(url: string) {
    this.apiUrl = url;
    this._onTabChanged(url);
  }

  private _onTabChanged(url: string) {
    let _rowDataObs$ = this._monitoringService.fetchLinuxLists(url);
    (this.selectedTab === MONITORING_SWITCH_SITE.REST_API) && (_rowDataObs$ = this._monitoringService.fetchRestApiLists(url));

    const _sub$ = _rowDataObs$
      .pipe(filter((res) => !isEmpty(res)))
      .subscribe((res) => {
        this.rowData = res;
            // reset new progress
        !isEmpty(this.rowData) && this.interval > 0 && this._resetIntervalProgressBar();
        setTimeout(() => _sub$?.unsubscribe());
      });
  }

  searchFilter(event: GridApi) {
    this.filterGirdInputApi = event;
  }

  onUpdateChanged(isUpdated: any) {
    this.isUpdated = isUpdated;
  }

  private _subscibeIsUpdate() {
    this._intervalService.isUpdate$
      .pipe(takeUntil(this._onDestroy$))
      .subscribe((res: boolean) => this.isUpdated = res);
  }

  private _startAnimateProgressBar() {
    if (!isEmpty(this.rowData)) {
      let _currentValue = 0;
      const _updateFrequency = 100; // ms
      const _incrementPerUpdate = (100 * _updateFrequency) / this.interval;
      this._progressInterval = setInterval(() => {
        _currentValue += _incrementPerUpdate;
        if (this.isUpdated) {
          _currentValue = 0;
          this._resetIntervalProgressBar();
        }

        this.progressValue = _currentValue;
      }, _updateFrequency);
    }
  }

  private _resetIntervalProgressBar() {
    if (this._progressInterval) {
      clearInterval(this._progressInterval);
      this._progressInterval = null;
    }

    this.isUpdated = false;
    this.progressValue = 0;
    this._startAnimateProgressBar();
  }

  private _subscribeIntervalChange() {
    this._intervalService.intervalValue$
      .pipe(takeUntil(this._onDestroy$))
      .subscribe((interval) => this._afterSubscibeIntervalChange(interval));
  }

  /**
   * 10000, 15000...
   * @param interval
   */
  private _afterSubscibeIntervalChange(interval: any) {
    if (interval > 0) {
      this.interval = interval;
      this._resetIntervalProgressBar();
    }
  }
}
