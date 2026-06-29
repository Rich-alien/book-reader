import {Component, inject} from '@angular/core';
import {ScaleService} from './scale.service';
import {ButtonComponent} from '../../ui/button/button.component';

@Component({
  selector: 'app-scale',
  templateUrl: './scale.component.html',
  styleUrl: './scale.component.scss',
  imports: [
    ButtonComponent
  ]
})
export class ScaleComponent {
  private scaleService = inject(ScaleService);

  protected zoomIn(): void {
    this.scaleService.zoomIn();
  }

  protected zoomOut(): void {
    this.scaleService.zoomOut();
  }
}
