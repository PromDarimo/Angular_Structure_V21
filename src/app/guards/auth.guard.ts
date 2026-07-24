import { Injectable } from '@angular/core';
import {
    ActivatedRouteSnapshot,
    CanActivate,
    Router,
    RouterStateSnapshot
} from '@angular/router';
import { isEmpty } from 'lodash-es';
import { Observable } from 'rxjs';
import { ERROR_401 } from '../models/main';
import { AbmntTokenStorageService } from '../service/token-storage.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly _tokenService: AbmntTokenStorageService,
    private readonly _router: Router
  ) {}

  canActivate(
    _next: ActivatedRouteSnapshot,
    _state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean {
    return this._isValidToken();
  }

  private _isValidToken(): Observable<boolean> {
    const _token = this._tokenService.getToken();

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
