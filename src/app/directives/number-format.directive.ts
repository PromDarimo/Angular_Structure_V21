import {
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  Output,
  SimpleChanges
} from '@angular/core';
import { includes, isNil, replace, split, toNumber, trim, truncate } from 'lodash-es';
import { nvl } from '../common/helper';
import { DOT_SYMBL, EMPTY_STRING, HYPHEN_SYSMBL, IDefaultValueChange, ZERO_NUMBER } from '../models/main';
import { COMMA_REGX, DEGIT_REGEX, ENDING_ZERO_REGEX, LEADING_ZERO_REGEX, NOT_NUMBER_REGEX } from '../models/regx';

const ZERO = 0;

@Directive({
  selector: '[abmntNumberFormat]',
  standalone: false
})
export class AbmntNumberFormatDirective implements OnChanges {
  @Input() field!: any;
  @Input() defaultValue!: IDefaultValueChange;

  @Output() inputChanged = new EventEmitter<string>();

  private _real = EMPTY_STRING;

  /**
  * Listener input
  */
  @HostListener('input', ['$event']) onInput(event: any) {
    this._handleInputValue(event);
  }

  @HostListener('keydown', ['$event']) onKeyDown(event: any) {
    this._handleKeyDown(event);
  }

  @HostListener('focusin', ['$event']) onFocusin(event: any) {
    this._handleFocusin(event);
  }

  @HostListener('focusout', ['$event']) onFocusout(event: any) {
    this._handleFocusout(event);
  }

  constructor(private readonly _hostElement: ElementRef) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['defaultValue']) {
      this._setFormattedDefaultValue(this.defaultValue.data);
    }
  }

  private _setFormattedDefaultValue(defaultValue: string) {
    let _formattedValue = EMPTY_STRING;
    if (nvl(defaultValue, EMPTY_STRING) !== EMPTY_STRING) {
      _formattedValue = this._getValueFormatter(defaultValue);
    }

    this._setRealValue(defaultValue);
    this._hostElement.nativeElement.value = _formattedValue;
  }

  private _handleInputValue(event: KeyboardEvent) {
    event.preventDefault();
    event.stopPropagation();

    const _input = event.target as HTMLInputElement;
    const _value = trim(_input.value);

    const _formattedValue = this._getFormattedValue(_value);

    let _realValue = _value;
    const _isHasHyphen = includes(_realValue, HYPHEN_SYSMBL);

    if (this.field?.formatNumber === 'number') {
      _realValue = _isHasHyphen ? replace(_realValue, HYPHEN_SYSMBL, EMPTY_STRING) : _realValue;
      _realValue = this._getTypeNumberValue(_realValue);
      _realValue = _isHasHyphen && _realValue !== '0' ? `${HYPHEN_SYSMBL}${_realValue}` : _realValue;
    }

    _realValue = this._getPreventHyphen(_realValue);
    _realValue = this._getPreventNullBeforeDot(_realValue);

    this._setRealValue(_realValue);
    _input.value = _formattedValue;
  }

  private _getPreventNullBeforeDot(value: string) {
    if (includes(value, DOT_SYMBL)) {
      const { beforeDot, afterDot } = this._getSplittedValues(value);
      return `${nvl(beforeDot, '0')}${DOT_SYMBL}${afterDot}`;
    }

    return value;
  }

  private _getPreventHyphen(value: string) {
    return value === HYPHEN_SYSMBL ? EMPTY_STRING : value;
  }

  private _getTypeNumberValue(value: string) {
    if (includes(value, DOT_SYMBL)) {
      const _decimalPlaces = this._getDecimalPlaces();
      let { beforeDot, afterDot } = this._getSplittedValues(value);

      beforeDot = this._getTruncateValue(beforeDot);
      beforeDot = nvl(beforeDot, EMPTY_STRING);
      afterDot = this._truncateValue(afterDot, _decimalPlaces);
      afterDot = nvl(afterDot, EMPTY_STRING);

      return `${beforeDot}${DOT_SYMBL}${afterDot}`;
    }

    return this._getTruncateValue(value);
  }

  private _getTruncateAfterDot(value: any) {
    let { beforeDot, afterDot } = this._getSplittedValues(value);

    afterDot = nvl(afterDot, EMPTY_STRING);
    afterDot = afterDot === EMPTY_STRING ? afterDot : `${DOT_SYMBL}${afterDot}`;

    return `${beforeDot}${afterDot}`;
  }

  private _getSplittedValues(value: any) {
    const [beforeDot, afterDot] = split(value, DOT_SYMBL);
    return { beforeDot, afterDot };
  }

  private _getTruncateValue(value: any) {
    const maxSize = toNumber(this.field?.size) || ZERO;
    return this._truncateValue(value, maxSize);
  }

  private _handleFocusin(event: any) {
    const _input = event.target as HTMLInputElement;
    const _value = this._getFocusinValue(_input.value);

    _input.value = _value;
  }

  /** format value on focusin */
  private _getFocusinValue(value: string): string {
    let [_beforeDot, _afterDot] = split(value, DOT_SYMBL);
    _afterDot = replace(_afterDot, ENDING_ZERO_REGEX, EMPTY_STRING);

    if (nvl(_afterDot, EMPTY_STRING) === EMPTY_STRING) {
      return _beforeDot;
    }

    return `${_beforeDot}${DOT_SYMBL}${_afterDot}`;
  }

  private _handleFocusout(event: any) {
    const _input = event.target as HTMLInputElement;
    let _value = trim(_input.value);

    if (nvl(_value, EMPTY_STRING) !== EMPTY_STRING) {
      _value = this._getValueFormatter(_value);
      _input.value = _value;
    }
  }

  private _handleKeyDown(event: any) {
    if (event.ctrlKey && (event.key === 'c' || event.key === 'v' || event.key === 'a' || event.key === 'x')) {
      return true;
    }

    const _isNumericInput = DEGIT_REGEX.test(event.key) ||
    includes([
      'Backspace',
      'Delete',
      'ArrowLeft',
      'ArrowRight',
      'Tab',
      'Enter'
    ], event.key);

    if (!_isNumericInput) {
      event.preventDefault();
    }

    return _isNumericInput;
  }

  /**
   * @params value - '122' *input's value
   * @return string value
   *
   * will separate as _beforeDot and _afterDot
   * will format _beforeDot with this @function _getFormattedBeforeDot
   * will format by combine value using conditions in this @function _getFormattedFocusoutValue
   * get new value and check if negative then return
   *
   * @PURPOSE Format value after focusout
   *
  */
  private _getValueFormatter(value: any): string {
    let _value = this._toNumberFormatter(value);
    let [_beforeDot, _afterDot] = split(_value, DOT_SYMBL);

    _beforeDot = this._getFormattedBeforeDot(_beforeDot);
    _afterDot = this._toInteger(_afterDot) as any;
    _afterDot = nvl(_afterDot, EMPTY_STRING);
    _value = this._getFormattedFocusoutValue(_beforeDot, _afterDot);

    const newValue = this._getValueAfterFocusout(_value);

    return this._getValueAfterCheckNegative(value, newValue);
  }

  /**
   * @params value - '122' *input's value
   * @return string value
   * 
   * will format by field's size and remove leading zero
   * 
   * @PURPOSE Format only beforeDot numbers
   * 
  */
  private _getFormattedBeforeDot(value: string): string {
    const _maxSize = toNumber(this.field?.size) || 0;
    let beforeDot = this._toInteger(value) as any;

    beforeDot = this._truncateValue(beforeDot, _maxSize);

    return replace(beforeDot, LEADING_ZERO_REGEX, EMPTY_STRING); // remove leading zero number
  }

  /**
   * @params value - '122' *input's value
   * @return string value
   * 
   * check whether to return as formatted decimal or integer
   * 
   * @PURPOSE How value should be formatted after focusout
   * 
  */
  private _getValueAfterFocusout(value: string): string {
    const [beforeDot, afterDot] = split(value, DOT_SYMBL);

    if (nvl(afterDot, EMPTY_STRING) === EMPTY_STRING) {
      return beforeDot;
    }

    return `${beforeDot}${DOT_SYMBL}${afterDot}`;
  }

  private _getValueAfterCheckNegative(oldValue: string, newValue: string): string {
    if (this._isEnabledNegative() && oldValue.charAt(0) === HYPHEN_SYSMBL) {
      let { beforeDot, afterDot } = this._getSplittedValues(newValue);
      afterDot = nvl(afterDot, EMPTY_STRING) === EMPTY_STRING ? EMPTY_STRING : `${DOT_SYMBL}${afterDot}`;
      return beforeDot === '0' ? `${beforeDot}${afterDot}` : `${HYPHEN_SYSMBL}${newValue}`;
    }

    return newValue;
  }

  /**
   * @params beforeDot - '122'
   * @params afterDot - '122'
   * @return string value
   * 
   * @NOTE `_decimalPlaces` => decimal length
   * @NOTE if beforeDot = EMPTY_STRING => beforeDot = ZERO
   * 
   * @case_1 has decimalplaces
   * this case will check if to expend zeros on afterDot
   * like if the afterDot `12` has 2 length and 5 decimalplaces it will at 3 more zeros after
   * Ex: (_decimalPlaces = 5) 12.12 => 12.12000
   * 
   * @case_2 if there is no afterDot
   * will return only beforeDot
   * 
   * @default
   * remove ending zero number from afterDot
   * concate before and afterDot with dot in the middle
   * 
   * @PURPOSE whether to format number as decimal and should add extra zeros or not
   * 
  */
  private _getFormattedFocusoutValue(beforeDot: string, afterDot: string): string {
    const _decimalPlaces = this._getDecimalPlaces();
    const _beforeDot = nvl(beforeDot, ZERO_NUMBER);

    switch (true) {
      case nvl(_decimalPlaces, EMPTY_STRING) !== EMPTY_STRING:
        afterDot = nvl(afterDot, EMPTY_STRING);
        afterDot = this._expendZeroNumber(afterDot, _decimalPlaces);
        return `${_beforeDot}${DOT_SYMBL}${afterDot}`;
      case nvl(afterDot, EMPTY_STRING) === EMPTY_STRING:
        return beforeDot;
      default:
        afterDot = replace(afterDot, ENDING_ZERO_REGEX, EMPTY_STRING);
        return `${_beforeDot}${DOT_SYMBL}${afterDot}`;
    }
  }

  /**
   * @params value - '122'
   * @params decimalPlace - 2
   * 
   * we allow expend zero number
   * 
   * if decimalPlace = 3 , value = 0.1
   * 
   * - formatNumber = 'number' => value = 0.1
   * 
  */
  private _expendZeroNumber(value: string, decimalPlace: number): string {
    if (decimalPlace === 0) {
      return EMPTY_STRING;
    } else {
      return value;
    }    
  }

  private _setRealValue(value: string) {
    this._real = this._toNumberFormatter(value);

    this.inputChanged.emit(this._real);
  }

  /**
   * @params value - '122' *input's value
   * @return string value
   * 
   * @PURPOSE Format value on user input
   * 
  */
  private _getFormattedValue(value: string): string {
    const _decimalPlaces = this._getDecimalPlaces();
    let [_beforeDot, _afterDot] = split(value, DOT_SYMBL);

    _afterDot = this._truncateValue(_afterDot, _decimalPlaces);
    _beforeDot = this._getValueBeforeDot(_beforeDot);

    const newValue = this._convertToInputNumber(_beforeDot, _afterDot, _decimalPlaces);

    return this._getValueAfterCheckNegative(value, newValue);
  }

  private _getValueBeforeDot(value: string): string {
    const { size } = nvl(this.field, {});
    const _maxSize = toNumber(size) || 0;
    let beforeDot = this._toInteger(value) as any;

    beforeDot = this._truncateValue(beforeDot, _maxSize);

    return nvl(beforeDot, EMPTY_STRING);
  }

  private _toNumberFormatter(value: string): string {
    return replace(value, COMMA_REGX, EMPTY_STRING);
  }

  private _isEnabledNegative(): boolean {
    return nvl(this.field?.negative, 'YES') === 'YES';
  }

  private _getDecimalPlaces(): number {
    const { decimalPlaces } = nvl(this.field, {});

    return nvl(decimalPlaces, 0);
  }

  /** convert value on input to number */
  private _convertToInputNumber(beforeDot: string, afterDot: string, decimalPlaces: number): string {
    if (isNil(afterDot) || (!isNil(afterDot) && decimalPlaces === 0)) {
      return beforeDot;
    }

    let after = this._toInteger(afterDot) as any;

    if (nvl(after, EMPTY_STRING) === EMPTY_STRING) {
      after = EMPTY_STRING;
    } else {
      after = this._truncateValue(after, decimalPlaces);
    }

    return `${beforeDot}${DOT_SYMBL}${after}`;
  }

  private _toInteger(value: string): string | null {
    if (nvl(value, EMPTY_STRING) === EMPTY_STRING) {
      return null;
    }

    return replace(value, NOT_NUMBER_REGEX, EMPTY_STRING);
  }

  private _truncateValue(value: string, maxSize: number): string {
    switch (true) {
      case isNil(value):
      case maxSize === 0:
      case (value.length <= maxSize):
        return value;
      case (value.length > maxSize):
        return truncate(value, { 'length': maxSize, 'omission': EMPTY_STRING });
      default:
        return value;
    }
  }
}
