import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbmntNumberFormatDirective } from './number-format.directive';
import { AbmntIgnoreDuplSpacesDirective } from './no-space.directive';

const _components = [
  AbmntIgnoreDuplSpacesDirective,
  AbmntNumberFormatDirective
];

const _exports = [
  AbmntIgnoreDuplSpacesDirective,
  AbmntNumberFormatDirective
];

@NgModule({
  declarations: _components,
  imports: [CommonModule],
  exports: _exports
})
export class AbmntSharedDirectiveModule {}
