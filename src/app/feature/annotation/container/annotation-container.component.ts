import {Component, computed, inject, input} from '@angular/core';

import {FormsModule} from '@angular/forms';
import {Annotation} from '../interfaces';
import {AnnotationMoveDirective} from './annotation-move.directive';
import {AnnotationService} from '../annotation.service';
import {NgComponentOutlet} from '@angular/common';
import {AnnotationFactory} from './annotation-factory';

@Component({
  selector: 'app-annotation-container',
  templateUrl: './annotation-container.component.html',
  styleUrl: './annotation-container.component.scss',
  imports: [FormsModule, AnnotationMoveDirective, NgComponentOutlet],
})
export class AnnotationContainerComponent {
  private annotationService = inject(AnnotationService);
  private annotationFactory = inject(AnnotationFactory);

  annotation = input.required<Annotation>();

  readonly annotationComponent = computed(() =>
    this.annotationFactory.getComponent(this.annotation())
  );


  protected delete($event: MouseEvent, id: number): void {
    $event.preventDefault();
    this.annotationService.deleteAnnotation(id);
  }
}
