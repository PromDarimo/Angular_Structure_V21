import { Component } from '@angular/core';
import { ERROR_404_SVG } from '../../../common/svg';
import { Router } from '@angular/router';
import { LOGIN_ROUTE } from '../../../models/main';

@Component({
  selector: 'abmnt-abmnt-not-found',
  standalone: false,
  templateUrl: './abmnt-not-found.component.html',
  styleUrl: './abmnt-not-found.component.scss'
})
export class AbmntNotFoundComponent {
  error404Icon: string = ERROR_404_SVG;

  constructor(private readonly _router: Router) {}

  gotoSite() {
    this._router.navigate([LOGIN_ROUTE]);
  }
}
