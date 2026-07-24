import { HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import * as CryptoJS from 'crypto-js';
import { camelCase, includes, join, map, reduce, some, toUpper, truncate, union } from 'lodash-es';
import { EMPTY_STRING, INJECTION_COMMAND, SPACE_SYSMBL } from '../models/main';

// For authenticate key generate
const DEFAULT_SECURE_KEY = '_';
const MAP_SYMBOL_SECURE_KEY = {
  '0': '?c',
  '1': '>h',
  '2': '<@',
  '3': '{n',
  '4': '}n',
  '5': '*a',
  '6': '[d',
  '7': ']3',
  '8': '=v',
  '9': ';c',
  '10': 'T!',
  '11': 'e{',
  '12': 't]',
  '_': '$v'
};

const MAP_SECURE_KEY = {
  '00': 'z#',
  '01': '@Z',
  '02': 'cY',
  '03': 'dX',
  '04': 'eW',
  '05': 'fV',
  '06': 'gQ',
  '07': '#P',
  '08': '!0',
  '09': 'jN',
  '10': 'kM',
  '11': 'lL',
  '12': 'mK',
  '13': 'nJ',
  '14': 'oI',
  '15': 'pH',
  '16': 'Qg',
  '17': 'uF',
  '18': 'Ve',
  '19': 'wD',
  '20': 'xC',
  '21': 'Yb',
  '22': 'za',
  '23': '~1',
  '24': '!2',
  '25': '@3',
  '26': '#4',
  '27': '%5',
  '28': '^6',
  '29': '&7',
  '30': '*8',
  '31': '(9',
  '32': 'U$',
  '33': 'K@',
  '34': 'Ha',
  '35': 'd@',
  '36': 'De',
  '37': 'p9',
  '38': 'n7',
  '39': 'M!',
  '40': '4x',
  '41': 'L3',
  '42': 'tW',
  '43': 'St',
  '44': 'R4',
  '45': '=7',
  '46': 'dT',
  '47': 'Yc',
  '48': 'Eb',
  '49': 'j!',
  '50': '7m',
  '51': 'qV',
  '52': '}T',
  '53': 'A;',
  '54': 'W?',
  '55': 'kP',
  '56': 'R*',
  '57': '1@',
  '58': 'X&',
  '59': 'Fx',
  'MON': 'M0',
  'TUE': 'T>',
  'WED': 'W3',
  'THU': 'T#',
  'FRI': 'F!',
  'SAT': 'S^',
  'SUN': 'S<',
  'JAN': 'J@',
  'FEB': 'F3',
  'MAR': 'M@',
  'APR': '@P',
  'MAY': '@Y',
  'JUN': 'Jn',
  'JUL': 'jL',
  'AUG': '@g',
  'SEP': '$P',
  'OCT': '0T',
  'NOV': 'n0',
  'DEC': 'D3',
  '_': ')4'
};

export const httpHeaders = {
  headers: new HttpHeaders({
    'content-type': 'application/json; charset=utf-8'
  })
};

export const getServerErrorMessage = (error: HttpErrorResponse): string => {
  const message = nvl(error?.error?.Message, 'Please contact Application support');

  switch (error.status) {
    case 404:
      return `Not Found: ${error.message}`;
    case 403:
      return `Access Denied: ${error.message}`;
    case 500:
      return message;
    default:
      const msg = message || '500';
      return `Unexpected error: ${msg}`;
  }
};

export const nvl = (inStr: any, ioStr: any): any => {
  try {
    return includes([null, EMPTY_STRING, 'null', undefined, 'undefined'], inStr) ? ioStr : inStr;
  } catch (error) {
    return inStr;
  }
};

export const toCamelCaseHash = (hash: any): any => {
  try {
    return reduce(hash, (obj: any, val: any, key: any) => {
      const _name = camelCase(key);
      obj[_name] = val;
      return obj;
    }, {});
  } catch (ex: any) {
    // eslint-disable-next-line no-console
    console.log(`function [getHash] was throw : ${ex.message}`);
    return hash;
  }
};

export const convertSeconds = (totalSeconds: number) => {
  const _units = [
    { label: 'd', value: 86400 },
    { label: 'h', value: 3600 },
    { label: 'm', value: 60 },
    { label: 's', value: 1 }
  ];

  const result = reduce(_units, (acc: string[], unit) => {
    const _amount = Math.floor(totalSeconds / unit.value);
    totalSeconds %= unit.value;
    if (_amount > 0) { acc.push(`${_amount}${unit.label}`) };
    return acc;
  }, []);

  return join(result, SPACE_SYSMBL);
};

export const getDateTimeFormat = (): string => {
  const _date = new Date();
  const _day = _date.getDay();

  switch (_day) {
    case 1:
      return 'MMDDYYYYHHmmss';
    case 2:
      return 'DDYYYYMMmmssHH';
    case 3:
      return 'YYYYMMDDssmmHH';
    case 4:
      return 'DDMMYYYYmmHHss';
    case 5:
      return 'MMYYYYDDssHHmm';
    case 6:
      return 'DDMMYYYYmmHHss';
    case 0:
      return 'YYYYDDMMHHssmm';
    default:
      return EMPTY_STRING;
  }
};

export const getKeyCharater = (key = DEFAULT_SECURE_KEY, isSymbol = false): string => {
  const _key = toUpper(key);
  const value: any = isSymbol ? MAP_SYMBOL_SECURE_KEY : MAP_SECURE_KEY;
  return nvl(value[_key], value[DEFAULT_SECURE_KEY]);
};

/**
 * @param val: string
 * @param length: number
 * @returns string
 */
export const getSecureSha256 = (val: string, isUpper = true, length = 0): string => {
  try {
    let hash = CryptoJS.SHA256(val).toString();
    if (isUpper) {
      hash = toUpper(hash);
    }

    if (length > 0) {
      return truncate(hash, { length, omission: EMPTY_STRING });
    }

    return hash;
  } catch (error: any) {
    // eslint-disable-next-line no-console
    console.log(`function [getSecure] was throw : ${error.message}`);
    return EMPTY_STRING;
  }
};

export const toSecure = (...params: Array<any>): string => {
  try {
    const _secure = join(params, EMPTY_STRING);
    return getSecureSha256(_secure);
  } catch (error: any) {
    // eslint-disable-next-line no-console
    console.log(`function [toSecure] was throw : ${error.message}`);
    return EMPTY_STRING;
  }
};

// for add row number on grid with dynamic span row 
export const seenRowNumber = (rowData: any) => {
  let _seenProjects: any = [];
  let _currentNumber = 1;
  let _lastRowNum!: number; // To store the last assigned row number
  return map(rowData, (row: any) => {
    const _rowName = nvl(row?.projectName, row?.siteName);
    if (!includes(_seenProjects, _rowName)) {
      _seenProjects = union(_seenProjects, [_rowName]);
      _lastRowNum = _currentNumber;
      _currentNumber++; // Extracted increment operation
    }
    return { ...row, rowNum: _lastRowNum }; // assign the last row number (even for duplicate rows for spanrow in grid)
  });
}

export const customSecurityValidator = (): ValidatorFn => {
  return (control: AbstractControl): ValidationErrors | null => {
    const { value } = control;

    if (!value) {
      return null;
    }

    const _dangerousPatterns = INJECTION_COMMAND;
    const hasViolation = some(_dangerousPatterns, (pattern: any) => pattern.test(value));

    return hasViolation ? { 'securityViolation': { value } } : null;
  };
}

export const isInjectionInput = (value: string): boolean => {
  if (!value) {
    return false;
  }

  return some(INJECTION_COMMAND, (pattern) => pattern.test(value));
};
