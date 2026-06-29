import {Directive, HostListener, Renderer2, inject} from '@angular/core';
import {createAnnotation, setupMouseDrag} from '../page-view/utils';
import {AnnotationService} from './annotation.service';
import {ScaleService} from '../scale/scale.service';

@Directive({
  selector: '[appAnnotationDraw]',
})
export class AnnotationDrawDirective {
  private renderer = inject(Renderer2);
  private annotationService = inject(AnnotationService);
  private scaleService = inject(ScaleService);

  @HostListener('mousedown', ['$event'])
  onMouseDown(event: MouseEvent): void {
    if (!this.annotationService.isAnnotationActive()) {
      return;
    }

    event.preventDefault();

    const target = event.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    const scale = this.scaleService.scale();

    const dx = (event.clientX - rect.left) / scale;
    const dy = (event.clientY - rect.top) / scale;

    const annotation = createAnnotation('text', dx, dy);

    this.annotationService.addAnnotation(annotation);

    setupMouseDrag(this.renderer, (moveEvent: MouseEvent) => {
      const currentX = (moveEvent.clientX - rect.left) / scale;
      const currentY = (moveEvent.clientY - rect.top) / scale;

      const left = Math.min(dx, currentX);
      const top = Math.min(dy, currentY);
      const width = Math.abs(currentX - dx);
      const height = Math.abs(currentY - dy);

      annotation.relativeX.set(left);
      annotation.relativeY.set(top);
      annotation.relativeWidth.set(width);
      annotation.relativeHeight.set(height);
    });
  }
}
