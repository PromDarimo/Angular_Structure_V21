import { SafeHtml, SafeResourceUrl, SafeScript, SafeStyle, SafeUrl } from '@angular/platform-browser';

export enum MONITORING_SWITCH_SITE {
  LINUX_JOB = 'Linux Job',
  REST_API = 'Rest Api'
}

export const MONITORING_SPINNER = 'monitoring-spinner';

export const EMPTY_STRING = '';
export const SPACE_SYSMBL = ' ';
export const COMMA_SYMBL = ',';
export const HYPHEN_SYSMBL = '-';
export const DOT_SYMBL = '.';
export const COLON_SYMBL = ':';
export const DEFAULT_DECIMAL_PLACE = 2;
export const ZERO_NUMBER = '0';
export const SLASH_SYSMBL = '/';

export const LONG_DATE_TIME_FORMAT = 'DD/MM/YYYY HH:mm:ss';
export const REST_DATE_TIME_FORMAT = 'YYYY-MM-DD HH:mm:ss';
export const SHORT_DATE_FORMAT = 'DD/MM/YYYY';
export const SHORT_TIME_FORMAT = 'HH:mm';
export const DATE_PICKER_FORMAT = {
  // to change default date picker from MM/DD/YYYY to DD/MM/YYYY
  parse: {
    dateInput: SHORT_DATE_FORMAT,
    timeInput: SHORT_TIME_FORMAT
  },
  display: {
    dateInput: SHORT_DATE_FORMAT,
    timeInput: SHORT_TIME_FORMAT,
    timeOptionLabel: SHORT_TIME_FORMAT,
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY'
  }
};

export const LOGIN_INFO_PATH = '/assets/data/login_info.json';
export const FILTER_PRESET_PATH = '/assets/data/preset_filter.json';

// Routes
export const LOGIN_ROUTE = 'login';
export const HOMEPAGE_ROUTE = 'homepage';
export const ERROR_400 = '400';
export const ERROR_401 = '401';
export const ERROR_403 = '403';
export const ERROR_404 = '404';
export const ERROR_500 = '500';

export const SCHEDULE_DAYS = [
  { name: 'Monday', code: 'Mon'},
  { name: 'Tuesday', code: 'Tue'},
  { name: 'Wednesday', code: 'Wed'},
  { name: 'Thursday', code: 'Thu'},
  { name: 'Friday', code: 'Fri'},
  { name: 'Saturday', code: 'Sat'},
  { name: 'Sunday', code: 'Sun'},
  { name: 'All Days', code: '*'}
];

export const SCHEDULE_TIMES = [
  { name: '00:00', code: '00:00' },
  { name: '00:30', code: '00:30' },
  { name: '01:00', code: '01:00' },
  { name: '01:30', code: '01:30' },
  { name: '02:00', code: '02:00' },
  { name: '02:30', code: '02:30' },
  { name: '03:00', code: '03:00' },
  { name: '03:30', code: '03:30' },
  { name: '04:00', code: '04:00' },
  { name: '04:30', code: '04:30' },
  { name: '05:00', code: '05:00' },
  { name: '05:30', code: '05:30' },
  { name: '06:00', code: '06:00' },
  { name: '06:30', code: '06:30' },
  { name: '07:00', code: '07:00' },
  { name: '07:30', code: '07:30' },
  { name: '08:00', code: '08:00' },
  { name: '08:30', code: '08:30' },
  { name: '09:00', code: '09:00' },
  { name: '09:30', code: '09:30' },
  { name: '10:00', code: '10:00' },
  { name: '10:30', code: '10:30' },
  { name: '11:00', code: '11:00' },
  { name: '11:30', code: '11:30' },
  { name: '12:00', code: '12:00' },
  { name: '12:30', code: '12:30' },
  { name: '13:00', code: '13:00' },
  { name: '13:30', code: '13:30' },
  { name: '14:00', code: '14:00' },
  { name: '14:30', code: '14:30' },
  { name: '15:00', code: '15:00' },
  { name: '15:30', code: '15:30' },
  { name: '16:00', code: '16:00' },
  { name: '16:30', code: '16:30' },
  { name: '17:00', code: '17:00' },
  { name: '17:30', code: '17:30' },
  { name: '18:00', code: '18:00' },
  { name: '18:30', code: '18:30' },
  { name: '19:00', code: '19:00' },
  { name: '19:30', code: '19:30' },
  { name: '20:00', code: '20:00' },
  { name: '20:30', code: '20:30' },
  { name: '21:00', code: '21:00' },
  { name: '21:30', code: '21:30' },
  { name: '22:00', code: '22:00' },
  { name: '22:30', code: '22:30' },
  { name: '23:00', code: '23:00' },
  { name: '23:30', code: '23:30' }
];

export const SPECIFIC_DAY = [
  { name: '1st', code: '1' },
  { name: '2nd', code: '2' },
  { name: '3rd', code: '3' },
  { name: '4th', code: '4' },
  { name: '5th', code: '5' },
  { name: '6th', code: '6' },
  { name: '7th', code: '7' },
  { name: '8th', code: '8' },
  { name: '9th', code: '9' },
  { name: '10th', code: '10' },
  { name: '11th', code: '11' },
  { name: '12th', code: '12' },
  { name: '13th', code: '13' },
  { name: '14th', code: '14' },
  { name: '15th', code: '15' },
  { name: '16th', code: '16' },
  { name: '17th', code: '17' },
  { name: '18th', code: '18' },
  { name: '19th', code: '19' },
  { name: '20th', code: '20' },
  { name: '21st', code: '21' },
  { name: '22nd', code: '22' },
  { name: '23rd', code: '23' },
  { name: '24th', code: '24' },
  { name: '25th', code: '25' },
  { name: '26th', code: '26' },
  { name: '27th', code: '27' },
  { name: '28th', code: '28' },
  { name: '29th', code: '29' },
  { name: '30th', code: '30' },
  { name: '31st', code: '31' }
];

export const INTERVAL_TYPE = [
  { name: 'One time service', type: 'O' },
  { name: 'Sleep', type: 'S' }
];

export const SECURITY_TYPE = [
  { name: 'ABS', type: 'abs.sh' },
  { name: 'APIM', type: 'apim.sh' },
  { name: 'SHA256', type: 'sha256.sh' }
];

export const OPTION_TYPE = [
  { name: 'Stop', type: 'S' },
  { name: 'Continue', type: 'C' },
  { name: 'Waiting', type: 'W' }
];

export const SCHEDULE_TYPE = [
  { name: 'Interval', type: 'interval' }, // interval = do every (interval) as second -> set interval=20, times = [], days=["*"]
  { name: 'Specific Times', type: 'specific_times' }, // specific_times = do at specific time -> set in times = ["10:00", "11:00" ], days=["*"], interval=null, type="o"
  { name: 'Time Range', type: 'time_range' }, // time_range = from 8 AM-> 15 PM do very 30 second -> set in times = ["8..15"] , interval = 30, days=["*"] , type="o"
  { name: 'Specific Day', type: 'specific_day' }, // specific_day = run 1 day in every month on 4th at 10PM -> set in times = ["22:00"], interval=null, days=["4"] , type ="o"
  { name: 'Last Day', type: 'last_day' } // last_day = last day of every month at 9AM-> set times =["09:00"], interval=null, days=['last_day'], type="o"
];

export const SCHEDULE_DATE_TYPE = {
  INTERVAL: 'interval',
  SPECIFIC_TIME: 'specific_times',
  TIME_RANGE: 'time_range',
  SPECIFIC_DAY: 'specific_day',
  LAST_DAY: 'last_day'
};

export const HIDDEN_JOB_TYPE = [
  {
    name: 'Unhidden',
    type: 'unhidden'
  },
  {
    name: 'Hidden',
    type: 'hidden'
  }
];

export const JOB_PREACTION_TYPE = {
  ADD_NEW_JOB: 'ADDNEWJOB',
  UPDATE_JOB: 'UPDATEJOB'
};

// Injection cmd
export const INJECTION_COMMAND = [
  /[;&|`$(){}[\]\\]/,
  /\.\./,
  /[;&|`$(){}[\]\\<>]/,
  /\bfunction\s+\w*\(/i,
  /=>\s*{/,
  /\b(if|for|while|switch)\s*\(/i,
  /\bnew\s+\w*\(/i,
  /[\w$]+\s*:\s*function\s*\(/i,
  // Potentially dangerous JavaScript functions and methods
  /\balert\s*\(/i,
  /\beval\s*\(/i,
  /\bdocument\.write\s*\(/i,
  /\bsetTimeout\s*\(/i,
  /\bsetInterval\s*\(/i,
  // Console methods
  /\bconsole\.(log|error|warn|info|debug|table|time)\s*\(/i,
  // DOM manipulation
  /\bdocument\.(getElementById|getElementsByClassName|getElementsByTagName|querySelector|querySelectorAll)\s*\(/i,
  /\bdocument\.createElement\s*\(/i,
  /\.innerHTML\s*=/i,
  /\.outerHTML\s*=/i,
  /\.insertAdjacentHTML\s*\(/i,
  // Browser objects and APIs
  /\bwindow\.+\w*\(/i,
  /\blocation\.+\w*\(/i,
  /\bnavigator\.+\w*\(/i,
  /\bhistory\.+\w*\(/i,
  /\blocalStorage\.+\w*\(/i,
  /\bsessionStorage\.+\w*\(/i,
  /\bIndexedDB\.+\w*\(/i,
  /\bfetch\s*\(/i,
  /\bXMLHttpRequest\b/i,
  // HTML event attributes
  /\bon\w+\s*=/i,
  /\b(onclick|onmouseover|onload|onsubmit|onkeyup|onchange)\s*=/i,
  // JavaScript event handling
  /\.addEventListener\s*\(/i,
  /\.removeEventListener\s*\(/i,
  /\.on\w+\s*=/i,
  /\.(onerror|onload|onclick)\s*=/i,
  // Additional risky patterns
  /<script/i,
  /javascript:/i,
  /data:/i,
  /\bpostMessage\s*\(/i,
  /\bObject\.assign\s*\(/i,
  /\b__proto__\s*=/i,
  /\bObject\.setPrototypeOf\s*\(/i
];

/**
 * @attribute sitename - `string`
 * @attribute env - `string`
 * @attribute btnText - `string`
 * @attribute phone - `string`
 * @attribute email - `string`
 * @attribute dialog - `{ [key: string]: IAbmntDialogContent }`
 */
export interface IAbmntLoginFormInfo {
  sitename: string;
  env: string;
  btnText: string;
  phone: string;
  email: string;
  dialog: { [key: string]: IAbmntLoginDialogContent };
}

/**
 * @attribute title - `string`
 * @attribute content - `Array<IAbmntLoginSubDialogContent>`
 * @attribute btnTitle - `string | undefined`
 */
export interface IAbmntLoginDialogContent {
  title: string;
  content: Array<IAbmntLoginSubDialogContent>;
  btnTitle?: string;
}

/**
 * @attribute id - `string`
 * @attribute title - `string`
 * @attribute desc - `string`
 * @attribute state - `string | undefined`
 */
export interface IAbmntLoginSubDialogContent {
  id: number;
  title: string;
  desc: string;
  state?: string;
}

/**
 * @attribute interval - `string`
 * @attribute amount - `number`
 * @attribute isDefault - `boolean`
 * @attribute ip - `string`
 * @attribute port - `string`
 */
export interface IAbmntInterval {
  interval: string;
  amount: number;
  isDefault: boolean;
  ip: string;
  port: string;
}

/**
 * @attribute serverName - `string`
 * @attribute host - `string`
 * @attribute port - `number`
 */
export interface IAbmntServer {
  serverName: string;
  host?: string;
  port?: number;
}

/**
 * @attribute modifiedAt - Date
 * @attribute data - any
 */
export interface IDefaultValueChange {
  modifiedAt: Date;
  data: any;
}

/**
 * @attribute appName - `string`
 * @attribute header - `IAbmntHeader`
 * @attribute loginForm - `IAbmntLoginFormInfo`
 */
export interface IAbmntLoginInfo {
  appName: string;
  header: IAbmntHeader;
  loginForm: IAbmntLoginFormInfo;
}

/**
 * @attribute icon - `string`
 */
export interface IAbmntHeader {
  icon: string;
}

/**
 * @attribute sitename - `string`
 * @attribute env - `string`
 * @attribute btnText - `string`
 * @attribute phone - `string`
 * @attribute email - `string`
 * @attribute dialog - `{ [key: string]: IAbmntLoginDialogContent }`
 */

export interface IAbmntLoginFormInfo {
  sitename: string;
  env: string;
  btnText: string;
  phone: string;
  email: string;
  dialog: { [key: string]: IAbmntLoginDialogContent };
}

/**
 * @attribute title - `string`
 * @attribute content - `Array<IAbmntLoginSubDialogContent>`
 * @attribute btnTitle - `string | undefined`
 */
export interface IAbmntLoginDialogContent {
  title: string;
  content: Array<IAbmntLoginSubDialogContent>;
  btnTitle?: string;
}

/**
 * @attribute id - `string`
 * @attribute title - `string`
 * @attribute desc - `string`
 * @attribute state - `string | undefined`
 */
export interface IAbmntLoginSubDialogContent {
  id: number;
  title: string;
  desc: string;
  state?: string;
}

export type AbmntSafeType = SafeHtml | SafeStyle | SafeScript | SafeUrl | SafeResourceUrl;
