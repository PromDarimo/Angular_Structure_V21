import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { FILTER_PRESET_PATH, LOGIN_INFO_PATH } from '../models/main';

@Injectable()
export class AbmntStaticService {
  private readonly _http = inject(HttpClient);

  fetchPresetFilter() {
    return this._http.get(FILTER_PRESET_PATH, {});
  }

  fetchLoginInfo() {
    return this._http.get(LOGIN_INFO_PATH, {});
  }
}
