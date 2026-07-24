import { OverlayRef } from '@angular/cdk/overlay';
import { ComponentType } from '@angular/cdk/portal';
import { AbmntOverlayRef } from './abmnt-overlay-ref';
import { EMPTY_STRING } from '../../../models/main';

export enum GLOBAL_POSITION_STRATEGY {
  TOP_LEFT,
  TOP_CENTER,
  TOP_RIGHT,
  BOTTOM_LEFT,
  BOTTOM_CENTER,
  BOTTOM_RIGHT,
  FLEXIBLE_CONNNECTED_TO_TOP,
  FLEXIBLE_CONNNECTED_TO_TOP_END,
  FLEXIBLE_CONNNECTED_TO_BOTTOM,
  FLEXIBLE_CONNNECTED_TO_BOTTOM_END,
  CENTER
}

/**
 * @attribute panelClass - string | Array<string>
 * @atrtibute hasBackdrop - string'
 * @atrtibute backdropClass - string
 * @attribute position - GLOBAL_POSITION_STRATEGY
 * @attribute target - HTMLElement use with FLEXIBLE_CONNNECTED_TO_TOP & FLEXIBLE_CONNNECTED_TO_BOTTOM
 * @atrtibute data
 * @atrtibute disableClose - boolean
 * @atrtibute exitAnimationDuration - number
*/
export interface IAbmntOverlayConfig {
  panelClass?: string | Array<string>;
  hasBackdrop?: boolean;
  backdropClass?: string;
  position?: GLOBAL_POSITION_STRATEGY;
  target?: HTMLElement;
  data?: any;
  disableClose?: boolean;
  /** Duration of the exit animation. Value number in miliseconds (e.g. 50). */
  exitAnimationDuration?: number;
}

export interface IAbmntAttachOverlayContainer {
  component: ComponentType<unknown>,
  overlayRef: OverlayRef,
  config: IAbmntOverlayConfig,
  ref: AbmntOverlayRef,
}

export const DEFAULT_CV_OVERLAY_CONFIG: IAbmntOverlayConfig = {
  hasBackdrop: true,
  backdropClass: EMPTY_STRING,
  panelClass: ['cdk-overlay-top-unset'],
  data: null,
  disableClose: true,
  exitAnimationDuration: 0
};

export const NOT_FOUND_TARGET_ERROR_MSG = 'Can not find [target] when use [flexibleConnectedTo]';

export const ORIGIN_POSITION_BOTTOM_CENTER: any = {
  originX: 'center',
  originY: 'bottom',
  overlayX: 'center',
  overlayY: 'bottom'
};

export const ORIGIN_POSITION_TOP_CENTER: any = {
  originX: 'center',
  originY: 'top',
  overlayX: 'center',
  overlayY: 'top'
};

export const ORIGIN_POSITION_TOP_END: any = {
  originX: 'end',
  originY: 'top',
  overlayX: 'end',
  overlayY: 'top'
};

export const ORIGIN_POSITION_BOTTOM_END: any = {
  originX: 'end',
  originY: 'bottom',
  overlayX: 'end',
  overlayY: 'top'
};

export type DIALOG_BOX_TYPE = 'ERROR' | 'WARNING' | 'INFO' | 'DISABLE' | 'ENABLE' | 'SUCCESS';

/**
 * @attribute title - string
 * @atrtibute content - string
 * @atrtibute type? - DIALOG_BOX_TYPE
 * @atrtibute allowRenderHTML? - boolean
 * @atrtibute isConfirmDialog? - isConfirmDialog
 */
export interface IDialogBoxInfo {
  title: string;
  content: string;
  code?: string;
  type?: DIALOG_BOX_TYPE;
  allowRenderHTML?: boolean;
  isConfirmDialog?: boolean;
  dismissTextButton?: string;
  acceptTextButton?: string;
  isRef?: boolean;
}

/**
 * @attribute panelClass - 
 * @atrtibute hasBackdrop - string'
 * @atrtibute backdropClass - string
 * @attribute position - GLOBAL_POSITION_STRATEGY
 * @attribute target - HTMLElement use with FLEXIBLE_CONNNECTED_TO_TOP & FLEXIBLE_CONNNECTED_TO_BOTTOM
 * @atrtibute data
 * @atrtibute disableClose - boolean
 * @atrtibute exitAnimationDuration - number
*/
export interface IAbmntOverlayConfig {
  panelClass?: string | Array<string>;
  hasBackdrop?: boolean;
  backdropClass?: string;
  position?: GLOBAL_POSITION_STRATEGY;
  target?: HTMLElement;
  data?: any;
  disableClose?: boolean;
  /** Duration of the exit animation. Value number in miliseconds (e.g. 50). */
  exitAnimationDuration?: number;
}

export enum CONFIRMATION_ACTION {
  ACCEPT = 'ACCEPT',
  DISMISS = 'DISMISS'
}
