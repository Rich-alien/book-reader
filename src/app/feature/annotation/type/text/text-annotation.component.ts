import {Component, input} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {Annotation} from '../../interfaces';

@Component({
  selector: 'app-text-annotation',
  imports: [FormsModule],
  styleUrl: './text-annotation.component.scss',
  template: `<textarea class="text" [(ngModel)]="annotation().value"></textarea>`,
})
export class TextAnnotationComponent {
  annotation = input.required<Annotation>();
}
