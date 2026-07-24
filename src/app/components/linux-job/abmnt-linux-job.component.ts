import {
  Component,
  ElementRef,
  EventEmitter,
  inject,
  Input,
  OnDestroy,
  Output,
  ViewChild
} from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import type { ColDef } from 'ag-grid-community';
import { concat, drop, find, first, includes, isEmpty, isEqual, map, reject } from 'lodash-es';
import { Subscription } from 'rxjs';
import { filter, takeUntil } from 'rxjs/operators';
import { DestroyObservable } from '../../common/destroy-observable';
import { resetRowNumbers, singleRow } from '../../common/grid-helper';
import { nvl, seenRowNumber } from '../../common/helper';
import {
  ACTION_BUTTON,
  colDefLinuxJob,
  IAbmntscreen,
  ILinuxJob,
  MONITOR_ACTION_TYPE,
  MONITOR_STATUS,
  MONITOR_UPDATE_INTERVAL_TYPE,
  VIEW_BUTTON
} from '../../models/grid';
import { EMPTY_STRING, MONITORING_SWITCH_SITE } from '../../models/main';
import { AbmntCookieService } from '../../service/cookie.service';
import { AbmntIntervalService } from '../../service/interval.service';
import { AbmntMonitoringService } from '../../service/monitoring.service';
import { AbmntActionCellRendererComponent } from '../grid/actions/abmnt-grid-action.component';
import { AbmntUpdateJobComponent } from '../update-job/abmnt-update-job.component';

@Component({
  selector: 'abmnt-linux-job',
  standalone: false,
  templateUrl: './abmnt-linux-job.component.html',
  styleUrls: ['./abmnt-linux-job.component.scss', '../grid/abmnt-grid.component.scss']
})
export class AbmntLinuxJobComponent extends DestroyObservable implements OnDestroy {
  @ViewChild('menuTrigger', { read: ElementRef }) menuTriggerElement!: ElementRef;
  @ViewChild('menuTrigger') menuTrigger!: MatMenuTrigger;

  @Input() requestUrl!: string;
  @Input() interval!: number;
  @Input() rowData: Array<ILinuxJob> = [];
  @Input() isRefresh!: boolean;

  @Output() searchFilterInput = new EventEmitter();

  colDefs = colDefLinuxJob;
  viewlogBtn!: Array<IAbmntscreen>;
  actionBtns!: Array<IAbmntscreen>;
  updateJobBtns: any;

  private _actionFields: any;
  private _interval!: any;
  private _sub$!: Subscription;

  private readonly _monitorService = inject(AbmntMonitoringService);
  private readonly _cookieService = inject(AbmntCookieService);
  private readonly _intervalService = inject(AbmntIntervalService);
  
  constructor() {
    super();
    this._getColumnDef();
    this._fetchJobList();
  }

  override ngOnDestroy() {
    clearInterval(this._interval);
    this._onDestroy$.next();
    this._onDestroy$.complete();
  }

  searchGirdFilter(event: any) {
    this.searchFilterInput.emit(event);
  }

  private _resetProgress() {
    clearInterval(this._interval);
    isEmpty(this.interval) && (this.interval = this._cookieService.getInterval());
    this.interval > 0 && this._loadIntervalRequest();
  }

  onUpdateIntervalProject(params: any) {
    const _data = this._getConfirmation(params);
    const _ref = this._monitorService.openActionComponent(AbmntUpdateJobComponent, _data);
    const _sub$ = _ref
      .afterClosed()
      .pipe(filter(res => !isEmpty(res)))
      .subscribe((isUpdated: any) => {
        isUpdated && this._fetchJobList();
        setTimeout(() => _sub$.unsubscribe());
      });
  }

  private _getConfirmation(params: any) {
    const { intervalCheck, projectName } = nvl(params, EMPTY_STRING);
    const type = intervalCheck ? MONITOR_STATUS.ENABLE : MONITOR_STATUS.DISABLE;
    const actionTitle = intervalCheck ? MONITOR_STATUS.DISABLE : MONITOR_STATUS.ENABLE;

    return {
      data: params,
      title: 'Confirmation',
      type,
      content: `Are you sure you want to ${ actionTitle } Interval Check for <b>${ projectName }</b>?`,
      allowRenderHTML: true,
      isIntervalCheck: true,
      updateType: MONITOR_UPDATE_INTERVAL_TYPE.PROJECT
    };
  }

  /**
   * fetch linux lists
   */
  private _fetchJobList() {
    this._sub$ && this._sub$?.unsubscribe();
    this._intervalService.setIsIUpdate(false);
    this._sub$ = this._monitorService
      .fetchLinuxLists(this.requestUrl)
      .pipe(filter(res => !isEmpty(res)))
      .subscribe((res: Array<ILinuxJob>) => this._afterFetchJobList(res));
  }

  private _afterFetchJobList(res: Array<ILinuxJob>) {
    resetRowNumbers();
    const _updated = this._onSeenRowNumber(res);
    // split linux job by hidden type
    this._splitRowDataByHiddenType(_updated);
    // update that interval
    this._intervalService.setIsIUpdate(true);
    setTimeout(() => this._sub$?.unsubscribe());
  }

  private _onSeenRowNumber(data: Array<ILinuxJob>) {
    return map(seenRowNumber(data), (row: any) => ({
      ...row,
      url: this.requestUrl
    }));
  }
  /**
   * we get all linux job, but some job are hidden
   * So, we need to split hidden job and unhidden job for display on UI
   */
  private _splitRowDataByHiddenType(data: Array<ILinuxJob>) {
    this._intervalService.hiddenType$
      .pipe(takeUntil(this._onDestroy$))
      .subscribe((res) => {
        const _dataHidden = reject(data, { hidden: false });
        const _dataUnhidden = reject(data, { hidden: true });

        if (res === MONITOR_ACTION_TYPE.UNHIDDEN) {
          // Update when current data and new data is not the same to prevent flash refresh
          !isEqual(this.rowData, _dataUnhidden) && (this.rowData = _dataUnhidden);
        } else {
          // Update when current data and new data is not the same to prevent flash refresh
          !isEqual(this.rowData, _dataHidden) && (this.rowData = _dataHidden);
        }
      })
  }

  private _initialBaseFields() {
    this.viewlogBtn = VIEW_BUTTON;
    this.actionBtns = ACTION_BUTTON;
    const _userRole = this._cookieService.getRole();
    const _isSuperUser = _userRole === 'true';
    this._actionFields = [
      {
        field: 'logs',
        headerName: 'Logs',
        headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
        cellClass: ['locked-col', 'suppress-movable-col', 'abmnt__ag_cell_align_center', 'abmnt_view_log_btn'],
        cellRenderer: AbmntActionCellRendererComponent,
        cellRendererParams: {
          actionBtns: this.viewlogBtn
        },
        cellStyle: (params: any) =>
          singleRow(params, {
            'border-left': 'none'
          }),
        minWidth: 80,
        maxWidth: 100,
        flex: 1,
        lockPosition: 'right',
        lockPinned: true,
        suppressMovable: true
      }
    ];

    this._getActionColumns();
  }

  private _getActionColumns() {
    const _actionBtn = [
      {
        field: 'actions',
        headerName: 'Actions',
        headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
        cellClass: ['locked-col', 'suppress-movable-col', 'abmnt__ag_cell_align_center', 'abmnt__grid_action_btn'],
        cellRenderer: AbmntActionCellRendererComponent,
        cellRendererParams: (params: any) => {
          let buttons = [...this.actionBtns]; // clone the array of action buttons
          let _firstBtn = first(buttons) as IAbmntscreen; // interval check btn
          const _restBtn = drop(buttons, 1);
          const _btnName = params.data?.intervalCheck ? 'Disable' : 'Enable';
          _firstBtn = { ..._firstBtn, name: _btnName };

          buttons = concat(_firstBtn, _restBtn);

          return {
            actionBtns: buttons,
            // after do action on action's column
            onActionPerformed: this.afterCellActionPerformed.bind(this)
          };
        },
        cellStyle: singleRow,
        minWidth: 175,
        maxWidth: 175,
        flex: 1,
        lockPosition: 'right',
        lockPinned: true,
        suppressMovable: true
      }
    ];

    this._actionFields = concat(this._actionFields, _actionBtn);
  }

  private afterCellActionPerformed(actionType: any) {
    // ignore viewlog and expand action for refresh after performed action
    if (!includes([MONITOR_ACTION_TYPE.VIEWLOG, MONITOR_ACTION_TYPE.EXPAND], actionType)) {
      this._fetchJobList();
    }
  }

  private _loadIntervalRequest() {
    if (this.interval > 0) {
      this._interval = setInterval(() => this._fetchJobList(), this.interval);
      this._intervalService.setIntervalId(MONITORING_SWITCH_SITE.LINUX_JOB, this._interval);
    }
  }

  private _insertViewLogField(columnDefs: ColDef[]): ColDef[] {
    this._setupColumnIntervalCheck();
    return concat(columnDefs, this._actionFields);
  }

  private _setupColumnIntervalCheck() {
    const _userRole = this._cookieService.getRole();
    const _isSuperUser = _userRole === 'true';
    const _gridContainer = document.body;

    if (_isSuperUser) {
      _gridContainer.classList.add('hover-enabled');
      _gridContainer.classList.remove('hover-disabled');

      const _intervalCheckColumn = find(this.colDefs, ['field', 'projectName']);
      if (!isEmpty(_intervalCheckColumn)) {
        _intervalCheckColumn.onCellClicked = (params: any) => {
          const _clickedElement = params.event.target;
          const _isIconClicked =
            _clickedElement.closest('.abmnt__project_icon') ||
            _clickedElement.classList.contains('abmnt__project_icon') ||
            _clickedElement.classList.contains('abmnt__ag_action');
          if (_isIconClicked) {
            this._setPositionMatMenu(params);
            this.menuTrigger?.openMenu();
          }
        };
      }
    } else {
      _gridContainer.classList.add('hover-disabled');
      _gridContainer.classList.remove('hover-enabled');
    }
  }

  private _setPositionMatMenu(params: any) {
    const { event, data } = params;
    const { clientX, clientY } = event;
    this.updateJobBtns = { ...data, ...this._getButtonConfig(data.intervalCheck) };
    const _triggerEl = this.menuTriggerElement.nativeElement;
    _triggerEl.style.cssText = `
      position: fixed;
      left: ${clientX}px;
      top: ${clientY}px;
      z-index: 1000;
      display: block;
    `;
  }

  private _getButtonConfig(intervalCheck: boolean) {
    return intervalCheck
      ? {
          actionType: MONITOR_STATUS.DISABLE,
          actionName: 'Disable Interval Check?',
          tooltip: 'Disable Interval Check Project'
        }
      : {
          actionType: MONITOR_STATUS.ENABLE,
          actionName: 'Enable Interval Check?',
          tooltip: 'Enable Interval Check Project'
        };
  }

  private _getColumnDef() {
    this._initialBaseFields();
    this.colDefs = this._insertViewLogField(this.colDefs);
  }
}
