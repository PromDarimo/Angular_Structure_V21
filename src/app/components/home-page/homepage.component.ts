import { Component, OnInit, inject } from '@angular/core';
import { AbmntStaticService } from '../../services/static.service';

@Component({
  selector: 'app-home-page',
  standalone: false,
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.scss'
})
export class HomePageComponent implements OnInit {
  isTest = true;

  private readonly _staticService = inject(AbmntStaticService);

  // eslint-disable-next-line @angular-eslint/no-empty-lifecycle-method
  ngOnInit(): void {
    // this._staticService.fetchMockApiData()
    //   .subscribe((res) => {
    //     console.log(res);
    //   })
  }
}
