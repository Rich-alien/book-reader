import {TextAnnotationComponent} from '../type/text/text-annotation.component';
import {Service, Type} from '@angular/core';
import {Annotation} from '../interfaces';

@Service()
export class AnnotationFactory {
  getComponent(annotation: Annotation): Type<unknown> {
    switch (annotation.type) {
      case 'text':
        return TextAnnotationComponent;
      default:
        throw new Error(`Unexpected value: ${annotation}`);
    }
  }
}
