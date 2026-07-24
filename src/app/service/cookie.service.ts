import { Injectable } from '@angular/core';
import { toNumber, toUpper } from 'lodash-es';
import { CookieOptions, CookieService } from 'ngx-cookie';
import { nvl } from '../common/helper';
import { IAbmntSecureCookie, INTERVAL_COOKIE, LINUX_SERVER_COOKIE, REST_API_SERVER_COOKIE, THEME_COOKIE, USER_COOKIE, USER_ROLE_COOKIE } from '../models/cookie';
import { EMPTY_STRING } from '../models/main';

const cookieOption: CookieOptions = { sameSite: 'none', secure: true };

@Injectable()
export class AbmntCookieService {
  constructor(private readonly _cookieService: CookieService) {}

  /**
   * update: user, secure
   */
  updateUserAndSecure(username: string, secure: IAbmntSecureCookie) {
    this.setUser(username);
    this.setSecure(secure);
  }

  setThemeCookie(value: string) {
    return this._cookieService.put(THEME_COOKIE, value, cookieOption);
  }

  setSelectedIntervalCookie(value: string) {
    this._cookieService.put(INTERVAL_COOKIE, value, cookieOption);
  }

  setSelectedLinuxServerCookie(value: any) {
    this._cookieService.put(LINUX_SERVER_COOKIE, value, cookieOption);
  }

  setSelectedRestApiServerCookie(value: any) {
    this._cookieService.put(REST_API_SERVER_COOKIE, value, cookieOption);
  }

  setRole(value: any) {
    this._cookieService.put(USER_ROLE_COOKIE, value, cookieOption);
  }

  getUser(): string {
    return this._getCookie(USER_COOKIE);
  }

  getRole(): string {
    return this._getCookie(USER_ROLE_COOKIE);
  }

  getInterval(): number {
    return toNumber(this._getCookie(INTERVAL_COOKIE));
  }

  setUser(value: string) {
    this._cookieService.put(USER_COOKIE, toUpper(value), cookieOption);
  }

  getLinuxServer() {
    return this._getCookie(LINUX_SERVER_COOKIE);
  }

  getRestApiServer() {
    return this._getCookie(REST_API_SERVER_COOKIE);
  }

  getTheme(): string {
    return this._getCookie(THEME_COOKIE);
  }


  removeAll() {
    this._cookieService.removeAll();
  }

  setSecure({ name, value }: IAbmntSecureCookie) {
    this._cookieService.put(name, value, cookieOption);
  }

  getSecure(key: string): string {
    return this._getCookie(key);
  }

  setReqRef(name: string, value: string) {
    this._cookieService.put(name, value, { ...cookieOption, storeUnencoded: true });
  }

  private _getCookie(key: string): string {
    return nvl(this._cookieService.get(key), EMPTY_STRING);
  }
}
