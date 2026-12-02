import { Component, inject, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { RestApiService } from '../../services/rest-api.service';
import { firstValueFrom } from 'rxjs';

@Component({
  imports: [MatIconModule, MatButtonModule, MatFormFieldModule, MatInputModule, RouterLink],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {

  private readonly api = inject(RestApiService);
  private readonly router = inject(Router);

  hide = signal(true);
  username = signal('');
  email = signal('');
  password = signal('');
  error = signal('');

  updateUsername(event: Event) {
    this.username.set((event.target as HTMLInputElement).value);
  }

  updateEmail(event: Event) {
    this.email.set((event.target as HTMLInputElement).value);
  }

  updatePassword(event: Event) {
    this.password.set((event.target as HTMLInputElement).value);
  }

  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

  async register() {
    this.error.set('');

    if (!this.username() || !this.email() || !this.password()) {
      this.error.set('Rellena todos los campos');
      return;
    }

    try {
      await firstValueFrom(this.api.register(this.username(), this.email(), this.password()));
      this.router.navigateByUrl('/');   // queda dentro con el token guardado
    } catch (err: any) {
      console.error('Error durante el registro:', err);
      const msg = typeof err?.error === 'string' ? err.error : 'No se pudo completar el registro';
      this.error.set(msg);
    }
  }
}
