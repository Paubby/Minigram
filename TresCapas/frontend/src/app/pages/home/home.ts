import { Component, inject, signal } from '@angular/core';
import { RestApiService } from '../../services/rest-api.service';
import { Post } from '../../components/post/post';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, of, switchMap } from 'rxjs';

@Component({
  imports: [Post],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {

  private readonly api: RestApiService = inject(RestApiService);

  /** Mismo patrón que los comentarios: subir el contador recarga la lista */
  private readonly reloadTrigger = signal(0);

  posts = toSignal(
    toObservable(this.reloadTrigger).pipe(
      switchMap(() => this.api.listPosts()),
      catchError(() => of([] as any[])),
    ),
    { initialValue: [] as any[] },
  );

  reload(): void {
    this.reloadTrigger.update((n) => n + 1);
  }
}
