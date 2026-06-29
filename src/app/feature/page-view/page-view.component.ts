import {Component, input} from '@angular/core';
import {PageModel} from '../../api/document-api.interfaces';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-page-view',
  templateUrl: './page-view.component.html',
  styleUrl: './page-view.component.scss',
  imports: [FormsModule],
})
export class PageViewComponent {
  public page = input.required<PageModel>();
}
