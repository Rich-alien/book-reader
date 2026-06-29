import {Renderer2, signal} from '@angular/core';
import {Annotation, AnnotationType} from '../annotation/interfaces';

export function createAnnotation(
  type: AnnotationType,
  relativeX: number,
  relativeY: number,
): Annotation {
  return {
    id: Date.now(),
    type,
    relativeX: signal(relativeX),
    relativeY: signal(relativeY),
    relativeWidth: signal(0),
    relativeHeight: signal(0),
    value: signal(''),
  };
}

export function setupMouseDrag(
  renderer: Renderer2,
  onMove: (event: MouseEvent) => void,
  onEnd?: () => void,
): void {
  const unsubMove = renderer.listen('document', 'mousemove', onMove);
  const unsubUp = renderer.listen('document', 'mouseup', () => {
    unsubMove();
    unsubUp();
    onEnd?.();
  });
}
