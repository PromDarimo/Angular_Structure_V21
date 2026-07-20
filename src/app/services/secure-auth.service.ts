/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable } from '@angular/core';
import { size } from 'lodash-es';
import { EMPTY_STRING } from '../models/main';

const PWD_LENGTH = 8;

@Injectable()
export class SecureAuthService {
  getAuthHeaders(): any {
    // const { date, standardKey, secureUser, securePassword } = this.authSecureData$.getValue();
    // const reqTime = this.encrypt(date, standardKey);
    const reqTime = EMPTY_STRING;
    const secureUser = EMPTY_STRING;
    const securePassword = EMPTY_STRING;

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

  private _getReqHash({ reqTime, secureUser, securePassword }: any): string {
    const hashValue = `${reqTime}${secureUser}${securePassword}`;
    const hashSize = size(hashValue);
    // return getSecureSha256(`${hashValue}${hashSize}`);
    return `${hashValue}${hashSize}`;
  }
}
