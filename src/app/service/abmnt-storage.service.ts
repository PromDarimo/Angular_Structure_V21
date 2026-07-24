import { Injectable } from '@angular/core';
import { filter } from 'lodash-es';

const LINUX_PINNED_STORAGE_KEY = 'linux-pinned-top-row-data';
const REST_API_PINNED_STORAGE_KEY = 'rest-api-pinned-top-row-data';

@Injectable()
export class AbmntStorageService {
  savePinnedData(pinnedTopRowData: any, isLinux: boolean) {
    isLinux ? this._saveLinuxPinned(pinnedTopRowData) : this._saveApiPinned(pinnedTopRowData);
  }

  loadPinnedData(isLinux: boolean) {
    return isLinux ? this._getPinnedLinux() : this._getPinnedApi();
  }

  private _saveLinuxPinned(pinnedTopRowData: any) {
    const _linuxRows = filter(pinnedTopRowData, (row: any) => row.projectName) || [];
    localStorage.setItem(LINUX_PINNED_STORAGE_KEY, JSON.stringify(_linuxRows));
  }

  private _saveApiPinned(pinnedTopRowData: any) {
    const _restApiRows = filter(pinnedTopRowData, (row: any) => row.siteName) || [];
    localStorage.setItem(REST_API_PINNED_STORAGE_KEY, JSON.stringify(_restApiRows));
  }

  private _getPinnedLinux() {
    const storedLinux = localStorage.getItem(LINUX_PINNED_STORAGE_KEY);

    return storedLinux ? JSON.parse(storedLinux) : [];
  }

  private _getPinnedApi() {
    const storedRestApi = localStorage.getItem(REST_API_PINNED_STORAGE_KEY);

    return storedRestApi ? JSON.parse(storedRestApi) : [];
  }
}
