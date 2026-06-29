import {Component, inject} from '@angular/core';
import {AnnotationService} from '../annotation.service';
import {ButtonComponent} from '../../../ui/button/button.component';

@Component({
  selector: 'app-annotation-tools',
  templateUrl: './tools.component.html',
  styleUrl: './tools.component.scss',
  imports: [
    ButtonComponent
  ]
})
export class ToolsComponent {
  private annotationService = inject(AnnotationService);

  protected isAnnotationActive = this.annotationService.isAnnotationActive;

  protected toggleAnnotationState(): void {
    this.annotationService.toggleAnnotation();
  }
}
