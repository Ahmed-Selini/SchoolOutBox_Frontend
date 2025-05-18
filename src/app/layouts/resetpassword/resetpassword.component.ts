import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../_services/Authentification/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-resetpassword',
  templateUrl: './resetpassword.component.html',
  styleUrls: ['./resetpassword.component.css']
})
export class ResetpasswordComponent implements OnInit {

  newPassword: string = '';
  confirmPassword: string = '';
  token: string = '';
  email: string = '';

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.token = params['token'];
    });

    const storedEmail = localStorage.getItem('email');
    if (storedEmail) {
      this.email = storedEmail;
    }
  }

  onResetPassword() {
    if (this.newPassword !== this.confirmPassword) {
      Swal.fire('Error', 'Passwords do not match', 'error');
      return;
    }

    this.authService.resetPassword(this.email, this.newPassword).subscribe({
      next: (res) => {
        Swal.fire('Success', 'Password reset successfully', 'success');
        localStorage.clear();
        this.router.navigate(['/login']);
      },
      error: (err) => {
        Swal.fire('Error', err.error?.message || 'Something went wrong', 'error');
      }
    });
  }

}
