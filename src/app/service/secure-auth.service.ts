import { Injectable } from '@angular/core';
import { size, toUpper, truncate } from 'lodash-es';
import moment from 'moment';
import { BehaviorSubject } from 'rxjs';
import { getDateTimeFormat, getSecureSha256, nvl } from '../common/helper';
import { IAbmntAuthSecureData, IAbmntGetReqHashParams, IAbmntGetSecurePasswordParams, IAbmntLoginForm } from '../models/authentication';
import { EMPTY_STRING } from '../models/main';
import { AbmntSecureKeyService } from './secure-key';
import { AbmntTokenStorageService } from './token-storage.service';

const DEFAULT_AUTH_SECURE_DATA: IAbmntAuthSecureData = {
  date: EMPTY_STRING,
  standardKey: EMPTY_STRING,
  jsEncryptKey: EMPTY_STRING,
  username: EMPTY_STRING,
  secureUser: EMPTY_STRING,
  securePassword: EMPTY_STRING
};

const PWD_LENGTH = 8;

@Injectable()
export class AbmntSecureAuthService extends AbmntSecureKeyService {
  authSecureData$: BehaviorSubject<IAbmntAuthSecureData> = new BehaviorSubject<IAbmntAuthSecureData>(DEFAULT_AUTH_SECURE_DATA);

  constructor(private readonly _tokenService: AbmntTokenStorageService) {
    super();
  }

  getLoginParams({ username, password }: IAbmntLoginForm): IAbmntLoginForm {
    const _username = toUpper(username);
    const _format = getDateTimeFormat();
    const _currentDate = moment();
    const _date = _currentDate.format(_format);

    // generate keys for encryption
    const _standardKey = this.getSecureKey(_currentDate, 16);
    const _jsEncryptKey = this.getJsEncryptKey(_currentDate);

    // encrypt user&password
    const secureUser = this.encrypt(_username, _jsEncryptKey);
    const securePassword = this._getSecurePassword({
      standardkey: _standardKey,
      jsEncryptKey: _jsEncryptKey,
      password
    });

    this._setAuthSecureData({
      date: _date,
      standardKey: _standardKey,
      jsEncryptKey: _jsEncryptKey,
      username: _username,
      secureUser,
      securePassword
    });

    return {
      username: secureUser,
      password: securePassword
    };
  }

  getAuthHeaders(): any {
    const { date, standardKey, secureUser, securePassword } = this.authSecureData$.getValue();

    // encrypt and set ReqTime
    const reqTime = this.encrypt(date, standardKey);

    // encrypt and set ReqHash
    const reqHash = this._getReqHash({
      reqTime,
      secureUser,
      securePassword
    });

    return {
      ReqTime: reqTime,
      ReqHash: reqHash
    };
  }

  getEncryptReqTime() {
    const _currentDate = moment();
    const _format = getDateTimeFormat();
    const _date = _currentDate.format(_format);
    const _standardKey = this.getSecureKey(_currentDate, 16);
    const _reqTime = this.encrypt(_date, _standardKey);

    return getSecureSha256(_reqTime);
  }

  /**
   * This function will return the hashed sha256 for `ReqHash`
   *
   * @param params - IAmGetHashParams
   * @returns hashed sha256 of `hash` and its own size
   */
  private _getReqHash({ reqTime, secureUser, securePassword }: IAbmntGetReqHashParams): string {
    const hashValue = `${reqTime}${secureUser}${securePassword}`;
    const hashSize = size(hashValue);
    return getSecureSha256(`${hashValue}${hashSize}`);
  }

  private _setAuthSecureData(value: any) {
    this.authSecureData$.next(value);
  }

  private _getSecurePassword({ standardkey, jsEncryptKey, password }: IAbmntGetSecurePasswordParams): string {
    const _shortStandardKey = truncate(standardkey, { length: PWD_LENGTH, omission: EMPTY_STRING });
    const _shortJSKey = nvl(jsEncryptKey, EMPTY_STRING).substr(PWD_LENGTH, PWD_LENGTH);
    const _pwdKey = `${_shortStandardKey}${_shortJSKey}`;
    return this.encrypt(password, _pwdKey);
  }
}
