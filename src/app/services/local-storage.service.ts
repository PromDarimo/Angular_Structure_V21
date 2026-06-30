import { Injectable } from '@angular/core';

const LOCAL_DATA = 'local-data';

@Injectable()
export class AppStorageService {

  /**
   *
   * @param key string
   * @param data any
   */
  saveItem(key: string, data: any) {
    this._setItem(key, data);
  }

  /**
   *
   * @param key string
   */
  getItem(key: string) {
    this._getItem(key);
  }

  /**
   *
   * @param key string
   * @param data any
   */
  private _setItem(key: string, data: any) {
    localStorage.setItem(key, data);
  }

  /**
   *
   * @param key string
   */
  private _getItem(key: string) {
    return localStorage.getItem(key); // if not work use JSON.parse(key)
  }
}

