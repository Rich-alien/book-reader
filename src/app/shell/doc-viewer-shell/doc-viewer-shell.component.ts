import {Component, input, numberAttribute} from '@angular/core';
import {DocViewerComponent} from '../../feature/doc-viewer/doc-viewer.component';

@Component({
  selector: 'app-doc-viewer-shell',
  imports: [DocViewerComponent],
  template: `
    <app-doc-viewer [documentId]="documentId()"/>`,
})
export class DocViewerShellComponent {
  documentId = input.required({transform: numberAttribute});
}
