import {
  Component,
  inject,
  input
} from '@angular/core';
import {PageViewComponent} from '../page-view/page-view.component';
import {ViewerService} from '../viewer.service';
import {ScaleService} from '../scale/scale.service';
import {AnnotationService} from '../annotation/annotation.service';
import {AnnotationDrawDirective} from '../annotation/annotation-draw.directive';
import {ScaleComponent} from '../scale/scale.component';
import {AnnotationListComponent} from '../annotation/annotation-list.component';
import {ToolsComponent} from '../annotation/tools/tools.component';
import {ButtonComponent} from '../../ui/button/button.component';

@Component({
  selector: 'app-doc-viewer',
  imports: [PageViewComponent, AnnotationDrawDirective, ScaleComponent, AnnotationListComponent, ToolsComponent, ButtonComponent],
  templateUrl: './doc-viewer.component.html',
  styleUrl: './doc-viewer.component.scss',
  providers: [ViewerService, ScaleService, AnnotationService],
})
export class DocViewerComponent {
  documentId = input.required<number>();

  private viewerService = inject(ViewerService);
  private annotationService = inject(AnnotationService);
  private scaleService = inject(ScaleService);

  protected document = this.viewerService.document;
  protected scale = this.scaleService.scale;

  constructor() {
    this.viewerService.connectDocumentId(this.documentId);
  }

  protected print(): void {
    console.warn(this.document(), this.annotationService.annotations())
  }
}
