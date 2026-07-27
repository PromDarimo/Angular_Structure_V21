import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { flatMap, isArray, isEmpty, map as maps } from 'lodash-es';
import { mergeMap, Observable, of } from 'rxjs';
import { toCamelCaseHash } from '../common/helper';
import { IAbmntOverlayConfig } from '../components/util/overlay/abmnt-overlay';
import { AbmntOverlayService } from '../components/util/overlay/abmnt-overlay.service';
import {
  LINUX_ADD_NEW_JOB_ENDPOINT,
  LINUX_ADD_SERVER,
  LINUX_DELETE_SERVER,
  LINUX_DISABLE_JOB_ENDPOINT,
  LINUX_ENABLE_JOB_ENDPOINT,
  LINUX_HOST_ENDPOINT,
  LINUX_INTERVAL_CHECK_DISABLE,
  LINUX_INTERVAL_CHECK_ENABLE,
  LINUX_JOB_LISTS_ENDPOINT,
  LINUX_PREMODIFY_JOB_ENDPOINT,
  LINUX_REFRESH_JOB,
  LINUX_SERVERS_ENDPOINT,
  LINUX_UPDATE_JOB_ENDPOINT,
  LINUX_UPDATE_SERVER,
  LINUX_VIEW_DETAIL_JOB_ENDPOINT,
  REST_API_ADD_SERVER,
  REST_API_DELETE_SERVER,
  REST_API_HOST_ENDPOINT,
  REST_API_LISTS_ENDPOINT,
  REST_API_SERVERS_ENDPOINT,
  REST_API_UPDATE_SERVER,
  REST_API_VIEW_DETAIL_ENDPOINT
} from '../models/endpoints';
import { EMPTY_STRING } from '../models/main';
import { CoreService } from './core.service';

@Injectable()
export class AbmntMonitoringService {
  publicKey: any;

  constructor(
    private readonly _overlayService: AbmntOverlayService,
    private readonly _coreService: CoreService,
    private readonly _http: HttpClient
  ) {}

  openActionComponent(component: any, data: any) {
    return this._overlayService.open(component, this._getOverlayConfig(data));
  }

  fetchPresetFilter() {
    return this._http.get('/assets/data/preset_filter.json', {});
  }

  init(url: string) {
    this._coreService.post(url, 'api/v1/init', {})
      .subscribe((res) => {
        this.publicKey = res?.data?.publicKey;
        console.log({ publicKey: this.publicKey });
      });
  }

  fetchLinuxLists(url: string): Observable<any> {
    return this._coreService.post(url, LINUX_JOB_LISTS_ENDPOINT, {})
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  fetchLinuxViewlog(url: string, payload: any) {
    return this._coreService.postV2(url, LINUX_VIEW_DETAIL_JOB_ENDPOINT, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  fetchLinuxPreModify(url: string, payload: any) {
    return this._coreService.postV2(url, LINUX_PREMODIFY_JOB_ENDPOINT, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  fetchLinuxServer() {
    return;
    return this._coreService.postV2(EMPTY_STRING, LINUX_SERVERS_ENDPOINT, {})
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  getLinuxHostServer(payload: any) {
    return;
    return this._coreService.postV2(EMPTY_STRING, LINUX_HOST_ENDPOINT, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  enableLinuxJobStatus(url: string, payload: any) {
    return this._coreService.postV2(url, LINUX_ENABLE_JOB_ENDPOINT, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  disableLinuxJobStatus(url: string, payload: any) {
    return this._coreService.postV2(url, LINUX_DISABLE_JOB_ENDPOINT, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  updateLinuxJobStatus(url: string, payload: any) {
    return this._coreService.postV2(url, LINUX_UPDATE_JOB_ENDPOINT, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  addLinuxServer(payload: any) {
    return this._coreService.postV2(EMPTY_STRING, LINUX_ADD_SERVER, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  addLinuxJob(url: string, payload: any) {
    return this._coreService.postV2(url, LINUX_ADD_NEW_JOB_ENDPOINT, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  updateLinuxServer(payload: any) {
    return this._coreService.postV2(EMPTY_STRING, LINUX_UPDATE_SERVER, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  refreshLinuxJob(url: string) {
    return this._coreService.postV2(url, LINUX_REFRESH_JOB, {})
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  deleteLinuxServer(payload: any) {
    return this._coreService.postV2(EMPTY_STRING, LINUX_DELETE_SERVER, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  fetchRestApiLists(url: string): Observable<any> {
    return this._coreService.post(url, REST_API_LISTS_ENDPOINT, {})
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  fetchRestApiViewlog(url: string, payload: any) {
    return this._coreService.postV2(url, REST_API_VIEW_DETAIL_ENDPOINT, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  fetchRestApiServers() {
    return;
    return this._coreService.postV2(EMPTY_STRING, REST_API_SERVERS_ENDPOINT, {})
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  getRestApiHostServer(payload: any) {
    return;
    return this._coreService.postV2(EMPTY_STRING, REST_API_HOST_ENDPOINT, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  addRestApiServer(payload: any) {
    return this._coreService.postV2(EMPTY_STRING, REST_API_ADD_SERVER, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  updateRestApiServer(payload: any) {
    return this._coreService.postV2(EMPTY_STRING, REST_API_UPDATE_SERVER, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  deleteRestApiServer(payload: any) {
    return this._coreService.postV2(EMPTY_STRING, REST_API_DELETE_SERVER, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  enableIntercheck(url: any, payload: any) {
    return this._coreService.postV2(url, LINUX_INTERVAL_CHECK_ENABLE, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  disableIntervalCheck(url: any, payload: any) {
    return this._coreService.postV2(url, LINUX_INTERVAL_CHECK_DISABLE, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  private _afterGetDataSuccess(res: any): Observable<any> {
    const response = toCamelCaseHash(res);

    if (!isEmpty(response.data) && !isArray(response.data)) {
      return of(response);
    }

    !isEmpty(response.data) && (response.data = maps(response.data, toCamelCaseHash));
    
    return of(flatMap(response.data, (dat) => this._getExtractData(dat)));
  }

  private _getExtractData(data: any) {
    if (isEmpty(data.services)) {
      return data;
    }

    return flatMap(data.services, (ser) => {
      if (isEmpty(ser.Endpoints)) {
        return [];
      }

      return flatMap(ser.Endpoints, (end) => ({ ...data, serviceName: ser.ServiceName, endPoint: end.EndpointName, lastRequestTime: end.LastRequestTime, endpointSlug: end.EndpointSlug, maxResponse: end.MaxResponse, totalLogs: end.TotalLogs }));
    });
  }

  private _getOverlayConfig(data: any): IAbmntOverlayConfig {
    return {
      data,
      disableClose: true,
      backdropClass: 'cdk-overlay-dark-backdrop'
    };
  }
}
