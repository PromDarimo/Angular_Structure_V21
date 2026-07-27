import { AfterViewInit, Component, inject, OnDestroy } from '@angular/core';
import { GridApi } from 'ag-grid-community';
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
    
  }

  searchFilter(event: GridApi) {
    this.filterGirdInputApi = event;
  }

  onUpdateChanged(isUpdated: any) {
    this.isUpdated = isUpdated;
  }

}
