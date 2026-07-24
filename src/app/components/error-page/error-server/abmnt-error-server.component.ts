import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ERROR_500_SVG } from '../../../common/svg';
import { LOGIN_ROUTE } from '../../../models/main';

@Component({
  selector: 'abmnt-abmnt-error-server',
  standalone: false,
  templateUrl: './abmnt-error-server.component.html',
  styleUrl: './abmnt-error-server.component.scss'
})
export class AbmntErrorServerComponent {
  error500Icon: string = ERROR_500_SVG;

  constructor(private readonly _router: Router) {}

  gotoSite() {
    this._router.navigate([LOGIN_ROUTE]);
  }
}
