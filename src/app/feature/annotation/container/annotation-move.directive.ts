import {
  Directive,
  ElementRef,
  HostListener,
  inject,
  input,
  Renderer2,
} from '@angular/core';
import {setupMouseDrag} from '../../page-view/utils';
import {Annotation} from '../interfaces';
import {ScaleService} from '../../scale/scale.service';

@Directive({
  selector: '[appAnnotationMove]',
})
export class AnnotationMoveDirective {
  private renderer = inject(Renderer2);
  private elementRef = inject(ElementRef<HTMLElement>);
  private scaleService = inject(ScaleService);

  annotation = input.required<Annotation>({alias: 'appAnnotationMove'});

  @HostListener('mousedown', ['$event'])
  onMouseDown(event: MouseEvent): void {
    event.stopPropagation();

    const target = event.target as HTMLElement;

    if (!target.closest('textarea, input, button')) {
      event.preventDefault();
    }

    const container = this.elementRef.nativeElement.offsetParent as HTMLElement;
    const rect = container.getBoundingClientRect();

    const start = this.getPoint(event, rect);

    const shiftX = start.x - this.annotation().relativeX();
    const shiftY = start.y - this.annotation().relativeY();

    setupMouseDrag(this.renderer, (move: MouseEvent) => {
      const current = this.getPoint(move, rect);

      this.annotation().relativeX.set(current.x - shiftX);
      this.annotation().relativeY.set(current.y - shiftY);
    });
  }

  private getPoint(event: MouseEvent, rect: DOMRect): { x: number; y: number } {
    const scale = this.scaleService.scale();

    return {
      x: (event.clientX - rect.left) / scale,
      y: (event.clientY - rect.top) / scale,
    };
  }
}
