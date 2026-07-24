import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { GridApi } from 'ag-grid-community';
import { isEmpty } from 'lodash-es';
import { NgxSpinnerService } from 'ngx-spinner';
import { filter } from 'rxjs';
import { nvl } from '../../common/helper';
import * as svgIcon from '../../common/svg';
import { MONITOR_STATUS, MONITOR_UPDATE_INTERVAL_TYPE } from '../../models/grid';
import { EMPTY_STRING, LOGIN_ROUTE, MONITORING_SPINNER, MONITORING_SWITCH_SITE } from '../../models/main';
import { UI_THEME_TYPE } from '../../models/nav-header';
import { AbmntCookieService } from '../../service/cookie.service';
import { CoreService } from '../../service/core.service';
import { AbmntMonitoringService } from '../../service/monitoring.service';
import { ThemeService } from '../../service/theme.service';
import { AbmntTokenStorageService } from '../../service/token-storage.service';
import { AbmntUpdateJobComponent } from '../update-job/abmnt-update-job.component';

@Component({
  selector: 'abmnt-monitoring-header',
  standalone: false,
  templateUrl: './abmnt-monitoring-header.component.html',
  styleUrl: './abmnt-monitoring-header.component.scss'
})
export class AbmntMonitoringHeaderComponent {
  @Output() tabChanged = new EventEmitter<number>();
  @Output() requestedLinuxUrl = new EventEmitter<string>();
  @Output() requestedApiUrl = new EventEmitter<string>();

  @Input() filterGirdApi!: GridApi;

  abaIcon = svgIcon.ABA_WHITE_ICO;
  userAD!: string;
  tabLabels = [MONITORING_SWITCH_SITE.LINUX_JOB, MONITORING_SWITCH_SITE.REST_API];
  selectedTab = MONITORING_SWITCH_SITE.LINUX_JOB;
  isLightMode!: boolean;
  isIntervalChecked!: boolean;
  currentTheme = UI_THEME_TYPE.LIGHT_MODE;

  get isUserloggedIn() {
    return !isEmpty(this._tokenService.getToken());
  }

  private readonly _tokenService = inject(AbmntTokenStorageService);
  private readonly _router = inject(Router);
  private readonly _cookieService = inject(AbmntCookieService);
  private readonly _spinnerServer = inject(NgxSpinnerService);
  private readonly _themeService = inject(ThemeService);
  private readonly _monitorService = inject(AbmntMonitoringService);
  private readonly _coreService = inject(CoreService);
  
  constructor() {
    this.userAD = this._cookieService.getUser();
    this._checkTheme();
  }

  onTabChange({ index }: any) {
    this._coreService.clearAllIntervals();
    this.selectedTab = nvl(this.tabLabels[index], EMPTY_STRING);
    this.tabChanged.emit(this.selectedTab as any);
  }

  onChecked(event: any) {
    const _isChecked = event.checked;
    const _mode = _isChecked ? UI_THEME_TYPE.LIGHT_MODE : UI_THEME_TYPE.DARK_MODE;
    document.body.classList.replace(this.currentTheme, _mode);
    this._themeService.setTheme(_mode);
  }

  onUpdateIntervalChecked(event: any) {
    this.isIntervalChecked = false;
    const _title = !event.checked ? 'Enable All' : 'Disable All';
    const _data = {
      data: {
        intervalCheck: false
      },
      title: 'Confirmation',
      type: !event.checked ? MONITOR_STATUS.ENABLE : MONITOR_STATUS.DISABLE,
      content: `Are you sure you want to <b> ${_title}</b> Interval Check for <b>all job</b>?`,
      allowRenderHTML: true,
      isIntervalCheck: true,
      updateType: MONITOR_UPDATE_INTERVAL_TYPE.ENDPOINT
    };

    _data.data.intervalCheck = true;
    const _ref = this._monitorService.openActionComponent(AbmntUpdateJobComponent, _data);
    const _sub$ = _ref.afterClosed()
      .pipe(filter((res) => !isEmpty(res)))
      .subscribe((isUpdate: any) => {
        (isUpdate) && (this.isIntervalChecked = !event.checked);
        setTimeout(() => _sub$.unsubscribe());
      });
  }

  logout() {
    this._spinnerServer.show(MONITORING_SPINNER);
    setTimeout(() => {
      this._coreService.clearAllIntervals();
      this._tokenService.signOut();
      this._spinnerServer.hide(MONITORING_SPINNER);
      this._router.navigate([LOGIN_ROUTE]);
    }, 500);
  }

  requestLinuxUrl(url: string) {
    this.requestedLinuxUrl.emit(url);
  }

  requestApiUrl(url: string) {
    this.requestedApiUrl.emit(url);
  }

  private _checkTheme() {
    let _theme = this._cookieService.getTheme();
    isEmpty(_theme) && (_theme = UI_THEME_TYPE.LIGHT_MODE);
    this.isLightMode = _theme === UI_THEME_TYPE.LIGHT_MODE;
    const _mode = this.isLightMode ? UI_THEME_TYPE.LIGHT_MODE : UI_THEME_TYPE.DARK_MODE;
    document.body.classList.replace(_mode, this.currentTheme);
    this._themeService.setTheme(_mode);
  }
}
