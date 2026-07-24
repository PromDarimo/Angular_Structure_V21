export const USER_COOKIE = 'user';
export const USER_ROLE_COOKIE = 'role';
export const THEME_COOKIE = 'theme';
export const INTERVAL_COOKIE = 'interval';
export const LINUX_SERVER_COOKIE = 'linux';
export const REST_API_SERVER_COOKIE = 'rest_api';

/**
 * @attribute name - `string`
 * @attribute value - `string`
*/
export interface IAbmntSecureCookie {
  name: string;
  value: string;
}
