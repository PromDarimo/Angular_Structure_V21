import { Component, inject, OnInit, signal } from '@angular/core';
import { AbmntStaticService } from './services/static.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  standalone: false
})
export class AppComponent implements OnInit {
  protected readonly title = signal('angular-structure');

  private readonly _staticService = inject(AbmntStaticService);

  ngOnInit(): void {
    this._staticService.fetchMockApiData().subscribe(res => {
      // eslint-disable-next-line no-console
      console.log(res);
    });
  }
}
