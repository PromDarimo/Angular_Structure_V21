/* eslint-disable @typescript-eslint/no-explicit-any */
import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, inject, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { first, get, isEmpty, trim } from 'lodash-es';
import { NgxSpinnerService } from 'ngx-spinner';
import { filter, finalize, mergeMap, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { nvl, toCamelCaseHash } from '../../common/helper';
import { ABA_WHITE_ICO, GLOBE_ICO } from '../../common/svg';
import { IAbmntResponse } from '../../models/authentication';
import { IAbmntSecureCookie } from '../../models/cookie';
import { EMPTY_STRING, HOMEPAGE_ROUTE, IAbmntLoginFormInfo, IAbmntLoginInfo, MONITORING_SPINNER } from '../../models/main';
import { UI_THEME_TYPE } from '../../models/nav-header';
import { AbmntStaticService } from '../../service/abmnt-static.service';
import { AuthService } from '../../service/auth.service';
import { AbmntCookieService } from '../../service/cookie.service';
import { AbmntMonitoringService } from '../../service/monitoring.service';
import { AbmntTokenStorageService } from '../../service/token-storage.service';
import { AbmntDialogComponent } from './abrd-dialog/abmnt-dialog.component';

const PWD_LENGTH = 8;

@Component({
  selector: 'abmnt-login',
  standalone: false,
  templateUrl: './abmnt-login.component.html',
  styleUrl: './abmnt-login.component.scss'
})
export class AbmntLoginComponent implements AfterViewInit {
  @ViewChild('userAdRef') userAdRef!: ElementRef<HTMLInputElement>;
  @ViewChild('passwordRef') passwordRef!: ElementRef<HTMLInputElement>;

  loginForm!: IAbmntLoginFormInfo;
  formGroup!: FormGroup;
  globeIcon = GLOBE_ICO;
  loginInfo!: any;
  siteName!: string;
  env = environment.ENV;
  phone!: string;
  email!: string;
  contactInfo!: string;
  dialogInfo: any;
  abaIcon = ABA_WHITE_ICO;

  get userAd() {
    return this.formGroup?.get('username');
  }

  get password() {
    return this.formGroup?.get('password');
  }

  private readonly _cdr = inject(ChangeDetectorRef);
  private readonly _router = inject(Router);
  private readonly _authService = inject(AuthService);
  private readonly _cookieService = inject(AbmntCookieService);
  private readonly _tokenStorageService = inject(AbmntTokenStorageService);
  private readonly _spinnerService = inject(NgxSpinnerService);
  private readonly _monitoringStaticServer = inject(AbmntStaticService);
  private readonly _monitoringService = inject(AbmntMonitoringService);
  private readonly _dialog = inject(MatDialog);

  constructor() {
    this._loadStaticContent();
    this._initFormGroup();
    this._monitoringService.init('');
  }

  ngAfterViewInit(): void {
    this.userAdRef?.nativeElement.focus();
    this._cdr.detectChanges();
  }

  onInputChange(value: any) {
    this.password?.setValue(trim(value));
  }

  submit(event: Event) {
    event.preventDefault();
    (event.target as HTMLElement).querySelector('button')?.blur();
    this._spinnerService.show(MONITORING_SPINNER);
    this.passwordRef?.nativeElement.blur();
    this.userAdRef?.nativeElement.blur();
    this.userAd?.setValue(trim(this.userAd.value));
    const _data = this.formGroup.value;
    this._authService.login(_data)
      .pipe(
        mergeMap(this._afterSuccessLogin.bind(this)),
        finalize(() => this._spinnerService.hide(MONITORING_SPINNER))
      ).subscribe();
  }

  openDialog(item: any) {
    this._dialog.open(AbmntDialogComponent, {
      data: item,
      disableClose: false,
      autoFocus: false,
      panelClass: 'abmnt__dialog_info'
    });
  }

  private _afterSuccessLogin(res: IAbmntResponse) {
    const { data, error } = toCamelCaseHash(res);

    if (!isEmpty(error)) {
      return of(null);
    }

    this._updateTokenStorageAndCookie(data);
    this._router.navigate([HOMEPAGE_ROUTE]);

    return of(res);
  }

  private _updateTokenStorageAndCookie(data: IAbmntResponse) {
    const { token, secureCookieName, secureCookieValue } = this._authService.getData(data);
    const _secure: IAbmntSecureCookie = { name: secureCookieName, value: secureCookieValue };
    this._cookieService.updateUserAndSecure(this.userAd?.value, _secure);
    const _defaultTheme = this._cookieService.getTheme();
    this._cookieService.setThemeCookie(nvl(_defaultTheme, UI_THEME_TYPE.LIGHT_MODE));
    this._tokenStorageService.saveToken(token);
  }

  private _initFormGroup() {
    const forms = {
      username: new FormControl(EMPTY_STRING, [Validators.required]),
      password: new FormControl(EMPTY_STRING, [Validators.required, Validators.minLength(PWD_LENGTH)])
    };

    this.formGroup = new FormGroup(forms);
  }

  private _loadStaticContent() {
    const _sub$ = this._monitoringStaticServer.fetchLoginInfo()
      .pipe(filter((res: any) => !isEmpty(res)))
      .subscribe((res: IAbmntLoginInfo) => {
        this.loginInfo = res;
        this._setInfo(res);
        this._cdr.detectChanges();
        setTimeout(() => _sub$.unsubscribe());
      });
  }

  private _setInfo({ loginForm: { email, phone, env, sitename, dialog } }: IAbmntLoginInfo) {
    this.phone = phone;
    this.email = email;
    this.env = env;
    this.siteName = sitename;
    const _dlgLists = get(this.loginInfo, 'loginForm.dialog.dlg3.content', []);
    this.dialogInfo = dialog;
    const _desc = get(first(_dlgLists), 'desc', EMPTY_STRING);
    this.contactInfo = nvl(_desc, 'If you have any problems with login process, please contact:');
  }
}
