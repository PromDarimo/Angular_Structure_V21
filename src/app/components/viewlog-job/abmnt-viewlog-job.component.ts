import { AnimationEvent } from '@angular/animations';
import { AfterViewInit, Component, ElementRef, Inject, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { GridApi } from 'ag-grid-community';
import { concat, first, flatMap, forEach, isEmpty, last, maxBy, size, toString } from 'lodash-es';
import moment from 'moment';
import { NgxSpinnerService } from 'ngx-spinner';
import { filter, finalize } from 'rxjs';
import { HIDE, shortScaleAnimation, SHOW } from '../../common/animation';
import { isInjectionInput, nvl, toCamelCaseHash } from '../../common/helper';
import { ABA_WHITE_ICO, CLOSE_SVG, SEARCH_SVG } from '../../common/svg';
import { EXPAND_BUTTON, IAbmntscreen, ILinuxJob, IRestApi, VIEW_JOB_DETAIL, VIEW_SITE_DETAIL } from '../../models/grid';
import { EMPTY_STRING, LONG_DATE_TIME_FORMAT, MONITORING_SPINNER } from '../../models/main';
import { AbmntDialogBoxService } from '../../service/dialog-box.service';
import { AbmntMonitoringService } from '../../service/monitoring.service';
import { AbmntActionCellRendererComponent } from '../grid/actions/abmnt-grid-action.component';
import { AbmntOverlayRef } from '../util/overlay/abmnt-overlay-ref';
import { OVERLAY_DATA } from '../util/overlay/abmnt-overlay.token';

@Component({
  selector: 'abmnt-abmnt-viewlog-job',
  standalone: false,
  templateUrl: './abmnt-viewlog-job.component.html',
  styleUrl: './abmnt-viewlog-job.component.scss',
  animations: [shortScaleAnimation]
})
export class AbmntViewlogJobComponent implements AfterViewInit {
  @ViewChild('filterInput') filterInput!: ElementRef<HTMLInputElement>;

  filterGirdApi!: GridApi;
  rowData: ILinuxJob[] | IRestApi[] = [];
  colDefs: any;
  formGroup!: FormGroup;
  viewlogBtn!: Array<IAbmntscreen>;
  animationState = HIDE;
  displayDate = moment().format(LONG_DATE_TIME_FORMAT);
  abaIcon = ABA_WHITE_ICO;
  today = new Date();
  closeIcon = CLOSE_SVG;
  searchIcon = SEARCH_SVG;
  pinnedBottomRowData: any = [];

  private _actionFields: any;

  // rest api
  get isViewLogSite() {
    return !isEmpty(this.data?.siteName);
  }

  // linux
  get isViewLogJob() {
    return !isEmpty(this.data?.projectName);
  }

  get jobTitle() {
    const title = nvl(this.data?.projectName, this.data?.siteName);
    const _subTitle = nvl(this.data?.endPoint, this.data?.name);
    const subTitle = nvl(_subTitle, 'N/A');
    return `${ title } > ${ subTitle }`;
  }

  get currentDate() {
    return moment().format('YYYY-MM-DD');
  }

  get isHasSearchCtrl() {
    return !isEmpty(this.filterInput?.nativeElement.value);
  }

  get fullTitle() {
    return `${ this.jobTitle } > ${ this.displayDate }`;
  }

  constructor(
    @Inject(OVERLAY_DATA) public data: any,
    private readonly _overlayRef: AbmntOverlayRef,
    private readonly _monitoringService: AbmntMonitoringService,
    private readonly _spinnerService: NgxSpinnerService,
    private readonly _dialogBoxService: AbmntDialogBoxService
  ) {
    this._getColumnDef();
    this._initFormGroup();
    this.submit();
  }

  ngAfterViewInit() {
    setTimeout(() => (this.animationState = SHOW));
  }

  submit() {
    this.isViewLogJob ? this._fetchLinuxViewlog() : this._fetchViewLogSite();
  }

  onAnimationEnd(event: AnimationEvent) {
    event.fromState === SHOW && event.toState === HIDE && this._closeOverlayRef();
  }

  close() {
    this.animationState = HIDE;
  }

  onFilterTextBoxChanged() {
    const _value = nvl(this.filterInput?.nativeElement.value, EMPTY_STRING);
    this.filterGirdApi?.setGridOption(
      'quickFilterText',
      _value
    );
    this._expandOrCollapse(_value);
  }

  searchGirdFilter(event: GridApi) {
    this.filterGirdApi = event;
  }

  clearSearch() {
    this.filterInput.nativeElement.value = EMPTY_STRING;
    setTimeout(() => this.filterInput?.nativeElement.blur());
    this.onFilterTextBoxChanged();
  }

  private _expandOrCollapse(value: string) {
    if (isEmpty(value)) {
      this._collapseAllRowsFilter();
    } else {
      this._expandAllRowsFilter();
    }
  }

  private _expandAllRowsFilter() {
    this.filterGirdApi.forEachNodeAfterFilterAndSort((node: any) => {
      node.data.isExpand = true;
    });
    this.filterGirdApi.redrawRows();
  }

  private _collapseAllRowsFilter() {
    this.filterGirdApi.forEachNode((node: any) => {
      node.data.isExpand = false;
    });
    this.filterGirdApi.redrawRows();
  }

  private _closeOverlayRef() {
    this._setDefaultActionBtn();
    this._overlayRef.close();
  }

  private _fetchLinuxViewlog() {
    this._spinnerService.show(MONITORING_SPINNER);
    this.rowData = [];
    const { logFolder, projectSlug, url } = this.data;
    const _date = this._formatDate(this.formGroup.value.selectedDate);

    // Validate all inputs
    if (isInjectionInput(logFolder) || isInjectionInput(projectSlug) || isInjectionInput(_date)) {
      this._openErrorDialog();
      return;
    }

    const _payload = {
      folderLog: nvl(logFolder, EMPTY_STRING),
      projectSlug: nvl(projectSlug, EMPTY_STRING),
      date: nvl(_date, EMPTY_STRING)
    };

    const _sub$ = this._monitoringService
      .fetchLinuxViewlog(url, _payload)
      .pipe(
        filter(res => !isEmpty(res)),
        finalize(() => this._spinnerService.hide(MONITORING_SPINNER))
      )
      .subscribe(res => {
        this.rowData = flatMap(res, (dat: any) => flatMap(dat?.content, (data: any) => toCamelCaseHash(data)));
        setTimeout(() => _sub$.unsubscribe());
      });
  }

  private _fetchViewLogSite() {
    this._spinnerService.show(MONITORING_SPINNER);
    this.rowData = [];
    const { selectedDate, startTime, endTime, uuidFilter } = this.formGroup.value;
    const { endpointSlug, endPoint, siteName, url, serviceName } = this.data;

    // Validate all inputs
    if (isInjectionInput(endpointSlug) || isInjectionInput(siteName) || isInjectionInput(serviceName)) {
      this._openErrorDialog();
      return;
    }

    const _payload = {
      siteName,
      serviceName,
      endpointSlug: endPoint,
      date: nvl(this._formatDate(selectedDate), EMPTY_STRING),
      startTime: nvl(moment(startTime).isValid() ? this._formatTime(startTime) : EMPTY_STRING, EMPTY_STRING),
      endTime: nvl(moment(endTime).isValid() ? this._formatTime(endTime) : EMPTY_STRING, EMPTY_STRING),
      uuid: nvl(uuidFilter, EMPTY_STRING)
    };

    const _sub$ = this._monitoringService
      .fetchRestApiViewlog(url, _payload)
      .pipe(
        filter(res => !isEmpty(res)),
        finalize(() => this._spinnerService.hide(MONITORING_SPINNER))
      )
      .subscribe(res => {
        this.rowData = res;
        this._setPinBottomRowData(res);
        setTimeout(() => _sub$.unsubscribe());
      });
  }

  private _openErrorDialog() {
    setTimeout(() => {
      this._dialogBoxService.openDialogBox('ERROR', 'Suspicious input detected. Aborting request.', 'ERROR');
    }, 500);
    this._spinnerService.hide(MONITORING_SPINNER);
  }

  private _setPinBottomRowData(response: IRestApi) {
    const _data = response;
    const _record = size(_data);
    const _maxExecuteLetency = maxBy(_data as any, 'executeLatency');
    const { executeLatency, isLatencyBackground } = _maxExecuteLetency as any;

    // Create row pinned
    const _totalRecordRow = {
      fileName: `Total Record : ${ toString(_record) }`,
      activityId: 'pinned',
      modifiedDate: 'Max Execute Latency :',
      executeLatency: executeLatency,
      logContent: EMPTY_STRING,
      log: EMPTY_STRING,
      isLatencyBackground: isLatencyBackground
    };

    this.pinnedBottomRowData = [ _totalRecordRow ];
  }

  private _initialBaseFields() {
    this.viewlogBtn = EXPAND_BUTTON;
    this._actionFields = [
      {
        field: 'log',
        headerName: 'Action',
        headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
        cellClass: ['abmnt__ag_cell_flex_center', 'abmnt__ag_expand'],
        cellRenderer: AbmntActionCellRendererComponent,
        cellRendererParams: (params: any) => {
          const isExpand = !!params.data?.isExpand;
          return {
            actionBtns: [
              {
                ...first(this.viewlogBtn),
                name: isExpand ? 'Collapse' : 'Expand'
              }
            ]
          };
        },
        minWidth: 90,
        maxWidth: 100,
        flex: 1
      }
    ];
  }

  private _formatDate(date: string) {
    return moment(date).format('DD/MM/YYYY');
  }

  private _formatTime(time: string) {
    return moment(time).format('HH:mm');
  }

  private _insertViewLogField(columnDefs: any) {
    return concat(columnDefs, this._actionFields);
  }

  private _getColumnDef() {
    this._initialBaseFields();
    this.colDefs = this.isViewLogJob ? VIEW_JOB_DETAIL : VIEW_SITE_DETAIL;
    this.colDefs = this._insertViewLogField(this.colDefs);
  }

  private _setDefaultActionBtn() {
    const actionRow: any = last(this.colDefs);
    forEach(actionRow.cellRendererParams.actionBtns, (btn: any) => {
      btn.name = 'Expand';
    });
  }

  private _initFormGroup() {
    const forms = {
      selectedDate: new FormControl(this.currentDate, [Validators.required]), // require only date, others are optional
      startTime: new FormControl(),
      endTime: new FormControl(),
      uuidFilter: new FormControl()
    };

    this.formGroup = new FormGroup(forms);
  }
}
