import * as CryptoJS from 'crypto-js';
import { first, isEmpty, last, split, toInteger, toString as toStrings } from 'lodash-es';
import moment, { Moment } from 'moment';
import { getKeyCharater, nvl } from '../common/helper';
import { EMPTY_STRING, SLASH_SYSMBL, SPACE_SYSMBL } from '../models/main';

const KEY_SIZE_LENGTH = 16;

export class AbmntSecureKeyService {
  hashEncryptKey!: string;

  constructor() {
    this.hashEncryptKey = this.getSecureKey(moment(), 16);
  }

  /*
   * Function Generate Secure Key
   * 10 Characters for App request else 8 for Database request Hash Validation
   */
  getSecureKey(date: Moment, length = 8): string {
    const _date = date.format('YYYY/ddd/MMM/DD/MM');
    const [_year, _day, _month, _dayNum, _monNum] = split(_date, SLASH_SYSMBL);
    const _yearCharater = `${first(_year)}${last(_year)}`;
    const year = getKeyCharater(_yearCharater, true);
    const day = getKeyCharater(_day);
    const month = getKeyCharater(_month);
    const lastDigit = getKeyCharater(last(_dayNum), true);

    switch (length) {
      case 10:
        return `${month}${lastDigit}${year}${day}${getKeyCharater()}`;
      case 16:
        const firstDigit = getKeyCharater(first(_dayNum), true);
        const middle = this._getMiddleCharacter(_monNum, _dayNum);

        return `${month}${lastDigit}${year}${middle}${day}${firstDigit}`;
      default:
        return `${lastDigit}${day}${year}${month}`;
    }
  }

  getJsEncryptKey(date: Moment): string {
    const _date = date.format('YYYY/ddd/MMM/DD/MM/HH/mm/ss');
    const [_year, _day, _month, _dayNum, _monNum, _hour, _minute, _second] = split(_date, SLASH_SYSMBL);

    const _yearCharater = `${first(_year)}${last(_year)}`;
    const year = getKeyCharater(_yearCharater, true);
    const month = getKeyCharater(_monNum);
    const day = getKeyCharater(_dayNum);
    const hour = getKeyCharater(_hour);
    const second = getKeyCharater(_second);
    const minute = getKeyCharater(_minute);
    const lastDigit = `${getKeyCharater(_month)}${getKeyCharater(_day)}`;

    return `${second}${day}${lastDigit}${month}${hour}${year}${minute}`;
  }

  encrypt(data: any, key = EMPTY_STRING, iv = EMPTY_STRING): string {
    data = nvl(data, SPACE_SYSMBL);
    data = CryptoJS.enc.Utf8.parse(data);

    const _key = CryptoJS.enc.Utf8.parse(key);

    let _iv = _key;
    if (!isEmpty(iv)) {
      _iv = CryptoJS.enc.Utf8.parse(iv);
    }

    const encrypted = CryptoJS.AES.encrypt(data, _key, {
      keySize: KEY_SIZE_LENGTH,
      iv: _iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });

    return encrypted.toString();
  }

  private _getMiddleCharacter(nMonth: string, nDay: string) {
    const _intMonth = toInteger(nMonth);
    const keyMon = getKeyCharater(nMonth);
    const keyDay = getKeyCharater(nDay);
    const keyMonInt = getKeyCharater(toStrings(_intMonth));

    return `${keyMon}${keyDay}${keyMonInt}`;
  }
}
