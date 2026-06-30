import { Injectable, NgZone } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot
} from '@angular/router';
import { Observable } from 'rxjs';
// import { AbmntTokenStorageService } from '../service/token-storage.service';
import { isEmpty } from 'lodash';
import { ERROR_401, HOMEPAGE_ROUTE, LOGIN_ROUTE } from '../models/main';

// body or homepage guard
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    // private readonly _tokenService: AbmntTokenStorageService,
    private readonly _router: Router,
    private readonly _ngZone: NgZone
  ) {}

  canActivate(
    _next: ActivatedRouteSnapshot,
    _state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean {
    return this._isValidToken();
  }

  private _isValidToken(): Observable<boolean> {
    // const _token = this._tokenService.getToken();
    const _token = 'app-token'; // replace with real token

    if (!isEmpty(_token)) {
      return this._isActive();
    }

    return this._isNotLogin();
  }

  private _isNotLogin(): Observable<boolean> {
    this._router.navigate([ERROR_401]);

    return this._notActive();
  }

  private _notActive(): Observable<boolean> {
    return new Observable((observer) => {
      observer.next(false);
      observer.complete();
    });
  }

  private _isActive(): Observable<boolean> {
    return new Observable((observer) => {
      observer.next(true);
      observer.complete();
    });
  }
}
