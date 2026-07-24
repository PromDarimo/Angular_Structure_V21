export const TOKEN_KEY = `abmnt-auth-token`;
export const APP_NAME_KEY = 'app-name';

/**
 * @attribute `userId` - string
 * @attribute `password` - string
 */
export interface IAbmntLoginForm {
  username: string;
  password: string;
}

/**
 * @attribute `status` - string
 * @attribute `message` - Array<any>
 * @attribute `data` - Object
 * @attribute `error` - string
 */
export interface IAbmntResponse {
  status: string,
  message: Array<any>,
  data: {
    IssuedAt: string,
    Expired: string,
    Token: string,
    Roles: Array<any>,
    Error: string
  },
  error: string
}

/**
 * @attribute token - `string`
 * @attribute secureCookieName - `string`
 * @attribute secureCookieValue - `string`
 */
export interface IAbmntTokenStorage {
  token: string;
  secureCookieName: string;
  secureCookieValue: string;
}

/**
 * @attribute standardkey - `string`
 * @attribute jsEncryptKey - `string`
 * @attribute password - `string`
 */
export interface IAbmntGetSecurePasswordParams {
  standardkey: string;
  jsEncryptKey: string;
  password: string;
}

/**
 * @attribute date - `string`
 * @attribute standardKey - `string`
 * @attribute jsEncryptKey - `string`
 * @attribute userId - `string`
 * @attribute secureUser - `string`
 * @attribute securePassword - `string`
 */
export interface IAbmntAuthSecureData {
  date: string;
  standardKey: string;
  jsEncryptKey: string;
  username: string;
  secureUser: string;
  securePassword: string;
}

/**
 * @attribute reqTime - `string`
 * @attribute reqStat - `string`
 * @attribute secureUser - `string`
 * @attribute securePassword - `string`
 */
export interface IAbmntGetReqHashParams {
  reqTime: string;
  secureUser: string;
  securePassword: string;
}
