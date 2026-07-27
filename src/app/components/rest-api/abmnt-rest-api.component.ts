import { Component, EventEmitter, inject, Input, OnDestroy, Output } from '@angular/core';
import { concat, isEmpty, map } from 'lodash-es';
import { filter } from 'rxjs/operators';
import { DestroyObservable } from '../../common/destroy-observable';
import { resetRowNumbers, singleRow } from '../../common/grid-helper';
import { seenRowNumber } from '../../common/helper';
import { colDefRestApi, IAbmntscreen, IRestApi, VIEW_BUTTON } from '../../models/grid';
import { AbmntIntervalService } from '../../service/interval.service';
import { AbmntMonitoringService } from '../../service/monitoring.service';
import { AbmntActionCellRendererComponent } from '../grid/actions/abmnt-grid-action.component';

@Component({
  selector: 'abmnt-rest-api',
  standalone: false,
  templateUrl: './abmnt-rest-api.component.html',
  styleUrl: './abmnt-rest-api.component.scss'
})
export class AbmntRestApiComponent extends DestroyObservable implements OnDestroy {
  @Input() restApiurl!: string;
  @Input() interval!: number;
  @Input() rowData: Array<IRestApi> = [];

  @Output() searchFilterInput = new EventEmitter();

  colDefs = colDefRestApi;
  viewlogBtn!: Array<IAbmntscreen>;

  private _actionFields: any;

  private readonly _monitorService = inject(AbmntMonitoringService);
  private readonly _intervalService = inject(AbmntIntervalService);
  
  constructor() {
    super();
    this._getColumnDef();
    this._fetchRestApiList();
    console.log(this.colDefs);
    console.log(this.rowData)
  }

  searchGirdFilter(event: any) {
    this.searchFilterInput.emit(event);
  }

  private _fetchRestApiList() {
    this._monitorService
      .fetchRestApiLists(this.restApiurl)
      .pipe(filter(res => !isEmpty(res)))
      .subscribe((res: Array<IRestApi>) => this._afterFetchRestApiList(res));
  }

  private _afterFetchRestApiList(res: Array<IRestApi>) {
    console.log(res);
    resetRowNumbers();
    this._onSeenRowNumber(res);
    this.rowData = res;
    console.log(this.rowData)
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
