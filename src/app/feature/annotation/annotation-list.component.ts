import {Component, inject} from '@angular/core';
import {AnnotationContainerComponent} from './container/annotation-container.component';
import {AnnotationService} from './annotation.service';

@Component({
  selector: 'app-annotation-list',
  imports: [AnnotationContainerComponent],
  template: `
    @if (annotations(); as annotations) {
      @for (annotation of annotations; track annotation.id) {
        <app-annotation-container [annotation]="annotation"></app-annotation-container>
      }
    }`,
})
export class AnnotationListComponent {
  private annotationService = inject(AnnotationService);

  protected annotations = this.annotationService.annotations;
}
