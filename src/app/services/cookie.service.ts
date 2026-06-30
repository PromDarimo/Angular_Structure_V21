import { Injectable, inject } from '@angular/core';
import { toNumber, toUpper } from 'lodash';
import { CookieOptions, CookieService } from 'ngx-cookie';
import { USER_COOKIE, THEME_COOKIE, INTERVAL_COOKIE, USER_ROLE_COOKIE } from '../models/cookie';
import { EMPTY_STRING } from '../models/main';
import { nvl } from '../common/helper';

const cookieOption: CookieOptions = { sameSite: 'none', secure: true };

@Injectable()
export class AbmntCookieService {
  private readonly _cookieService = inject(CookieService);

  setUser(value: string) {
    this._cookieService.put(USER_COOKIE, toUpper(value), cookieOption);
  }

  setThemeCookie(value: string) {
    return this._cookieService.put(THEME_COOKIE, value, cookieOption);
  }

  setIntervalCookie(value: string) {
    this._cookieService.put(INTERVAL_COOKIE, value, cookieOption);
  }

  setRole(value: any) {
    this._cookieService.put(USER_ROLE_COOKIE, value, cookieOption);
  }

  getInterval(): number {
    return toNumber(this._getCookie(INTERVAL_COOKIE));
  }

  getUser(): string {
    return this._getCookie(USER_COOKIE);
  }

  getRole(): string {
    return this._getCookie(USER_ROLE_COOKIE);
  }

  getTheme(): string {
    return this._getCookie(THEME_COOKIE);
  }

  removeAll() {
    this._cookieService.removeAll();
  }

  private _getCookie(key: string): string {
    return nvl(this._cookieService.get(key), EMPTY_STRING);
  }
}
