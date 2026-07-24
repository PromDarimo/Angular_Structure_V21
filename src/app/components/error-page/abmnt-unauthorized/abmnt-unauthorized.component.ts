import { Component } from '@angular/core';
import { ERROR_401_SVG } from '../../../common/svg';
import { Router } from '@angular/router';
import { LOGIN_ROUTE } from '../../../models/main';

@Component({
  selector: 'abmnt-abmnt-unauthorized',
  standalone: false,
  templateUrl: './abmnt-unauthorized.component.html',
  styleUrl: './abmnt-unauthorized.component.scss'
})
export class AbmntUnauthorizedComponent {
  error401Icon: string = ERROR_401_SVG;

  constructor(private readonly _router: Router) {}

  gotoLogin() {
    this._router.navigate([LOGIN_ROUTE]);
  }
}
