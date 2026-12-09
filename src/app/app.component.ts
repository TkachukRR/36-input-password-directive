import { Component, ChangeDetectionStrategy } from '@angular/core';

import { RouterOutlet } from '@angular/router';
import { InputPasswordComponent } from './components/input-password/input-password.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, InputPasswordComponent],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {}
