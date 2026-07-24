import { Injectable } from '@angular/core';
import { isEmpty } from 'lodash-es';
import { APP_NAME_KEY, TOKEN_KEY } from '../models/authentication';
import { EMPTY_STRING } from '../models/main';
import { AbmntCookieService } from './cookie.service';

@Injectable()
export class AbmntTokenStorageService {
  constructor(private readonly _cookieService: AbmntCookieService){}

  getAppName(): string {
    return window.sessionStorage.getItem(APP_NAME_KEY) || EMPTY_STRING;
  }

  getToken(): string | null {
    return window.sessionStorage.getItem(TOKEN_KEY);
  }

  saveToken(token: string): void {
    if (!isEmpty(token)) {
      window.sessionStorage.removeItem(TOKEN_KEY);
      window.sessionStorage.setItem(TOKEN_KEY, token);
    }
  }

  signOut() {
    const _theme = this._cookieService.getTheme();
    window.sessionStorage.clear();
    this._cookieService.removeAll();
    this._cookieService.setThemeCookie(_theme);
  }
}
