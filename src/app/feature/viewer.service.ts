import {DestroyRef, inject, Injectable, Signal, signal} from '@angular/core';
import {Observable, switchMap, tap} from 'rxjs';
import {DocumentModel} from '../api/document-api.interfaces';
import {DocumentApiService} from '../api/document-api.service';
import {takeUntilDestroyed, toObservable} from '@angular/core/rxjs-interop';

@Injectable()
export class ViewerService {
  private documentApiService = inject(DocumentApiService);
  private destroyRef = inject(DestroyRef);

  #document = signal<DocumentModel | null>(null);
  public document = this.#document.asReadonly();

  connectDocumentId(documentId: Signal<number>): void {
    toObservable(documentId)
      .pipe(
        switchMap((docId) => this.loadDocument(docId)),
        takeUntilDestroyed(this.destroyRef),
      ).subscribe();
  }

  public loadDocument(docId: number): Observable<DocumentModel> {
    return this.documentApiService.getDocument(docId).pipe(
      tap((doc) => this.#document.set(doc)),
    );
  }
}
