import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import type { ColDef, Column, GridApi, GridReadyEvent } from 'ag-grid-community';
import { GridSizeChangedEvent, themeBalham } from 'ag-grid-community';
import { filter, find, findIndex, forEach, includes, isEmpty, isEqual, pullAt, reduce, size } from 'lodash-es';
import { PIN_SVG, UNPIN_SVG } from '../../common/svg';
import { ILinuxJob, IRestApi } from '../../models/grid';
import { AbmntStorageService } from '../../service/abmnt-storage.service';

const ROW_CLS = 'abmnt__ag_row';

@Component({
  selector: 'abmnt-ag-grid',
  standalone: false,
  templateUrl: './abmnt-grid.component.html',
  styleUrl: './abmnt-grid.component.scss'
})
export class AgGridComponent implements OnInit, OnChanges {
  @ViewChild('filterInput') filterInput!: ElementRef<HTMLInputElement>;

  @Input() rowData!: Array<IRestApi> | Array<ILinuxJob>;
  @Input() colDef!: ColDef[];
  @Input() isLinux!: boolean;
  @Input() pinnedBottomRowData: any = [];

  @Output() searchGrid = new EventEmitter();
  
  theme: any;
  rowClass!: string;
  rowHeight!: number;
  gridOptions: any = {};
  pinnedTopRowData: any = [];
  private _gridApi!: GridApi; // for filter grid by search

  constructor(private readonly _storageService: AbmntStorageService) {
    this.theme = this._getThemeProp();
    this.rowClass = ROW_CLS;
    this.rowHeight = 40;

    this.gridOptions = this._getGridOption();
  }

  ngOnInit() {
    this.pinnedTopRowData = this._storageService.loadPinnedData(this.isLinux);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['rowData']) {
    // // console.log(this.rowData);
    // console.log(this.colDef);
    // console.log(this.rowData)

      this.pinnedTopRowData = [];
      if (!isEmpty(this.rowData)) {
        this.pinnedTopRowData = this._storageService.loadPinnedData(false);
        console.log(this.pinnedTopRowData)
      }

      this._refreshColumn();
    }
    console.log(this.rowData)
  }

  onGridSizeChanged(params: GridSizeChangedEvent) {
    const columnsToShow: (string | Column<any>)[] = [];
    const columnsToHide: (string | Column<any>)[] = [];
    params.api.setColumnsVisible(columnsToShow, true);
    params.api.setColumnsVisible(columnsToHide, false);
    window.setTimeout(() => {
      params.api.sizeColumnsToFit();

      // Check if all columns are fully visible
      const _displayedColumns = params.api.getAllDisplayedColumns();

      if (_displayedColumns && size(_displayedColumns) > 0) {
        // Calculate total width of all displayed columns
        const totalColumnsWidth = reduce(
          _displayedColumns,
          (total, col) => {
            return total + col.getActualWidth();
          },
          0
        );

        // Get the grid panel element to check viewport width
        const gridPanel = document.querySelector('.ag-body-viewport');
        const viewportWidth = gridPanel ? gridPanel.clientWidth : 0;

        // Check if columns overflow the viewport
        if (totalColumnsWidth > viewportWidth) {
          const _allColumns = params.api.getColumns();
          params.api.setColumnsPinned(['logs'], 'right');
          params.api.setColumnsPinned(['actions'], 'right');
        } else {
          params.api.setColumnsPinned(['logs'], null);
          params.api.setColumnsPinned(['actions'], null);
        }
      }
    }, 10);
  }

  // use for search filter on grid
  onGridReady(params: GridReadyEvent) {
    this._gridApi = params?.api;
    this.searchGrid.emit(this._gridApi);
  }

  onPinRow(params: any) {
    const _pinnedRows = this.pinnedTopRowData ? [...this.pinnedTopRowData] : [];
    const _exists = find(_pinnedRows, params);
    if (!_exists) {
      _pinnedRows.push(params);
      this.pinnedTopRowData = _pinnedRows;
      this._storageService.savePinnedData(this.pinnedTopRowData, this.isLinux);
    }

    this._refreshColumn();
  }

  onPinGroup(params: any) {
    const { projectName, siteName } = params;
    const _isLinux = !isEmpty(projectName);
    const _pinnedRows = [...(this.pinnedTopRowData || [])];
    const _exists = find(_pinnedRows, params);

    if (_exists) {
      return;
    }

    forEach(this.rowData, (row: any) => {
      if (_isLinux) {
        isEqual(row.projectName, projectName) && _pinnedRows?.push(row);
      } else {
        isEqual(row.siteName, siteName) && _pinnedRows?.push(row);
      }
    });

    this.pinnedTopRowData = _pinnedRows;
    this._storageService.savePinnedData(this.pinnedTopRowData, this.isLinux);
    this._refreshColumn();
  }

  onUnpinRow(params: any) {
    if (!isEmpty(this.pinnedTopRowData)) {
      const _index = findIndex(this.pinnedTopRowData, row => row === params);
      if (_index !== -1) {
        const _pinnedRows = [...this.pinnedTopRowData];
        pullAt(_pinnedRows, _index);
        this.pinnedTopRowData = _pinnedRows;
        this._storageService.savePinnedData(this.pinnedTopRowData, this.isLinux);
      }
    }

    this._refreshColumn();
  }

  onUnpinGroup(params: any) {
    const { projectName, siteName } = params;
    const _isLinux = !isEmpty(projectName);
    const _pinnedRows = [...(this.pinnedTopRowData || [])];

    const _filtered = filter(_pinnedRows, (row: any) =>
      _isLinux ? !isEqual(row.projectName, projectName) : !isEqual(row.siteName, siteName));

    this.pinnedTopRowData = _filtered;
    this._storageService.savePinnedData(this.pinnedTopRowData, this.isLinux);
    this._refreshColumn();
  }

  onUnpinAll() {
    this.pinnedTopRowData = [];
    this._storageService.savePinnedData(this.pinnedTopRowData, this.isLinux);
    this._refreshColumn();
  }

  private _getThemeProp() {
    return themeBalham.withParams({
      headerHeight: '30px',
      headerTextColor: 'var(--ag-header-text)',
      headerFontWeight: '600',
      headerFontSize: '14px',
      headerFontFamily: 'var(--font-family)',
      headerBackgroundColor: '#0000',
      headerRowBorder: 'none',
      headerCellHoverBackgroundColor: 'var(--hover-color)',
      headerCellMovingBackgroundColor: 'var(--focus-color)',
      menuBackgroundColor: 'var(--menu-bg)',
      menuShadow: {
        radius: 6,
        spread: 0,
        color: 'var(--ag-menu-shadow-color)'
      },
      rowBorder: {
        style: 'solid',
        width: 1,
        color: '#0000'
      }
    });
  }

  private _getColId(event: any) {
    if (event.column.getColId() === 'rowNum') {
      // Refresh the projectName or siteName column cells when rowNum visibility changes
      event.api.refreshCells({
        columns: ['projectName', 'siteName'],
        force: true
      });
    }
  }

  private _refreshColumn() {
    setTimeout(() => {
      this._gridApi?.refreshCells({
        columns: ['projectName', 'siteName'],
        force: true,
        suppressFlash: true
      });

      this._gridApi?.resetRowHeights();
    }, 10);
  }

  private _getGridOption() {
    return {
      getContextMenuItems: this._getContextMenuItems.bind(this),
      onColumnVisible: this._getColId,
      suppressScrollOnNewData: true
    };
  }

  private _getContextMenuItems(params: any) {
    const _rowData = params.node?.data;
    const _modifiedDate = _rowData?.modifiedDate;
    const _isPinned = this._isRowPinned(_rowData);
    const menuItems = [];

    if (includes(_modifiedDate, 'Max Execute') || !_rowData) {
      return [];
    }

    if (_isPinned) {
      // Show unpin options for pinned rows
      menuItems.push(
        {
          name: 'Unpin Single Column',
          action: () => this.onUnpinRow(_rowData),
          icon: UNPIN_SVG,
          cssClasses: ['abmnt__context_menu_icon']
        },
        {
          name: 'Unpin as Group',
          action: () => this.onUnpinGroup(_rowData),
          icon: UNPIN_SVG,
          cssClasses: ['abmnt__context_menu_icon']
        },
        {
          name: 'Unpin all',
          action: () => this.onUnpinAll(),
          icon: UNPIN_SVG,
          cssClasses: ['abmnt__context_menu_icon']
        }
      );
    } else {
      // Show pin options for non-pinned rows
      menuItems.push(
        {
          name: 'Pin Single Column',
          action: () => this.onPinRow(_rowData),
          icon: PIN_SVG,
          cssClasses: ['abmnt__context_menu_icon']
        },
        {
          name: 'Pin as Group',
          action: () => this.onPinGroup(_rowData),
          icon: PIN_SVG,
          cssClasses: ['abmnt__context_menu_icon']
        }
      );
    }

    menuItems.push('separator', 'copy', 'copyWithHeaders', 'copyWithGroupHeaders', 'separator', 'export');

    return menuItems;
  }

  private _isRowPinned(rowData: any): boolean {
    if (!rowData || !this.pinnedTopRowData) {
      return false;
    }

    return findIndex(this.pinnedTopRowData, (pinnedRow: any) => pinnedRow === rowData) !== -1;
  }
}
