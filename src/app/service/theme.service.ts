import { Injectable } from '@angular/core';
import { fromEvent } from 'rxjs';
import { UI_THEME_TYPE } from '../models/nav-header';
import { AbmntCookieService } from './cookie.service';

@Injectable()
export class ThemeService {
  isStaticScr!: boolean;
  isLightMode!: boolean;

  constructor(private readonly _cookieService: AbmntCookieService) {}

  load() {
    if (document.readyState !== 'loading') {
      this._loadTheme();
    } else {
      const _sub$ = fromEvent(document, 'DOMContentLoaded')
        .subscribe(() => {
          this._loadTheme();
          setTimeout(() => _sub$.unsubscribe());
        });
    }
  }

  setTheme(themeMode: string) {
    this._cookieService.setThemeCookie(themeMode);

    this.isLightMode = themeMode === UI_THEME_TYPE.LIGHT_MODE;
    document.documentElement.className = themeMode;
  }

  private _loadTheme() {
    const _themeMode = this._cookieService.getTheme() || UI_THEME_TYPE.LIGHT_MODE;
    document.documentElement.className = _themeMode;
    this.isLightMode = _themeMode === UI_THEME_TYPE.LIGHT_MODE;
    this.setTheme(_themeMode);
  }
}
