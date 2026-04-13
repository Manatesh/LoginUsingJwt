import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';

// Angular Material
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  hidePassword = true;
  errorMessage = '';
  loading = false;

  constructor(private fb: FormBuilder, private authService: AuthService) {}

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  onSubmit() {
    this.loading = true;

    const { username, password } = this.loginForm.value;

    setTimeout(() => {
      this.authService.login(username!, password!).subscribe(res => {
        this.loading = false;

        if (res.success) {
          alert('Login Successful ✅');
        } else {
          this.errorMessage = res.message;
        }
      });
    }, 1000); // fake delay
  }
}