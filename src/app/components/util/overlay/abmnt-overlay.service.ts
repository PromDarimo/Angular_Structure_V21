import { Overlay, OverlayConfig, OverlayPositionBuilder, PositionStrategy } from '@angular/cdk/overlay';
import { ComponentPortal, ComponentType } from '@angular/cdk/portal';
import { ComponentRef, Injectable, Injector } from '@angular/core';
import { isNil } from 'lodash-es';
import {
    DEFAULT_CV_OVERLAY_CONFIG,
    GLOBAL_POSITION_STRATEGY,
    IAbmntAttachOverlayContainer,
    IAbmntOverlayConfig,
    NOT_FOUND_TARGET_ERROR_MSG,
    ORIGIN_POSITION_BOTTOM_CENTER,
    ORIGIN_POSITION_BOTTOM_END,
    ORIGIN_POSITION_TOP_CENTER,
    ORIGIN_POSITION_TOP_END
} from './abmnt-overlay';
import { AbmntOverlayRef } from './abmnt-overlay-ref';
import { OVERLAY_DATA } from './abmnt-overlay.token';

@Injectable()
export class AbmntOverlayService {
  constructor(
    private readonly _injector: Injector,
    private readonly overlay: Overlay
  ) {}

  open(component: ComponentType<unknown>, overlayConfig: IAbmntOverlayConfig) {
    // Override default configuration
    const config = { ...DEFAULT_CV_OVERLAY_CONFIG, ...overlayConfig };

    // Return an OverlayRef which is a PortalHost
    const overlayRef = this._createOverlay(config);

    // Instantiate remote control
    const ref = new AbmntOverlayRef(overlayRef);
    const _overlayComponent = this._attachDialogContainer({ component, overlayRef, config, ref });

    ref.componentInstance = _overlayComponent;

    return ref;
  }

  private _createOverlay(config: IAbmntOverlayConfig) {
    const overlayConfig = this._getOverlayConfig(config);
    return this.overlay.create(overlayConfig);
  }

  private _attachDialogContainer({ component, overlayRef, config, ref }: IAbmntAttachOverlayContainer): ComponentRef<any> {
    const _injector = this._createInjector(config, ref);
    const _containerPortal = new ComponentPortal(component, null, _injector);
    const containerRef: ComponentRef<any> = overlayRef.attach(_containerPortal);
    return containerRef.instance;
  }

  private _getOverlayConfig(config: IAbmntOverlayConfig): OverlayConfig {
    const positionStrategy = this._getPositionStrategy(config);
    return new OverlayConfig({
      ...config,
      hasBackdrop: config.hasBackdrop,
      backdropClass: config.backdropClass,
      panelClass: config.panelClass,
      scrollStrategy: this.overlay.scrollStrategies.block(),
      positionStrategy
    });
  }

  private _getPositionStrategy({ position, target }: IAbmntOverlayConfig): PositionStrategy {
    const positionStrategy = this.overlay.position();
    const _target = target as HTMLElement;

    switch (position) {
      case GLOBAL_POSITION_STRATEGY.TOP_LEFT:
        return positionStrategy.global().top().left();
      case GLOBAL_POSITION_STRATEGY.TOP_CENTER:
        return positionStrategy.global().top().centerVertically();
      case GLOBAL_POSITION_STRATEGY.TOP_RIGHT:
        return positionStrategy.global().top().right();
      case GLOBAL_POSITION_STRATEGY.BOTTOM_LEFT:
        return positionStrategy.global().bottom().left();
      case GLOBAL_POSITION_STRATEGY.BOTTOM_CENTER:
        return positionStrategy.global().bottom().centerVertically();
      case GLOBAL_POSITION_STRATEGY.BOTTOM_RIGHT:
        return positionStrategy.global().bottom().right();
      case GLOBAL_POSITION_STRATEGY.FLEXIBLE_CONNNECTED_TO_TOP:
        return this._getPositionFlexibleToTop(_target, positionStrategy);
      case GLOBAL_POSITION_STRATEGY.FLEXIBLE_CONNNECTED_TO_BOTTOM:
        return this._getPositionFlexibleToBottom(_target, positionStrategy);
      case GLOBAL_POSITION_STRATEGY.FLEXIBLE_CONNNECTED_TO_TOP_END:
        return this._getPositionFlexibleToTopEnd(_target, positionStrategy);
      case GLOBAL_POSITION_STRATEGY.FLEXIBLE_CONNNECTED_TO_BOTTOM_END:
        return this._getPositionFlexibleToBottomEnd(_target, positionStrategy);
      default:
        return positionStrategy.global().centerHorizontally().centerVertically();
    }
  }

  private _createInjector(config: IAbmntOverlayConfig, ref: AbmntOverlayRef): Injector {
    return Injector.create({
      providers: [
        { provide: AbmntOverlayRef, useValue: ref },
        { provide: OVERLAY_DATA, useValue: config.data }
      ],
      parent: this._injector
    });
  }

  private _getPositionFlexibleToBottom(
    target: HTMLElement,
    positionStrategy: OverlayPositionBuilder
  ): PositionStrategy {
    if (isNil(target)) {
      // eslint-disable-next-line no-console
      console.error(NOT_FOUND_TARGET_ERROR_MSG);
      return {} as PositionStrategy;
    }

    return positionStrategy.flexibleConnectedTo(target)
      .withPositions([ORIGIN_POSITION_BOTTOM_CENTER]);
  }

  private _getPositionFlexibleToBottomEnd(
    target: HTMLElement,
    positionStrategy: OverlayPositionBuilder
  ): PositionStrategy {
    if (isNil(target)) {
      // eslint-disable-next-line no-console
      console.error(NOT_FOUND_TARGET_ERROR_MSG);
      return {} as PositionStrategy;
    }

    return positionStrategy.flexibleConnectedTo(target)
      .withPositions([ORIGIN_POSITION_BOTTOM_END]);
  }

  private _getPositionFlexibleToTop(
    target: HTMLElement,
    positionStrategy: OverlayPositionBuilder
  ): PositionStrategy {
    if (isNil(target)) {
      // eslint-disable-next-line no-console
      console.error(NOT_FOUND_TARGET_ERROR_MSG);
      return {} as PositionStrategy;
    }

    return positionStrategy.flexibleConnectedTo(target)
      .withPositions([ORIGIN_POSITION_TOP_CENTER]);
  }

  private _getPositionFlexibleToTopEnd(
    target: HTMLElement,
    positionStrategy: OverlayPositionBuilder
  ): PositionStrategy {
    if (isNil(target)) {
      // eslint-disable-next-line no-console
      console.error(NOT_FOUND_TARGET_ERROR_MSG);
      return {} as PositionStrategy;
    }

    return positionStrategy.flexibleConnectedTo(target)
      .withPositions([ORIGIN_POSITION_TOP_END]);
  }
}
