import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { isEmpty, last, split } from 'lodash-es';
import moment, { Moment } from 'moment';
import { Observable } from 'rxjs';
import { SLASH_SYSMBL } from '../models/main';
import { CoreService } from '../service/core.service';
import { AbmntSecureAuthService } from '../service/secure-auth.service';
import { AbmntTokenStorageService } from '../service/token-storage.service';

const LOGIN_ENPOINT = 'getLogin';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  private _headers: any = {};
  private _standardKey!: string;

  constructor(
    private readonly _tokenStorageService: AbmntTokenStorageService,
    private readonly _secureAuthService: AbmntSecureAuthService,
    private readonly _coreService: CoreService
  ) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const _currentDate = moment();
    // generate keys for encryption
    this._standardKey = this._secureAuthService.getSecureKey(_currentDate, 16);

    this._setHeaders(req, _currentDate);

    if (isEmpty(this._headers)) {
      return next.handle(req);
    }

    const authReq = req.clone({ setHeaders: this._headers });

    return next.handle(authReq);
  }

  private _setHeaders(req: HttpRequest<any>, currentDate: Moment) {
    const _currRoute = this._getCurrentRoute(req);
    if (_currRoute === LOGIN_ENPOINT) {
      this._headers = this._secureAuthService.getAuthHeaders();
    } else {
      this._headers.ReqTime = this._coreService.getReqTime(currentDate);
      this._setBasicAuth();
    }
  }

  private _getCurrentRoute(req: HttpRequest<any>) {
    const paths = split(req.url, SLASH_SYSMBL);
    return last(paths);
  }

  private _setBasicAuth() {
    const _bearer = this._tokenStorageService.getToken();
    this._headers.Authorization = `Bearer ${_bearer}`;
  } 
}
