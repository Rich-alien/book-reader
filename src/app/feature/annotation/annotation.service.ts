import {Injectable, signal} from '@angular/core';
import {Annotation} from './interfaces';

@Injectable()
export class AnnotationService {
  #annotations = signal<Annotation[]>([]);
  #isAnnotationActive = signal(false);

  annotations = this.#annotations.asReadonly();
  isAnnotationActive = this.#isAnnotationActive.asReadonly();

  addAnnotation(annotation: Annotation): void {
    this.#annotations?.update((list) => [...list, annotation]);
  }

  deleteAnnotation(id: number): void {
    this.#annotations.update(list =>
      list.filter(a => a.id !== id)
    );
  }

  toggleAnnotation(): void {
    this.#isAnnotationActive.update(state => !state);
  }
}
