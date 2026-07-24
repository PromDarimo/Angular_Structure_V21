import { Component, EventEmitter, Input, OnChanges, OnDestroy, Output, SimpleChanges } from '@angular/core';
import { concat, isEmpty, isEqual, map } from 'lodash-es';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { DestroyObservable } from '../../common/destroy-observable';
import { resetRowNumbers, singleRow } from '../../common/grid-helper';
import { seenRowNumber } from '../../common/helper';
import { colDefRestApi, IAbmntscreen, IRestApi, VIEW_BUTTON } from '../../models/grid';
import { MONITORING_SWITCH_SITE } from '../../models/main';
import { AbmntCookieService } from '../../service/cookie.service';
import { AbmntIntervalService } from '../../service/interval.service';
import { AbmntMonitoringService } from '../../service/monitoring.service';
import { AbmntActionCellRendererComponent } from '../grid/actions/abmnt-grid-action.component';

@Component({
  selector: 'abmnt-rest-api',
  standalone: false,
  templateUrl: './abmnt-rest-api.component.html',
  styleUrl: './abmnt-rest-api.component.scss'
})
export class AbmntRestApiComponent extends DestroyObservable implements OnChanges, OnDestroy {
  @Input() restApiurl!: string;
  @Input() interval!: number;
  @Input() rowData: Array<IRestApi> = [];

  @Output() searchFilterInput = new EventEmitter();

  colDefs = colDefRestApi;
  viewlogBtn!: Array<IAbmntscreen>;

  private _actionFields: any;
  private _interval!: any;
  private _sub$!: Subscription;

  constructor(
    private readonly _monitorService: AbmntMonitoringService,
    private readonly _cookieService: AbmntCookieService,
    private readonly _intervalService: AbmntIntervalService
  ) {
    super();
    this._getColumnDef();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['rowData'] ) {
      !isEmpty(this.rowData) && this._afterFetchRestApiList(this.rowData);
    }

    if (changes['restApiurl'] && !isEmpty(this.restApiurl) || changes['interval'] && this.interval > 0) {
      // clear old interval before trigger new one
      this._resetProgress();
    }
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

  private _loadIntervalRequest() {
    this._interval = setInterval(() => this._fetchRestApiList(), this.interval);
    this._intervalService.setIntervalId(MONITORING_SWITCH_SITE.REST_API, this._interval);
  }

  private _fetchRestApiList() {
    this._sub$ && this._sub$?.unsubscribe();
    this._intervalService.setIsIUpdate(false);
    this._sub$ = this._monitorService
      .fetchRestApiLists(this.restApiurl)
      .pipe(filter(res => !isEmpty(res)))
      .subscribe((res: Array<IRestApi>) => this._afterFetchRestApiList(res));
  }

  private _afterFetchRestApiList(res: Array<IRestApi>) {
    this.rowData = res;
    resetRowNumbers();
    const _updated = this._onSeenRowNumber(res);
    // Update only if changed to avoid flash refresh
    !isEqual(this.rowData, _updated) && (this.rowData = _updated);
    this._intervalService.setIsIUpdate(true);
    setTimeout(() => this._sub$?.unsubscribe());
  }

  private _onSeenRowNumber(data: Array<IRestApi>) {
    return map(seenRowNumber(data), (row: any) => ({
      ...row,
      url: this.restApiurl
    }));
  }

  private _initialBaseFields() {
    this.viewlogBtn = VIEW_BUTTON;
    this._actionFields = [
      {
        field: 'log',
        headerName: 'View Log',
        headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
        cellClass: [
          'locked-col',
          'suppress-movable-col',
          'abmnt__ag_cell_align_center',
          'abmnt__ag_span_cell',
          'abmnt__ag_first_cell_font',
          'abmnt_view_log_btn'
        ],
        cellRenderer: AbmntActionCellRendererComponent,
        cellRendererParams: {
          actionBtns: this.viewlogBtn
        },
        cellStyle: singleRow,
        minWidth: 100,
        maxWidth: 120,
        flex: 1,
        lockPinned: true,
        lockPosition: 'right',
        suppressMovable: true
      }
    ];
  }

  private _insertViewLogField(columnDefs: any) {
    return concat(columnDefs, this._actionFields);
  }

  private _getColumnDef() {
    this._initialBaseFields();
    this.colDefs = this._insertViewLogField(this.colDefs);
  }
}
