import { Directive, HostListener, Input } from '@angular/core';
import { NgControl } from '@angular/forms';
import { first, replace } from 'lodash-es';
import { EMPTY_STRING, SPACE_SYSMBL } from '../models/main';
import { WHITE_SPACE } from '../models/regx';

@Directive({
  selector: '[abmntIgnoreDuplSpaces]',
  standalone: false
})
export class AbmntIgnoreDuplSpacesDirective {
  @Input() isSingleSpace!: boolean;
  
  constructor(private readonly _ngControl: NgControl) {}

  // Block typing spaces
  @HostListener('keydown', ['$event']) onKeyDown(event: KeyboardEvent) {
    if (event.code === 'Space' && !this.isSingleSpace) {
      event.preventDefault();
    }
  }

  // Clean pasted text (remove spaces)
  @HostListener('paste', ['$event']) onPaste(event: ClipboardEvent) {
    this._pasteDataEvent(event);
  }

  @HostListener('input', ['$event']) onInput(event: Event) {
    this._cleanSpace(event);
  }

  @HostListener('focusin', ['$event']) onFocusin(event: Event) {
    this._cleanSpace(event);
  }

  @HostListener('focusout', ['$event']) onFocusout(event: Event) {
    this._cleanSpace(event);
  }

  private _pasteDataEvent(event: ClipboardEvent) {
    event.preventDefault();
    const _pasted = event.clipboardData?.getData('text') || EMPTY_STRING;
    const _cleaned = this._allowSingleSpace(_pasted); 
    this._updateValue(_cleaned);
  }

  private _cleanSpace(event: Event) {
    const _input = event.target as HTMLInputElement;
    const _cleaned = this._allowSingleSpace(_input.value);
    this._updateValue(_cleaned);
  }

  private _updateValue(value: string) {
    this._ngControl.control?.setValue(value, { emitEvent: false });
  }

  private _allowSingleSpace(value: string) {
    if (this.isSingleSpace) {
      const _first = first(value);

      return _first === SPACE_SYSMBL ? EMPTY_STRING : replace(value, WHITE_SPACE, SPACE_SYSMBL);
    }
    
    return replace(value, WHITE_SPACE, EMPTY_STRING);
  }
}