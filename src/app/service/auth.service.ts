import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IAbmntLoginForm, IAbmntResponse, IAbmntTokenStorage } from '../models/authentication';
import { AUTHENTICATE_ENDPOINT } from '../models/endpoints';
import { EMPTY_STRING } from '../models/main';
import { CoreService } from './core.service';
import { AbmntSecureAuthService } from './secure-auth.service';

@Injectable()
export class AuthService {
  private readonly _coreService = inject(CoreService); 
  private readonly _secureAuthService = inject(AbmntSecureAuthService);

  login(data: IAbmntLoginForm): Observable<IAbmntResponse> {
    // const _params = this._secureAuthService.getLoginParams(data);
    return this._coreService.post(EMPTY_STRING, AUTHENTICATE_ENDPOINT, data);
  }

  getData(data: any): IAbmntTokenStorage {
    return {
      token: data.Token,
      secureCookieName: EMPTY_STRING,
      secureCookieValue: EMPTY_STRING
    };
  }

}
