import { IRowNode } from 'ag-grid-community';
import { find, toNumber } from 'lodash-es';
export const BORDER_COLOR = 'light-dark( #F4F4F4, #00000029)'
export const BORDER_STYLE_DEFAULT = `1px solid ${BORDER_COLOR}`;
export const BORDER_STYLE_GROUP = `3px solid ${BORDER_COLOR}`;
export const COLUMN_COLOR = `light-dark(rgb(255, 255, 255), #000000) 90%, transparent 90%))`;
export const PARTIAL_RIGHT_BORDER_STYLES = {
  'background-image': `linear-gradient(to bottom, transparent 10%, ${BORDER_COLOR} 10%, ${BORDER_COLOR} 90%, transparent 90%)`,
  'background-position': 'right 0',
  'background-size': '1px 100%',
  'background-repeat': 'no-repeat'
};

export const rowNumber = {
  linux: 0,
  restApi: 0
};

export const resetRowNumbers = () => {
  rowNumber.linux = 0;
  rowNumber.restApi = 0;
}

// Increase 1px on last row
export const calculateSpanCount = (params: any): number => {
  const { api } = params;
  const _currentRowIndex = params.rowIndex;
  const _currentProjectName = params.data?.projectName;
  const _currentSiteName = params.data?.siteName;

  let spanCount = 1;
  let _checkIndex = _currentRowIndex + 1;

  while (true) {
    const _nextRowNode = api.getDisplayedRowAtIndex(_checkIndex);
    if (!_nextRowNode ||
        _nextRowNode.data?.projectName !== _currentProjectName ||
        _nextRowNode.data?.siteName !== _currentSiteName) {
      break;
    }

    spanCount++;
    _checkIndex++;
  }

  return spanCount;
};

// for rest api cellStyle
export const singleRow = (params: any, additionalStyles = {}) => {
  const isLastInProjectGroup = checkIfLastInProjectGroup(params);

  return {
    'border-bottom': isLastInProjectGroup ? BORDER_STYLE_GROUP : BORDER_STYLE_DEFAULT,
    ...PARTIAL_RIGHT_BORDER_STYLES,
    ...additionalStyles
  };
};

// for rest api Comparator
export const customComparator = (firstRow: any, secondRow: any, nodeA: IRowNode<any>, nodeB: IRowNode<any>, isDescending: boolean): number => {
  const firstRowNum = toNumber(firstRow);
  const secondRowNum = toNumber(secondRow);

  if (isDescending) {
    return !isNaN(firstRowNum) && isNaN(secondRowNum) ? Infinity : firstRowNum - secondRowNum;
  }

  return !isNaN(firstRowNum) && isNaN(secondRowNum) ? -Infinity : firstRowNum - secondRowNum;
}

// track last row for seprate row group
export const checkIfLastInProjectGroup = (params: any): boolean => {
  const { api } = params;
  const _currentRowIndex = params.rowIndex;
  const currentProjectName = params.data?.projectName;
  const currentSiteName = params.data?.siteName;
  const _nextRowNode = api.getDisplayedRowAtIndex(_currentRowIndex + 1);

  if (!_nextRowNode) {
    return true;
  }

  const nextProjectName = _nextRowNode.data?.projectName;
  const nextSiteName = _nextRowNode.data?.siteName;

  return (currentProjectName !== nextProjectName || currentSiteName !== nextSiteName);
};

export const groupRowWithRowSpan = (params: any, additionalStyles = {}, isProjectOrSiteCol = false) => {
  let isRowNumHidden = false;
  if (isProjectOrSiteCol) {
    const _allColumns = params.api.getColumns();
    const _rowNumColumn = find(_allColumns, (col: any) => col.getColId() === 'rowNum');
    isRowNumHidden = !_rowNumColumn || !_rowNumColumn.isVisible();
  }

  const _spanCount = calculateSpanCount(params);
  const _rowHeight = params.api.getSizesForCurrentTheme().rowHeight || 40;
  const totalHeight = _rowHeight * _spanCount;

  return {
    height: `${totalHeight}px`,
    'border-radius': isRowNumHidden ? '8px 0 0 8px' : '0',
    overflow: 'hidden',
    'box-shadow': `inset 0 -3px 0 0 ${BORDER_COLOR}`,
    ...PARTIAL_RIGHT_BORDER_STYLES,
    ...additionalStyles
  };
};
