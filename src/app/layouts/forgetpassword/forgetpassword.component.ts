import { Component } from '@angular/core';
import { AuthService } from '../../_services/Authentification/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-forgetpassword',
  templateUrl: './forgetpassword.component.html',
  styleUrls: ['./forgetpassword.component.css']
})
export class ForgetpasswordComponent {
  email: string = '';

  constructor(private authService: AuthService) {}

  onSubmit(): void {
    if (!this.email) {
      Swal.fire({
        icon: 'warning',
        title: 'Email required',
        text: 'Please enter your email address.'
      });
      return;
    }

    this.authService.requestPasswordReset(this.email).subscribe({
      next: (res: any) => {
        Swal.fire({
          icon: 'success',
          title: 'Email Sent',
          text: res.message || 'Password reset email sent successfully.'
        });
        this.email = '';
      },
      error: (err: HttpErrorResponse) => {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: err.error.message || 'Something went wrong. Please try again.'
        });
      }
    });
  }
}
