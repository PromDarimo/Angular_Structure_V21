import { Injectable, NgZone } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { HOMEPAGE_ROUTE, LOGIN_ROUTE } from '../models/main';
import { Observable } from 'rxjs';
// import { AbmntTokenStorageService } from '../service/token-storage.service';
import { isEmpty } from 'lodash';

// login guard
@Injectable()
export class LoggedGuard implements CanActivate {
  constructor(
    // private readonly _tokenService: AbmntTokenStorageService,
    private readonly _router: Router,
    private readonly _ngZone: NgZone
  ) {}

  canActivate() {
    // const _token = this._tokenService.getToken();
    const _token = 'static-token'; // repalce with real token
    if (!isEmpty(_token)) {
      return this._redirectToRoute();
    }

    return this._isActive();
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

  private _redirectToRoute() {
    const _route = this._getRoute();
    this._ngZone.run(() => this._router.navigate([_route]));

    return this._notActive();
  }

  private _getRoute(): string {
    // const appName = this._tokenService.getAppName();
    const appName = 'homepage'; // static
    return appName === HOMEPAGE_ROUTE ? HOMEPAGE_ROUTE : LOGIN_ROUTE;
  }
}
