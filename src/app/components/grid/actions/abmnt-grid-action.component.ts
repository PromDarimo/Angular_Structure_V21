/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable unused-imports/no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, inject, Output, ViewChild } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatMenu, MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import type { ICellRendererAngularComp } from 'ag-grid-angular';
import type { ICellRendererParams } from 'ag-grid-community';
import { includes, isEmpty, isEqual } from 'lodash-es';
import { takeUntil } from 'rxjs';
import { DestroyObservable } from '../../../common/destroy-observable';
import { nvl } from '../../../common/helper';
import { IAbmntscreen, MONITOR_ACTION_TYPE, MONITOR_STATUS, MONITOR_UPDATE_INTERVAL_TYPE } from '../../../models/grid';
import { EMPTY_STRING } from '../../../models/main';
import { AbmntSharedPipeModule } from '../../../pipe/share-pipe.module';
import { AbmntIntervalService } from '../../../service/interval.service';
import { AbmntMonitoringService } from '../../../service/monitoring.service';
import { AbmntModifyJobComponent } from '../../modify-job/abmnt-modify-job.component';
import { AbmntUpdateJobComponent } from '../../update-job/abmnt-update-job.component';
import { AbmntViewlogJobComponent } from '../../viewlog-job/abmnt-viewlog-job.component';

@Component({
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './abmnt-grid-action.component.html',
  styleUrl: './abmnt-grid-action.component.scss',
  imports: [CommonModule, MatTooltipModule, AbmntSharedPipeModule, MatButton, MatMenuModule]
})
export class AbmntActionCellRendererComponent extends DestroyObservable implements ICellRendererAngularComp {
  @ViewChild('menu', { static: false }) menu!: MatMenu;

  @Output() actionPerformed = new EventEmitter<any>();

  actionBtns!: Array<IAbmntscreen>;
  updateJobBtns!: Array<any>;
  isHiddenJob!: boolean;

  private _params!: ICellRendererParams;

  private readonly _monitoringService = inject(AbmntMonitoringService);
  private readonly _intervalService = inject(AbmntIntervalService);
  
  constructor() {
    super();
    this._getHiddenType();
  }

  agInit(params: any): void {
    this._params = params;
    this._setActionButton(params);
    isEmpty(params?.onActionPerformed) && this.actionPerformed.subscribe(event => params.onActionPerformed(event));
  }

  refresh(params: ICellRendererParams) {
    return true;
  }

  getToolTip({ type, name }: any): string {
    switch (type) {
      case MONITOR_ACTION_TYPE.INTERVAL_CHECK:
        return this._params.data?.intervalCheck ? 'Disable Interval Check' : 'Enable Interval Check';
      case MONITOR_ACTION_TYPE.THREEDOT:
        return 'More actions';
      case MONITOR_ACTION_TYPE.EXPAND:
        return EMPTY_STRING;
      default:
        return name;
    }
  }

  onActionClicked(action: any) {
    switch (action.type) {
      case MONITOR_ACTION_TYPE.VIEWLOG:
        this._monitoringService.openActionComponent(AbmntViewlogJobComponent, this._params.data);
        break;
      case MONITOR_ACTION_TYPE.INTERVAL_CHECK:
        this._onUpdateIntervalCheck(action.type, true);
        break;
      case MONITOR_ACTION_TYPE.MODIFY:
        this._onModifyJob(action);
        break;
      case MONITOR_ACTION_TYPE.HIDDEN:
        this._onModifyJob(action);
        break;
      case MONITOR_ACTION_TYPE.UNHIDDEN:
        this._onModifyJob(action);
        break;
      case MONITOR_ACTION_TYPE.EXPAND:
        this._onExpandRow(action);
        break;
      case MONITOR_ACTION_TYPE.THREEDOT:
        this._onThreeDotClick();
        break;
      case MONITOR_ACTION_TYPE.DISABLE:
        this._onUpdateIntervalCheck(action, false);
        break;
      default:
        this._onThreeDotClick();
        break;
    }
  }

  getMenuTrigger(action: any) {
    return action?.name ===  MONITOR_ACTION_TYPE.THREEDOT ? this.menu : null;
  }

  private _onUpdateIntervalCheck(actionType: string, isIntervalCheck: boolean) {
    const { intervalCheck, projectName, name, isRunning } = this._params.data;
    const _actionTitle = isIntervalCheck ? intervalCheck ? MONITOR_STATUS.DISABLE : MONITOR_STATUS.ENABLE : isRunning ? MONITOR_STATUS.DISABLE : MONITOR_STATUS.ENABLE;
    const _isIntervalCheck = isIntervalCheck ? 'Interval Check' : EMPTY_STRING;
    const _content = `Are you sure you want to ${_actionTitle} ${_isIntervalCheck} on <b>${name}</b> in <b>${projectName}</b>?`;
    const _data = {
      data: this._params.data,
      title: 'Confirmation',
      type: intervalCheck ? MONITOR_STATUS.ENABLE : MONITOR_STATUS.DISABLE,
      content: _content,
      allowRenderHTML: true,
      isIntervalCheck: isIntervalCheck,
      updateType: isIntervalCheck ? MONITOR_UPDATE_INTERVAL_TYPE.ENDPOINT : EMPTY_STRING
    };

    const _ref = this._monitoringService.openActionComponent(AbmntUpdateJobComponent, _data);
    const _sub$ = _ref.afterClosed()
      .subscribe((res: any) => {
        isEqual(res, true) && this.actionPerformed.emit(actionType);
        setTimeout(() => _sub$.unsubscribe());
      });
  }

  private _onModifyJob(action: any) {
    this._params.data = { ...this._params.data, isModifyJob: true, isActionHidden: action.type === MONITOR_ACTION_TYPE.HIDDEN, isActionUnhidden: action.type === MONITOR_ACTION_TYPE.UNHIDDEN };
    const _ref = this._monitoringService.openActionComponent(AbmntModifyJobComponent, this._params.data);
    const _sub$ = _ref.afterClosed()
      .subscribe((res: any) => {
        isEqual(res, true) && this.actionPerformed.emit(action.type);
        setTimeout(() => _sub$.unsubscribe());
      });
  }

  private _onExpandRow(action: any) {
    const { api, data } = this._params;
    data.isExpand = !data.isExpand;
    action.name = data.isExpand ? 'Collapse' : 'Expand';
    api.refreshCells({
      rowNodes: [this._params.node],
      columns: ['logContent', 'response'],
      force: true
    });
  }

  private _setActionButton({ data, actionBtns }: any) {
    const _isHasMaxLetency = !includes(data?.modifiedDate, 'Max'); 
    this.actionBtns = _isHasMaxLetency ? nvl(actionBtns, EMPTY_STRING) : EMPTY_STRING;
  }

  private _onThreeDotClick() {
    const _name = this._params.data.isRunning ? 'Disable Job' : 'Enable Job';
    const _updateJobBtn = {
      name: _name,
      type: 'disable',
      tooltip: _name
    };
    const _hiddenJobBtn = {
      name: this.isHiddenJob ? 'Hidden Job' : 'Unhidden Job',
      type: this.isHiddenJob ? 'hidden' : 'unhidden',
      tooltip: this.isHiddenJob ? 'Hidden Job' : 'Unhidden Job',
    };

    this.updateJobBtns = [_updateJobBtn, _hiddenJobBtn];
  }

  private _getHiddenType() {
    this._intervalService.hiddenType$
      .pipe(takeUntil(this._onDestroy$))
      .subscribe((res) => { this.isHiddenJob = res === MONITOR_ACTION_TYPE.UNHIDDEN; });
  }
}
