/* eslint-disable unused-imports/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { camelCase, includes, join, reduce, some } from 'lodash-es';
import { EMPTY_STRING, INJECTION_COMMAND, SPACE } from '../models/main';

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
      return `Unexpected error: ${message || 500 }`;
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
    return reduce(
      hash,
      (obj: any, val: any, key: any) => {
        const _name = camelCase(key);
        obj[_name] = val;
        return obj;
      },
      {}
    );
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

  const result = reduce(
    _units,
    (acc: string[], unit: any) => {
      const _amount = Math.floor(totalSeconds / unit.value);
      totalSeconds %= unit.value;
      if (_amount > 0) {
        acc.push(`${_amount}${unit.label}`);
      }
      return acc;
    },
    []
  );

  return join(result, SPACE);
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

// for input prevent injection
export const customSecurityValidator = (): ValidatorFn => {
  return (control: AbstractControl): ValidationErrors | null => {
    const { value } = control;

    if (!value) {
      return null;
    }

    const _dangerousPatterns = INJECTION_COMMAND;
    const hasViolation = some(_dangerousPatterns, (pattern: any) => pattern.test(value));

    return hasViolation ? { securityViolation: { value } } : null;
  };
};

export const isInjectionInput = (value: string): boolean => {
  if (!value) {
    return false;
  }

  return some(INJECTION_COMMAND, (pattern: any) => pattern.test(value));
};
