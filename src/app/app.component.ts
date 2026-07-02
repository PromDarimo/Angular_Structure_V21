import { Component, signal, inject } from '@angular/core';
import { AbmntStaticService } from './services/static.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  standalone: false
})
export class AppComponent {
  protected readonly title = signal('angular-structure');

  private readonly _staticService = inject(AbmntStaticService);

  ngOnInit(): void {
    this._staticService.fetchMockApiData()
      .subscribe((res) => {
        console.log(res);
      })
  }
}
