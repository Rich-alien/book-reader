import {WritableSignal} from '@angular/core';

export type AnnotationType = 'text' | 'highlight' | 'image';

export interface Annotation {
  id: number;
  type: AnnotationType;
  relativeX: WritableSignal<number>;
  relativeY: WritableSignal<number>;
  relativeWidth: WritableSignal<number>;
  relativeHeight: WritableSignal<number>;
  value: WritableSignal<unknown>;
}
