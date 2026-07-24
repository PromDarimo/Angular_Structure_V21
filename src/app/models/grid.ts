/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ColDef } from 'ag-grid-community';
import { includes, isEmpty, isEqual, isNil, replace, size, toNumber, toUpper } from 'lodash-es';
import moment from 'moment';
import { customComparator, groupRowWithRowSpan, singleRow } from '../common/grid-helper';
import { convertSeconds, nvl } from '../common/helper';
import { EMPTY_STRING, HYPHEN_SYSMBL, LONG_DATE_TIME_FORMAT, REST_DATE_TIME_FORMAT } from './main';

export enum MONITOR_ACTION_TYPE {
  VIEWLOG = 'viewlog',
  DISABLE = 'disable',
  ENABLE = 'enable',
  MODIFY = 'modify',
  HIDDEN = 'hidden',
  UNHIDDEN = 'unhidden',
  EXPAND = 'expand',
  THREEDOT = 'threedot',
  INTERVAL_CHECK = 'interval'
}

export enum MONITOR_STATUS {
  DISABLE = 'DISABLE',
  ENABLE = 'ENABLE'
}

export enum MONITOR_UPDATE_INTERVAL_TYPE {
  ALL = 'all',
  PROJECT = 'project',
  ENDPOINT = 'endpoint'
}

// Linux Job ColDef grid
export const colDefLinuxJob: ColDef[] = [
  {
    field: 'rowNum',
    headerName: 'No',
    minWidth: 50,
    maxWidth: 50,
    cellRenderer: (params: any) => nvl(params.data?.rowNum, EMPTY_STRING),
    headerClass: 'abmnt__ag_auto_hide_menu',
    cellClass: ['locked-col', 'suppress-movable-col', 'abmnt__ag_cell_align_center', 'abmnt__ag_span_cell', 'abmnt__ag_first_cell_font'],
    lockPinned: true,
    lockPosition: 'left',
    suppressMovable: true,
    spanRows: true,
    hide: true,
    cellStyle: (params) => groupRowWithRowSpan(
      params,
      {
        'font-size': '18px',
        'font-weight': 'bold',
        'border-radius':'8px 0 0 8px'
      },
      true
    )
  },
  {
    field: 'projectName',
    spanRows: true,
    headerName: 'Projects',
    headerClass: 'abmnt__ag_auto_hide_menu',
    cellClass: ['abmnt__ag_cell_align_start', 'abmnt__ag_span_cell'],
    cellRenderer: (params: any) => {
      return `
        <span class="abmnt__project_name">${toUpper(params.value)}</span>
        <span class="abmnt__ag_action abmnt__project_icon"></span>
      `;
    },
    cellStyle: (params) => groupRowWithRowSpan(
      params,
      {
        'font-size': '18px',
        'font-weight': 'bold'
      },
      true
    ),
    minWidth: 300,
    maxWidth: 350,
    flex: 1
  },
  {
    field: 'name',
    headerName: 'Endpoints',
    headerClass: 'abmnt__ag_auto_hide_menu',
    minWidth: 250,
    maxWidth: 300,
    flex: 1,
    cellClass: 'abmnt__ag_cell_align_start',
    lockPinned: true,
    cellStyle: singleRow
  },
  {
    field: 'isRunning',
    headerName: 'Status',
    headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
    minWidth: 100,
    maxWidth: 130,
    flex: 1,
    cellRenderer: (params: any) => (params.value ? 'Enabled' : 'Disabled'),
    cellClass: params =>
      params.value ? 'abmnt__ag_job_enabled abmnt__ag_cell_align_center' : 'abmnt__ag_job_disabled abmnt__ag_cell_align_center',
    lockPinned: true
  },
  {
    field: 'status',
    headerName: 'Running Step',
    headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
    minWidth: 100,
    maxWidth: 130,
    flex: 1,
    lockPinned: true,
    cellRenderer: (params: any) => {
      const { status, isRunning } = params.data;
      const _statusValue = toNumber(status);
      switch (true) {
        case _statusValue > 0 && isRunning:
          return 'Executing';
        case _statusValue === 0 && isRunning:
          return 'Sleep';
        case (_statusValue === 0 && !isRunning) || (_statusValue > 0 && !isRunning):
          return 'Stopped';
        default:
          return 'Unknown';
      }
    },
    cellClass: (params: any) => {
      const { status, isRunning } = params.data;
      const _statusValue = toNumber(status);
      switch (true) {
        case _statusValue > 0 && isRunning:
          return 'abmnt__ag_script_executing abmnt__ag_cell_align_center';
        case _statusValue === 0 && isRunning:
          return 'abmnt__ag_script_sleep abmnt__ag_cell_align_center';
        case (_statusValue === 0 && !isRunning) || (_statusValue > 0 && !isRunning):
          return 'abmnt__ag_script_stop abmnt__ag_cell_align_center';
        default:
          return 'abmnt__ag_cell_align_center';
      }
    }
  },
  {
    field: 'intervalCheck',
    headerName: 'Interval Check',
    headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
    minWidth: 100,
    maxWidth: 130,
    flex: 1,
    cellRenderer: (params: any) => (params.value ? 'On' : 'Off'),
    cellClass: params => params.value
      ? 'abmnt__ag_job_enabled abmnt__ag_cell_align_center'
      : 'abmnt__ag_job_disabled abmnt__ag_cell_align_center',
    lockPinned: true
  },
  {
    field: 'error',
    headerName: 'Is Error',
    headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
    minWidth: 80,
    maxWidth: 100,
    flex: 1,
    cellRenderer: (params: any) => (params.value ? 'Yes' : '-'),
    cellClassRules: {
      'abmnt__ag_status_error abmnt__ag_cell_align_center': (params: any) => params.value,
      'abmnt__ag_cell_align_center': (params: any) => params.value === false
    },
    lockPinned: true,
    cellStyle: singleRow
  },
  {
    headerName: 'Interval / Sleep',
    headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
    minWidth: 80,
    maxWidth: 150,
    flex: 1,
    cellClass: 'abmnt__ag_cell_align_end',
    lockPinned: true,
    cellStyle: singleRow,
    valueGetter: (params: any) => {
    const scheduleInterval = params.data?.schedule?.Interval;
      return scheduleInterval > 0 ? scheduleInterval : params.data?.interval;
    },
    cellRenderer: (params: any) => convertSeconds(params.value)
  },
  {
    field: 'startExecute',
    headerName: 'Start Date',
    headerClass: 'abmnt__ag_auto_hide_menu',
    minWidth: 200,
    maxWidth: 260,
    flex: 1,
    cellClass: 'abmnt__ag_cell_align_start',
    lockPinned: true,
    cellRenderer: (params: any) => {
      return params.value ? moment(params.value).format(LONG_DATE_TIME_FORMAT) : '-';
    },
    cellStyle: singleRow
  },
  {
    field: 'lastExecute',
    headerName: 'End Date',
    headerClass: 'abmnt__ag_auto_hide_menu',
    minWidth: 200,
    maxWidth: 260,
    flex: 1,
    cellClass: 'abmnt__ag_cell_align_start',
    lockPinned: true,
    cellRenderer: (params: any) => {
      return params.value ? moment(params.value).format(LONG_DATE_TIME_FORMAT) : '-';
    },
    cellStyle: singleRow
  },
  {
    field: 'duration',
    headerName: 'Duration',
    headerClass: ['abmnt__ag_cell_align_end', 'abmnt__ag_auto_hide_menu'],
    minWidth: 90,
    maxWidth: 90,
    flex: 1,
    cellClass: 'abmnt__ag_cell_align_end',
    cellRenderer: (params: any) => (!isNil(params.value) ? replace(params.value || EMPTY_STRING, /(\d+)\s*sec\b/i, '$1s') : '-'),
    lockPinned: true,
    cellStyle: singleRow
  }
];

// Rest API ColDef grid
export const colDefRestApi: Array<ColDef> = [
  {
    field: 'rowNum',
    headerName: 'No',
    minWidth: 50,
    maxWidth: 50,
    cellRenderer: (params: any) => nvl(params.data?.rowNum, EMPTY_STRING),
    headerClass: 'abmnt__ag_auto_hide_menu',
    cellClass: ['locked-col', 'suppress-movable-col', 'abmnt__ag_cell_align_center', 'abmnt__ag_span_cell', 'abmnt__ag_first_cell_font'],
    lockPinned: true,
    lockPosition: 'left',
    suppressMovable: true,
    spanRows: true,
    hide: true,
    cellStyle: (params) => groupRowWithRowSpan(
      params,
      {
        'font-size': '18px',
        'font-weight': 'bold',
        'border-radius':'8px 0 0 8px'
      }
    )
  },
  {
    field: 'siteName',
    headerName: 'Site Name',
    spanRows: true,
    headerClass: ['abmnt__ag_cell_align_start', 'abmnt__ag_auto_hide_menu'],
    cellClass: ['abmnt__ag_cell_align_start', 'abmnt__ag_span_cell'],
    cellRenderer: (params: any) => toUpper(params.value),
    cellStyle: (params) =>
    groupRowWithRowSpan(
      params,
      {
        'font-size': '18px',
        'font-weight': 'bold'
      },
      true
    ),
    minWidth: 250,
    maxWidth: 290,
    flex: 1,
    lockPinned: true,
    lockPosition: 'left',
    suppressMovable: true
  },
  {
    field: 'poolName',
    headerName: 'Pool Name',
    headerClass: ['abmnt__ag_cell_align_start', 'abmnt__ag_auto_hide_menu'],
    cellClass: 'abmnt__ag_cell_align_start',
    minWidth: 240,
    maxWidth: 260,
    flex: 1,
    spanRows: true,
    cellStyle: groupRowWithRowSpan
  },
  {
    field: 'port',
    headerName: 'Port',
    headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
    cellClass: params => params.value ? 'abmnt__ag_job_enabled abmnt__ag_api_port abmnt__ag_cell_align_center' : 'abmnt__ag_job_disabled abmnt__ag_api_port abmnt__ag_cell_align_center',
    cellRenderer: (params: any) => params.value,
    minWidth: 90,
    maxWidth: 110,
    flex: 1,
    spanRows: true
  },
  {
    field: 'siteState',
    headerName: 'Site Status',
    headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
    cellClass: params =>
      params.value === 'Started'
        ? 'abmnt__ag_script_executing abmnt__ag_site_status abmnt__ag_cell_align_center'
        : 'abmnt__ag_script_stop abmnt__ag_site_status abmnt__ag_cell_align_center',
    cellRenderer: (params: any) => (params.value === 'Started' ? 'Started' : 'Stopped'),
    minWidth: 90,
    maxWidth: 110,
    flex: 1
  },
  {
    field: 'poolState',
    headerName: 'Pool Status',
    headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
    cellClass: params =>
      params.value === 'Started'
        ? 'abmnt__ag_script_executing abmnt__ag_pool_status abmnt__ag_cell_align_center'
        : 'abmnt__ag_script_stop abmnt__ag_pool_status abmnt__ag_cell_align_center',
    cellRenderer: (params: any) => (params.value === 'Started' ? 'Started' : 'Stopped'),
    minWidth: 90,
    maxWidth: 110,
    flex: 1
  },
  {
    field: 'poolWorker',
    headerName: 'Worker',
    headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
    cellClass: 'abmnt__ag_cell_align_center',
    minWidth: 80,
    maxWidth: 90,
    flex: 1,
    cellStyle: singleRow
  },
  {
    field: 'poolQueue',
    headerName: 'Queue',
    headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
    cellClass: ['abmnt__ag_cell_align_center', 'abmnt__ag_api_q'],
    minWidth: 80,
    maxWidth: 90,
    flex: 1,
    cellStyle: singleRow
  },
  {
    field: 'serviceName',
    headerName: 'App Name',
    headerClass: ['abmnt__ag_header_flex_start', 'abmnt__ag_auto_hide_menu'],
    cellClass: 'abmnt__ag_cell_align_start',
    minWidth: 200,
    maxWidth: 230,
    flex: 1,
    spanRows: true,
    cellStyle: singleRow
  },
  {
    field: 'endPoint',
    headerName: 'Endpoints',
    headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
    cellClass: 'abmnt__ag_cell_flex_center',
    // to avoid endpoint == one character or space
    cellRendererParams: {
      valueFormatter: (params: any) => {
        if (params.value && size(params.value) > 1) {
          params.column.getColDef().spanRows = true;
        }
        return params;
      }
    },
    minWidth: 180,
    maxWidth: 200,
    flex: 1,
    cellStyle: singleRow
  },
  {
    field: 'lastRequestTime',
    headerName: 'Last Request Time',
    headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
    cellClass: 'abmnt__ag_cell_align_center',
     valueFormatter: (params) => {
      return params.value ? moment(params.value).format(REST_DATE_TIME_FORMAT) : EMPTY_STRING;
    },
    // to avoid endpoint == one character or space
    cellRendererParams: {
      valueFormatter: (params: any) => {
        params?.value && size(params.value) > 1 && (params.column.getColDef().spanRows = true);
        
        return params;
      }
    },
    minWidth: 180,
    maxWidth: 180,
    flex: 1,
    cellStyle: singleRow
  },
  {
    field: 'totalLogs',
    headerName: 'Total Request (today)',
    headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
    cellClass: ['abmnt__ag_cell_flex_center', 'abmnt__ag_request_no'],
    minWidth: 120,
    maxWidth: 180,
    flex: 1,
    comparator: customComparator,
    cellStyle: singleRow
  },
  {
    field: 'maxResponse',
    headerName: 'Max Latency (Second)',
    headerClass: ['abmnt__ag_cell_align_end', 'abmnt__ag_auto_hide_menu'],
    cellClass: ['abmnt__ag_cell_align_end', 'abmnt__ag_throughput'],
    minWidth: 150,
    maxWidth: 180,
    flex: 1,
    comparator: customComparator,
    cellStyle: singleRow
  }
];

// Linux viewlog
export const VIEW_JOB_DETAIL: Array<ColDef> = [
  {
    field: 'startDate',
    headerName: 'Start Execute',
    headerClass: ['abmnt__ag_header_align_start', 'abmnt__ag_auto_hide_menu'],
    cellClass: 'abmnt__ag_cell_align_start',
    minWidth: 240,
    maxWidth: 300,
    flex: 1,
    cellRenderer: (params: any) => moment(params.value).format(LONG_DATE_TIME_FORMAT)
  },
  {
    field: 'endDate',
    headerName: 'End Execute',
    headerClass: ['abmnt__ag_header_align_start', 'abmnt__ag_auto_hide_menu'],
    cellClass: 'abmnt__ag_cell_align_start',
    minWidth: 240,
    maxWidth: 300,
    flex: 1,
    sort: 'desc',
    sortable: true,
    cellRenderer: (params: any) => moment(params.value).format(LONG_DATE_TIME_FORMAT)
  },
  {
    field: 'error',
    headerName: 'Is Error',
    headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
    cellClass: 'abmnt__ag_cell_align_center',
    minWidth: 120,
    maxWidth: 150,
    flex: 1,
    cellRenderer: (params: any) => (params.value != null ? 'Yes' : '-'),
    cellClassRules: {
      'abmnt__ag_status_error abmnt__ag_cell_align_center': (params: any) => params.value,
      'abmnt__ag_cell_align_center': (params: any) => params.value
    }
  },
  {
    field: 'httpCode',
    headerName: 'Http Status',
    headerClass: ['abmnt__ag_header_align_center', 'abmnt__ag_auto_hide_menu'],
    cellClass: 'abmnt__ag_cell_align_center',
    minWidth: 120,
    maxWidth: 150,
    flex: 1
  },
  {
    field: 'response',
    headerName: 'Response Content',
    headerClass: ['abmnt__ag_header_align_start', 'abmnt__ag_auto_hide_menu'],
    cellClass: 'abmnt__ag_cell_align_start',
    minWidth: 420,
    flex: 1,
    autoHeight: true,
    cellStyle: (params: any) => {
      const isExpanded = params.data?.isExpand;
      return {
        whiteSpace: isExpanded ? 'normal' : 'nowrap',
        overflow: isExpanded ? 'visible' : 'hidden',
        textOverflow: isExpanded ? 'clip' : 'ellipsis'
      };
    }
  }
];

// Rest Api viewlog
export const VIEW_SITE_DETAIL: Array<ColDef> = [
  {
    field: 'fileName',
    headerName: 'UUID',
    headerClass: ['abmnt__ag_header_align_start', 'abmnt__ag_auto_hide_menu'],
    cellClass: 'abmnt__ag_cell_align_start',
    minWidth: 300,
    maxWidth: 350,
    flex: 1
  },
  {
    field: 'activityId',
    headerName: 'Activity ID',
    headerClass: ['abmnt__ag_header_align_start', 'abmnt__ag_auto_hide_menu'],
    cellClass: 'abmnt__ag_cell_align_start',
    minWidth: 250,
    maxWidth: 350,
    flex: 1,
    cellRenderer: ({ value }: any) => {
      const _getValue = !isEqual(value, 'pinned') ? value : EMPTY_STRING;

      return !isEmpty(value) ? _getValue : HYPHEN_SYSMBL;
    }
  },
  {
    field: 'modifiedDate',
    headerName: 'Modified Date',
    headerClass: ['abmnt__ag_header_align_start', 'abmnt__ag_auto_hide_menu'],
    cellClass: 'abmnt__ag_cell_align_start',
    minWidth: 200,
    maxWidth: 250,
    flex: 1,
    sort: 'desc',
    sortable: true,
    cellRenderer: ({ value }: any) => includes(value, 'Max Execute') ? value : moment(value).format(LONG_DATE_TIME_FORMAT)
  },
  {
    field: 'executeLatency',
    headerName: ' Execute Latency (Second)',
    headerClass: ['abmnt__ag_header_align_start', 'abmnt__ag_auto_hide_menu'],
    cellClass: ({ data }: any) => {
      const { isLatencyBackground } = data;

      return isLatencyBackground ? 'abmnt__ag_execute_latency abmnt__ag_cell_align_start' : 'abmnt__ag_cell_align_start';
    },
    minWidth: 150,
    maxWidth: 200,
    flex: 1,
    sort: 'desc',
    sortable: true,
    cellRenderer: ({ value }: any) => value > 0 ? value :  HYPHEN_SYSMBL
  },
  {
    field: 'logContent',
    headerName: 'Log Detail',
    headerClass: ['abmnt__ag_header_align_start', 'abmnt__ag_auto_hide_menu'],
    cellClass: (params: any) => {
      return params.data?.isExpand ? 'abmnt__ag_uuid_align' : 'abmnt__ag_cell_align_start';
    },
    cellStyle: (params: any) => {
      const isExpanded = params.data?.isExpand;

      return {
        whiteSpace: isExpanded ? 'normal' : 'nowrap',
        overflow: isExpanded ? 'visible' : 'hidden',
        textOverflow: isExpanded ? 'clip' : 'ellipsis'
      };
    },
    autoHeight: true,
    minWidth: 200,
    flex: 1
  }
];

// will change to use dynamic after intergrate with API
export const VIEW_BUTTON = [
  {
    code: 'view',
    name: 'View Log',
    type: 'viewlog',
    key: EMPTY_STRING,
    icon: EMPTY_STRING,
    keyGroup: 'BUTTON',
    refFld: EMPTY_STRING,
    order: 1,
    url: EMPTY_STRING
  }
];

export const ACTION_BUTTON = [
  {
    code: 'interval',
    name: 'interval',
    type: 'interval',
    key: EMPTY_STRING,
    icon: EMPTY_STRING,
    keyGroup: 'BUTTON',
    refFld: EMPTY_STRING,
    order: 1
  },
  {
    code: 'modify',
    name: 'Modify',
    type: 'modify',
    key: EMPTY_STRING,
    icon: EMPTY_STRING,
    keyGroup: 'BUTTON',
    refFld: EMPTY_STRING,
    order: 2
  },
  {
    code: 'threedot',
    name: 'threedot',
    type: 'threedot',
    key: EMPTY_STRING,
    icon: EMPTY_STRING,
    keyGroup: 'BUTTON',
    refFld: EMPTY_STRING,
    order: 3
  }
];

export const EXPAND_BUTTON = [
  {
    code: 'view',
    name: 'Expand',
    type: 'expand',
    key: EMPTY_STRING,
    icon: EMPTY_STRING,
    package: 'CLS_QBRN_EDBRN',
    keyGroup: 'BUTTON',
    refFld: EMPTY_STRING,
    order: 1
  }
];

/**
 * @abstract code
 * @abstract icon
 * @abstract isGenRpt
 * @abstract key
 * @abstract keyGroup
 * @abstract name
 * @abstract needRef
 * @abstract package
 * @abstract recordId - example value: 123,456
 * @optional gridId - purpose for refresh grid after submit action
 * @optional screenGroup - group screen on screen dialogbox
 * @optional keyField - use with collection button known as keyfld
 * @simple `keyField`
 * ```
 * ACCAG:FTFC$95FA2B3C90B00,CALS:FTFCG$29202022
 *
 * screenCode1:ScreenKey1,screenCode2:ScreenKey2
 * ```
 */
export interface IAbmntscreen {
  code: string;
  key: string;
  order?: number;
  isGenRpt?: boolean;
  icon?: string;
  keyGroup?: string;
  name?: string;
  needRef?: string;
  package?: string;
  btnColor?: string;

  /** multiple id */
  multipleId?: 'N' | 'Y';

  /**
   * example value: 123,456
   * case link grid: record_id@parent_id
   * ```
   * grid A have sub grid B when click record id = 123 => 123 is parent_id
   * grid B when click open any screen:
   * - slect single record: 567@123
   * - slect multiple record: 567,879@123
   * - no required record: @123
   * ```
   */
  recordId?: string;

  refFld?: string;

  /**  purpose for refresh grid after submit action */
  gridId?: string;

  /** group screen on screen dialogbox */
  screenGroup?: string;

  /** using when we click default action cell */
  actionType?: any;

  /** unicode, formlables ... */
  properties?: any;

  /** use with collection button to display grid view */
  keyField?: string;

  /** use on v2 screen for replace properties */
  xml?: string;

  /** use to separate old and new screen on render */
  version?: string;

  /** screen uuid for multiple screen loaded */
  uuid?: string;

  /** true if screen gets from elastic search */
  isBelongToElasticSearch?: boolean;
}

/**
 * Interface representing a Linux job configuration
 * @attribute path - Path reference for the job
 * @attribute projectName - Name of the project the job belongs to
 * @attribute servicePath - Path to the service executable or script
 * @attribute jobsStatus - Whether jobs are enabled for this configuration
 * @attribute apiLog - Path or details for API logging
 * @attribute code - Unique code identifier for the job
 * @attribute name - Display name of the job
 * @attribute interval - Time interval between job executions in milliseconds
 * @attribute isRunning - Current running state of the job
 * @attribute logDir - Directory where job logs are stored
 * @attribute crontab - Crontab expression for scheduled execution
 * @attribute startExecute - Timestamp when job started executing
 * @attribute lastExecute - Timestamp when job last completed execution
 * @attribute maxResponse - Maximum allowed response time in milliseconds
 * @attribute duration - Time taken for last execution as a string
 * @attribute error - Whether the job encountered an error
 * @attribute type - Type identifier for the job
 */
export interface ILinuxJob {
  path: any;
  projectName: string;
  servicePath?: string;
  jobsStatus: boolean;
  apiLog: string;
  error: boolean;
  code: string;
  name: string;
  interval: number;
  interCheck: boolean;
  isRunning: boolean;
  crontab: string;
  startExecute: string;
  lastExecute: string;
  maxResponse: number;
  duration: string;
  type: string;
  hidden: boolean;
  logFolder: string;
  projectSlug: string;
  url?: string;
  status?: string;
  no?: number;
}

/**
 * Interface representing REST API configuration
 * @attribute siteName - Name of the API site
 * @attribute port - Port number the API runs on
 * @attribute error - Error information if any
 * @attribute siteState - Current state of the API site
 * @attribute poolState - Current state of the application pool
 * @attribute poolName - Name of the application pool
 * @attribute poolWorker - Worker process information
 * @attribute poolQueueLength - Length of the request queue
 * @attribute poolStartMode - How the pool starts (auto/manual)
 * @attribute poolPingEnabled - Whether ping is enabled for the pool
 * @attribute poolIdleTimeout - Idle timeout setting for the pool
 * @attribute preloadEnabled - Whether site preloading is enabled
 * @attribute folderName - Name of the folder containing the API
 * @attribute physicalPath - Physical path to the API on disk
 * @attribute logPath - Path where API logs are stored
 * @attribute serviceName - Name of the associated service
 * @attribute endPoint - API endpoint information
 * @attribute url - url request
 */
export interface IRestApi {
  siteName: string;
  port: string;
  error: string;
  siteState: string;
  poolState: string;
  poolName: string;
  poolWorker: string;
  poolQueueLength: string;
  poolStartMode: string;
  isPoolPingEnabled: boolean;
  poolIdleTimeout: string;
  isPreloadEnabled: boolean;
  folderName: string;
  physicalPath: string;
  logPath: string;
  serviceName: string;
  endPoint: string;
  lastRequestTime: string;
  maxResponse: string;
  totalLogs: string;
  url?: string;
}
