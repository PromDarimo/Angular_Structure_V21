import { CoreService } from './core/core.service';
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LOGIN_INFO_PATH } from '../models/main';

@Injectable()
export class AbmntStaticService {
  private readonly _httpClient = inject(HttpClient);
  private readonly _coreService = inject(CoreService);

  fetchLoginInfo() {
    return this._httpClient.get(LOGIN_INFO_PATH, {});
  }

  fetchMockApiData() {
    return this._coreService.post('https://free.mockerapi.com/mock', 'e745920f-7c49-4206-a76a-93979ca22282', []);
  }
}
