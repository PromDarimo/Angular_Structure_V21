import { Injectable, inject } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable } from 'rxjs';
import moment, { Moment } from 'moment';
import { isEmpty, last, split } from 'lodash';
import { EMPTY_STRING, SLASH_SYSMBL } from '../models/main';
import { CoreService } from '../services/core/core.service';
import { SecureAuthService } from '../services/secure-auth.service';

const LOGIN_ENPOINT = 'getLogin';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  private _headers: any = {};
  // private _standardKey!: string;

  constructor() {
    console.log("Interceptor Construct");
  }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    console.log(req);
    console.log("meeeeeeeeeeee");
    const _currentDate = moment();
    // generate keys for encryption
    // this._standardKey = this._secureAuthService.getSecureKey(_currentDate, 16);

    this._setHeaders(req, _currentDate);

    if (isEmpty(this._headers)) {
      return next.handle(req);
    }

    const authReq = req.clone({ setHeaders: this._headers });

    return next.handle(authReq);
  }

  private _setHeaders(req: HttpRequest<any>, currentDate: Moment) {
    const _currRoute = this._getCurrentRoute(req);
    // ignore login endpoint
    if (_currRoute === LOGIN_ENPOINT) {
      this._headers = inject(SecureAuthService).getAuthHeaders();
    } else {
      // this._headers.ReqTime = this._coreService.getReqTime(currentDate);
      this._headers.ReqTime = EMPTY_STRING;
      this._setBasicAuth();
    }
  }

  private _getCurrentRoute(req: HttpRequest<any>) {
    const paths = split(req.url, SLASH_SYSMBL);
    return last(paths);
  }

  private _setBasicAuth() {
    // const _bearer = this._tokenStorageService.getToken();
    const _bearer = 'sk_4457c40be062a22146bb61d61ad7db03322c97522643b326';
    this._headers.Authorization = `Bearer ${_bearer}`;
  }
}
