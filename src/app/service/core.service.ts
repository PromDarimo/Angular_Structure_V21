import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { first, forEach, isArray, isEmpty, size, startsWith } from 'lodash-es';
import moment, { Moment } from 'moment';
import { catchError, mergeMap, Observable, of } from 'rxjs';
import { environment } from '../../environments/environment';
import { getDateTimeFormat, getServerErrorMessage, httpHeaders, nvl, toCamelCaseHash, toSecure } from '../common/helper';
import { LINUX_VIEW_DETAIL_JOB_ENDPOINT, REST_API_VIEW_DETAIL_ENDPOINT } from '../models/endpoints';
import { EMPTY_STRING, LOGIN_ROUTE, SLASH_SYSMBL } from '../models/main';
import { AbmntDialogBoxService } from './dialog-box.service';
import { AbmntSecureAuthService } from './secure-auth.service';
import { AbmntTokenStorageService } from './token-storage.service';

const { API_URL } = environment;

@Injectable()
export class CoreService {
  intervals = new Map<string, any>();
  private _endpoint = EMPTY_STRING;

  set tokenValue(value: string) {
    this._tokenStorageService.saveToken(value);
  }

  private readonly _httpClient = inject(HttpClient);
  private readonly _dialogBoxService = inject(AbmntDialogBoxService);
  private readonly _tokenStorageService = inject(AbmntTokenStorageService);
  private readonly _tokenService = inject(AbmntTokenStorageService);
  private readonly _router = inject(Router);
  private readonly _secureAuthService = inject(AbmntSecureAuthService);

  post(url: string, endpoint: string, req: any): Observable<any> {
    const _payload = JSON.stringify(req);
    const _url = this._getUrl(API_URL, endpoint);
    console.log(_url)
    if (isEmpty(this._httpClient)) {
      return of();
    }

    return this._httpClient?.post(_url, _payload, httpHeaders)
      .pipe(
        mergeMap(this._onSuccess.bind(this)),
        catchError((response) => this.httpErrorHandling(toCamelCaseHash(response)))
      );
  }

  postV2(url: string, endpoint: string, req: any): Observable<any> {
    this._endpoint = endpoint;
    const _url = this._getUrl(API_URL, endpoint);
    const _payload = this._getSecure(JSON.stringify(req), moment());
    return this._httpClient?.post(_url, _payload, httpHeaders)
      .pipe(
        mergeMap(this._onSuccess.bind(this)),
        catchError((response) => this.httpErrorHandling(toCamelCaseHash(response)))
      );
  }

  /**
   * Handling error with http code: 4xx, 5xxx
   */
  httpErrorHandling(error: HttpErrorResponse): Observable<any> {
    let errorMsg: string;

    // navigate back to login page if token expired, reason is to avoid interval request
    if (error.status === 401) {
      this._tokenService.signOut();
      this._router.navigate([LOGIN_ROUTE]);
    }

    if (!isEmpty(error.message)) {
      errorMsg = nvl(error.error?.Error, error.message);
    } else {
      errorMsg = getServerErrorMessage(error);
    }

    this.clearAllIntervals();
    this._dialogBoxService.openDialogBox('HTTP ERROR', errorMsg, 'ERROR');

    return of({ Error: EMPTY_STRING, errorMsg, status: 500 });
  }

  getReqTime(date: Moment) {
    const _standardKey = this._secureAuthService.getSecureKey(date, 16);
    const _format = getDateTimeFormat();
    const _date = date.format(_format);

    return this._secureAuthService.encrypt(_date, _standardKey);
  }

  clearAllIntervals() {
    forEach(Array.from(this.intervals.values()), (interval: any) => clearInterval(interval));
    this.intervals.clear();
  }

  private _getSecure(params: string, date: Moment) {
    // Encrypt params with js encypt
    const _jsEncryptKey = this._secureAuthService.getJsEncryptKey(date);
    params = isEmpty(params) ? EMPTY_STRING : this._secureAuthService.encrypt(params, _jsEncryptKey);
    const _reqTime = this.getReqTime(date);
    const _reqLength = `${params}${_reqTime}`;
    const _secure = `${_reqLength}${size(_reqLength)}`;
    const payload = {
      secure: nvl(_secure, EMPTY_STRING),
      params: nvl(params, EMPTY_STRING)
    };

    // Encypt secure with 256
    payload.secure = toSecure(_secure);

    return payload;
  }

  private _getUrl(url: string, endpoint: string) {
    if (!isEmpty(url)) {
      return this._getUrlWithEndpoint(url, endpoint);
    }

    if (startsWith(endpoint, SLASH_SYSMBL) && isEmpty(url)) {
      return `${endpoint}`;
    }

    return `${SLASH_SYSMBL}${endpoint}`;
  }

  private _getUrlWithEndpoint(url: string, endpoint: string) {
    if (startsWith(url, SLASH_SYSMBL)) {
      return `${url}${endpoint}`;
    }

    return `${url}${SLASH_SYSMBL}${endpoint}`;
  }

  private _jsonResponse(res: any): Array<any> {
    const data = res;

    if (isEmpty(data)) {
      return [EMPTY_STRING, 'Empty Data Response', `Empty Data: ${res.d}`];
    }

    const errorMsg = nvl(data.error, EMPTY_STRING);
    const noError = nvl(errorMsg, EMPTY_STRING) === EMPTY_STRING;

    return [data, noError, errorMsg];
  }

  private _isNotResponseError(res: any): boolean {
    const _error = res ? nvl(res.Error, res.error) : `Unknown Error: ${res}`;
    const isEmptyError = nvl(_error, EMPTY_STRING) === EMPTY_STRING;

    // avoid not showing dialog error for viewlog of linux and api
    if (!isEmptyError && this._endpoint !== LINUX_VIEW_DETAIL_JOB_ENDPOINT && this._endpoint !== REST_API_VIEW_DETAIL_ENDPOINT) {
      this._dialogBoxService.openDialogBox('Error', _error, 'ERROR');
    }

    return isEmptyError;
  }

  private _onSuccess(res: any): Observable<any> {
    console.log(res);
    if (res.Status === 'FAIL') {
      return this.httpErrorHandling(toCamelCaseHash(res));
    }

    const _isEmptyError = this._isNotResponseError(res);

    if (_isEmptyError) {
      let _token = nvl(res.Token, res.token);
      res.error = nvl(res.errorMsg, EMPTY_STRING);

      if (isArray(res)) {
        const _res = first(res);
        _token = nvl(_res.Token, EMPTY_STRING);
      }

      this.tokenValue = nvl(_token, EMPTY_STRING);
    }

    return of(res);
  }
}
