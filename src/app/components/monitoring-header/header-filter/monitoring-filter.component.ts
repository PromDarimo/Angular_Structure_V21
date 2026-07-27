import { ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild } from '@angular/core';
import { MatSelect } from '@angular/material/select';
import { find, first, isEmpty, map, toNumber, toString } from 'lodash-es';
import { NgxSpinnerService } from 'ngx-spinner';
import { filter, finalize, takeUntil } from 'rxjs';
import { DestroyObservable } from '../../../common/destroy-observable';
import { nvl } from '../../../common/helper';
import { CLOSE_SVG, REFRESH_SVG, SEARCH_SVG } from '../../../common/svg';
import { EMPTY_STRING, HIDDEN_JOB_TYPE, IAbmntInterval, IAbmntServer, MONITORING_SPINNER, MONITORING_SWITCH_SITE } from '../../../models/main';
import { AbmntStaticService } from '../../../service/abmnt-static.service';
import { AbmntCookieService } from '../../../service/cookie.service';
import { CoreService } from '../../../service/core.service';
import { AbmntIntervalService } from '../../../service/interval.service';
import { AbmntMonitoringService } from '../../../service/monitoring.service';
import { AbmntAddJobComponent } from '../../abmnt-add-job/abmnt-add-job.component';
import { AbmntAddServerComponent } from '../../abmnt-add-server/abmnt-add-server.component';
import { AbmntModifyJobComponent } from '../../modify-job/abmnt-modify-job.component';

@Component({
  selector: 'abmnt-monitoring-filter',
  standalone: false,
  templateUrl: './monitoring-filter.component.html',
  styleUrl: './monitoring-filter.component.scss'
})
export class MonitoringFilterComponent extends DestroyObservable implements OnChanges {
  @ViewChild('serverSelect', { static: false }) matSelect!: MatSelect;
  @ViewChild('filterInput') filterInput!: ElementRef<HTMLInputElement>;

  @Input() selectedTab = MONITORING_SWITCH_SITE.LINUX_JOB;
  @Input() filterGirdApi!: any;

  @Output() requestLinuxUrl = new EventEmitter();
  @Output() requestApiUrl = new EventEmitter();

  serverFilterList!: Array<IAbmntServer>;
  linuxServerList!: Array<IAbmntServer>;
  restApiServerList!: Array<IAbmntServer>;
  intervalFilterList!: Array<IAbmntInterval>;
  selectedServer!: IAbmntServer;
  selectedInterval!: number;
  isSave!: boolean;
  hiddenJobType!: string;
  searchIcon = SEARCH_SVG;
  closeIcon = CLOSE_SVG;
  refreshSvg = REFRESH_SVG;
  hiddenJob = HIDDEN_JOB_TYPE;
  isRequesting!: boolean;

  private _requestUrl!: string
  private _serverHost: Array<IAbmntServer> = [];
  private _linuxServers: Array<IAbmntServer> = [];
  private _restApiServers: Array<IAbmntServer> = [];

  get searchCtrl() {
    return !isEmpty(this.filterInput?.nativeElement.value);
  }

  get isLinuxJobTab() {
    return this.selectedTab === MONITORING_SWITCH_SITE.LINUX_JOB;
  }

  constructor(
    private readonly _monitoringService: AbmntMonitoringService,
    private readonly _monitoringStaticService: AbmntStaticService,
    private readonly _cdr: ChangeDetectorRef,
    private readonly _cookieService: AbmntCookieService,
    private readonly _coreService: CoreService,
    private readonly _spinner: NgxSpinnerService,
    private readonly _intervalService: AbmntIntervalService
  ) {
    super();
    this._getIntervalList();
    this._getDefaultHiddenType();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['selectedTab'] && !isEmpty(this.selectedTab)) {
      this._spinner.show(MONITORING_SPINNER);
      this._getServerList();
      this._spinner.hide(MONITORING_SPINNER);
    }
  }

  onSelectServer(server: any) {
    switch (server?.value) {
      case 'addServer':
        this.matSelect.close();
        setTimeout(() => this._onAddServer());
        break;
      case 'updateServer':
        this.matSelect.close();
        setTimeout(() => this._onUpdateServer());
        break;
      case 'addJob':
        this.matSelect.close();
        setTimeout(() => this._onAddJob());
        break;
      default:
        this.isSave = true;
        this.selectedServer = nvl(server?.value, server);
        break;
    }
  }

  onSelectInterval(interval: any) {
    this.isSave = true;
    this.selectedInterval = nvl(interval?.value, interval);
  }

  onSelectHiddenJob(type: any) {
    this._intervalService.setHiddenType(type.value);
  }

  onSave() {
    this.isSave = false;
    this._getHostByServername(this.selectedServer?.serverName);
    this._updateCookie();
    this._coreService.clearAllIntervals();
  }

  onFilterTextBoxChanged() {
    this.filterGirdApi?.setGridOption(
      'quickFilterText',
      this.filterInput?.nativeElement.value
    );
  }

  onRefreshLinuxJob() {
    this._intervalService.setIsIUpdate(false);
    this.isRequesting = true;
    const _sub$ = this._monitoringService.refreshLinuxJob(this._requestUrl)
      .pipe(
          filter((res) => !isEmpty(res)),
          finalize(() => this.isRequesting = false)
        )
      .subscribe(() => setTimeout(() => _sub$.unsubscribe()));
    this._intervalService.setIsIUpdate(true);
  }

  clearSearch() {
    this.filterInput.nativeElement.value = EMPTY_STRING;
    setTimeout(() => this.filterInput?.nativeElement.blur());
    this.onFilterTextBoxChanged();
  }

  private _getDefaultHiddenType() {
    this._intervalService.hiddenType$
      .pipe(takeUntil(this._onDestroy$))
      .subscribe((res) => this.hiddenJobType = res);
  }

  private _updateCookie() {
    this._cookieService.setSelectedIntervalCookie(toString(this.selectedInterval));
    this._intervalService.setInterval(this.selectedInterval);
    this._setCookieSelectedServer();
  }

  private _onAddServer() {
    const _overlayRef = this._monitoringService.openActionComponent(AbmntAddServerComponent, this.selectedTab);
    const _sub$ = _overlayRef.afterClosed()
      .subscribe(() => {
        this._getServerList();
        this._cdr.detectChanges();
        setTimeout(() => _sub$.unsubscribe());
      });
  }

  private _onUpdateServer() {
    const _overlayRef = this._monitoringService.openActionComponent(AbmntModifyJobComponent, this.serverFilterList);
    const _sub$ = _overlayRef.afterClosed()
      .subscribe(() => {
        this._getServerList();
        setTimeout(() => _sub$.unsubscribe());
      });
  }

  private _onAddJob() {
    const _overlayRef = this._monitoringService.openActionComponent(AbmntAddJobComponent, this._requestUrl);
    const _sub$ = _overlayRef.afterClosed()
      .subscribe(() => {
        this._getServerList();
        setTimeout(() => _sub$.unsubscribe());
      });
  }

  private _getIntervalList() {
    const _sub$ = this._monitoringStaticService.fetchPresetFilter()
      .pipe(filter((res) => !isEmpty(res)))
      .subscribe((res: any) => {
        this.intervalFilterList = res?.intervalFilter;
        const _defaultInterval = find(this.intervalFilterList, ['isDefault', true])?.amount;
        const _selectedInterval = this._cookieService.getInterval() > 0 ? this._cookieService.getInterval() : _defaultInterval;
        this.selectedInterval = toNumber(_selectedInterval);
        this._cookieService.setSelectedIntervalCookie(toString(_selectedInterval));
        this._intervalService.setInterval(_selectedInterval);
        this.isSave = false;
        setTimeout(() => _sub$.unsubscribe());
      });
  }

  private _getServerList() {
    // // if first load
    // if (isEmpty(this._linuxServers) || isEmpty(this._restApiServers)) {
    //   const _serverObs$ = (this.selectedTab === MONITORING_SWITCH_SITE.REST_API) ? this._monitoringService.fetchRestApiServers() : this._monitoringService.fetchLinuxServer();
    //   const _sub$ = _serverObs$
    //     .pipe(filter((res) => !isEmpty(res)))
    //     .subscribe((res: any) => {
    //       this.serverFilterList = forEach(res, (server: any) => server.selectedTab = this.selectedTab);
    //       this._linuxServers = this.selectedTab === MONITORING_SWITCH_SITE.LINUX_JOB ? this.serverFilterList : this._linuxServers;
    //       this._restApiServers = this.selectedTab === MONITORING_SWITCH_SITE.REST_API ? this.serverFilterList : this._restApiServers;
    //       this._afterGetServerList();
    //       setTimeout(() => _sub$.unsubscribe());
    //     });
    // } else {
    //   this.serverFilterList = this.selectedTab === MONITORING_SWITCH_SITE.REST_API ? this._restApiServers : this._linuxServers;
    //   this._afterGetServerList();
    // }
  }

  private _afterGetServerList() {
    const _cookieServer = this._getCookieServer();
    if (!isEmpty(_cookieServer)) {
      map(this.serverFilterList, (server: any) => (server.serverName === _cookieServer) && this.onSelectServer(server));
    } else {
      this.onSelectServer(first(this.serverFilterList));
    }

    let _existedHost: any;
    !isEmpty(this._serverHost) && (_existedHost = find(this._serverHost, ({ serverName }) => serverName === this.selectedServer?.serverName));
    this._getHostByServername(this.selectedServer?.serverName, _existedHost?.host);
  }

  private _setCookieSelectedServer() {
    const _selectedServer = toString(this.selectedServer.serverName);
    this.selectedTab === MONITORING_SWITCH_SITE.LINUX_JOB ? this._cookieService.setSelectedLinuxServerCookie(_selectedServer) : this._cookieService.setSelectedRestApiServerCookie(_selectedServer);
  }

  private _getCookieServer() {
    return this.selectedTab === MONITORING_SWITCH_SITE.LINUX_JOB ? this._cookieService.getLinuxServer() : this._cookieService.getRestApiServer();
  }

  /**
   * request need only serverName to get host
   * host @param for recycle request
   * @param serverName string
   * @param host string
   * @param port string
   */
  private _getHostByServername(serverName: string, host = EMPTY_STRING) {
    // this.isSave = false;
    // // use exist host instead of request new
    // if (!isEmpty(host)) {
    //   this.selectedTab === MONITORING_SWITCH_SITE.REST_API ? this.requestApiUrl.emit(host) : this.requestLinuxUrl.emit(host);
    //   this._setCookieSelectedServer();
    //   this._spinner.hide(MONITORING_SPINNER);

    //   return;
    // }

    // // request new
    // const _payload = {
    //   serverName
    // };

    // let _hostObs$ = this._monitoringService.getLinuxHostServer(_payload);
    // (this.selectedTab === MONITORING_SWITCH_SITE.REST_API) && (_hostObs$ = this._monitoringService.getRestApiHostServer(_payload));

    // const _sub$ = _hostObs$
    //   .pipe(
    //     filter((res) => !isEmpty(res)),
    //     finalize(() => this._spinner.hide(MONITORING_SPINNER))
    //   )
    //   .subscribe((res: any) => {
    //     const _url: IAbmntServer = first(res);
    //     this._serverHost = [...this._serverHost, { serverName, host: _url?.host, port: _url?.port }];
    //     this._requestUrl = nvl(_url?.host, EMPTY_STRING);
    //     this.selectedTab === MONITORING_SWITCH_SITE.REST_API ? this.requestApiUrl.emit(this._requestUrl) : this.requestLinuxUrl.emit(this._requestUrl);
    //     this._setCookieSelectedServer();
    //     setTimeout(() => _sub$.unsubscribe());
    //   })
  }
}
