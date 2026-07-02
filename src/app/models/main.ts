import { SafeHtml, SafeResourceUrl, SafeScript, SafeStyle, SafeUrl } from '@angular/platform-browser';

export const MONITORING_SPINNER = 'app-spinner';

export const EMPTY_STRING = '';
export const SPACE = ' ';
export const COMMA_SYMBL = ',';
export const HYPHEN_SYSMBL = '-';
export const DOT_SYMBL = '.';
export const DEFAULT_DECIMAL_PLACE = 2;
export const ZERO_NUMBER = '0';
export const SLASH_SYSMBL = '/';

export const LONG_DATE_TIME_FORMAT = 'DD/MM/YYYY HH:mm:ss';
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

// Routes
export const LOGIN_ROUTE = 'login';
export const HOMEPAGE_ROUTE = 'homepage';
export const ERROR_400 = '400';
export const ERROR_401 = '401';
export const ERROR_403 = '403';
export const ERROR_404 = '404';
export const ERROR_500 = '500';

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

export type AbmntSafeType = SafeHtml | SafeStyle | SafeScript | SafeUrl | SafeResourceUrl;

/**
 * @attribute modifiedAt - Date
 * @attribute data - any
 */
export interface IDefaultValueChange {
  modifiedAt: Date;
  data: any;
}
