import { Component, inject, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { RestApiService } from '../../services/rest-api.service';
import { firstValueFrom } from 'rxjs';

@Component({
  imports: [MatIconModule, MatButtonModule, MatFormFieldModule, MatInputModule],
  selector: 'app-create-post',
  styleUrl: './create-post.css',
  templateUrl: './create-post.html',
})
export class CreatePost {

  private readonly api = inject(RestApiService);
  private readonly router = inject(Router);

  caption = signal('');
  img = signal<File | null>(null);
  error = signal('');

  updateCaption(event: Event) {
    this.caption.set((event.target as HTMLInputElement).value);
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.img.set(input.files?.[0] ?? null);
  }

  async onSubmit() {
    this.error.set('');

    if (!this.caption()) { this.error.set('Escribe un pie de foto'); return; }
    if (!this.img()) { this.error.set('Elige una imagen'); return; }

    try {
      await firstValueFrom(this.api.createPost(this.caption(), this.img()!));
      this.router.navigateByUrl('/');   // vuelve al feed y se ve el post nuevo
    } catch (err: any) {
      console.error('Error al crear el post:', err);
      const msg = typeof err?.error === 'string' ? err.error : 'No se pudo crear el post';
      this.error.set(msg);
    }
  }
}
