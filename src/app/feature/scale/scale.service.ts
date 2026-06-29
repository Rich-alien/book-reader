import {Injectable, signal} from '@angular/core';
import {SCALE_MAX, SCALE_MIN, SCALE_STEP} from './consts';

@Injectable()
export class ScaleService {
  #scale = signal<number>(1);
  public scale = this.#scale.asReadonly();

  public zoomIn(): void {
    this.#scale.update(val => Math.min(val + SCALE_STEP, SCALE_MAX));
  }

  public zoomOut(): void {
    this.#scale.update(val => Math.max(val - SCALE_STEP, SCALE_MIN));
  }
}
