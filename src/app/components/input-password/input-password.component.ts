import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { PasswordStatusbarDirective } from '../../directives/password-statusbar.directive';

@Component({
  selector: 'app-input-password',
  imports: [ReactiveFormsModule, PasswordStatusbarDirective],
  templateUrl: './input-password.component.html',
  styleUrl: './input-password.component.scss',
})
export class InputPasswordComponent {
  readonly inputPassword = new FormControl('', { nonNullable: true });
}
