/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @angular-eslint/prefer-inject */
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { isEmpty, startsWith } from 'lodash-es';
import { catchError, mergeMap, Observable, of } from 'rxjs';
import { getServerErrorMessage, httpHeaders, nvl, toCamelCaseHash } from '../../common/helper';
import { EMPTY_STRING, LOGIN_ROUTE, SLASH_SYSMBL } from '../../models/main';
// import { environment } from '../../environments/environment';
// const { API_URL } = environment;
const API_URL = EMPTY_STRING;

@Injectable()
export class CoreService {
  constructor(
    private readonly _httpClient: HttpClient,
    private readonly _router: Router
  ) {}

  post(url: string, endpoint: string, req: any): Observable<any> {
    const _payload = JSON.stringify(req);
    const _url = this._getUrl(url, endpoint);
    console.log(_url);
    if (isEmpty(this._httpClient)) {
      return of();
    }

    return this._httpClient?.post(_url, _payload, httpHeaders).pipe(
      mergeMap(this._afterHttpReponse.bind(this)),
      catchError(response => this._httpErrorHandling(toCamelCaseHash(response)))
    );
  }

  private _getUrl(url: string, endpoint: string) {
    if (!isEmpty(url)) {
      return this._getUrlWithEndpoint(url, endpoint);
    }

    if (startsWith(endpoint, SLASH_SYSMBL) && isEmpty(url)) {
      return `${API_URL}${endpoint}`;
    }

    return `${API_URL}${SLASH_SYSMBL}${endpoint}`;
  }

  private _getUrlWithEndpoint(url: string, endpoint: string) {
    if (startsWith(url, SLASH_SYSMBL)) {
      return `${url}${endpoint}`;
    }

    return `${url}${SLASH_SYSMBL}${endpoint}`;
  }

  private _afterHttpReponse(res: any): Observable<any> {
    const _isEmptyError = this._isNotResponseError(res);

    if (_isEmptyError) {
      // logic
      // save token..
    }

    return of(res);
  }

  private _isNotResponseError(res: any): boolean {
    const _error = res ? nvl(res.Error, res.error) : `Unknown Error: ${res}`;
    const isEmptyError = nvl(_error, EMPTY_STRING) === EMPTY_STRING;
    if (!isEmptyError) {
      console.error('Error: ', _error);
    }

    return isEmptyError;
  }

  /**
   * Handling error with http code: 4xx, 5xxx
   */
  private _httpErrorHandling(error: HttpErrorResponse): Observable<any> {
    let errorMsg: string;

    // navigate back to login page if token expired, reason is to avoid interval request
    if (error.status === 401) {
      // this._tokenService.signOut(); // off guard
      this._router.navigate([LOGIN_ROUTE]);
    }

    if (!isEmpty(error.message)) {
      errorMsg = nvl(error.error?.Error, error.message);
    } else {
      errorMsg = getServerErrorMessage(error);
    }

    console.error('HTTP ERROR: ', errorMsg);

    return of({ Error: EMPTY_STRING, errorMsg, status: 500 });
  }
}
