import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { UserService } from '../../../../src/app/_services/UserServices/user.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {
  loading: boolean = false;
  Userid: string = '';

  user = {
    firstName: '',
    lastName: '',
    cin: '',
    phoneNum: '',
    userName: '',
    email: '',
    password: ''
  };

  constructor(private Datauser: UserService) { }

  ngOnInit(): void {
    const userData = localStorage.getItem('user');
    if (userData) {
      const user = JSON.parse(userData);
      this.Userid = user.id;
    }
  }

  add(f: any): void {
    const form = f.form;

    if (form.invalid) {
      Swal.fire('Error', 'Please fill in all required fields correctly.', 'error');
      return;
    }

    const payload = {
      ...form.value,
      role: 'user'
    };

    this.loading = true;

    this.Datauser.signup(payload).subscribe({
      next: (res) => {
        this.loading = false;
        Swal.fire('Success', res.message || 'Registration successful. Please check your email.', 'success');
        f.reset(); // reset form if needed
      },
      error: (err) => {
        this.loading = false;
        const msg = err.error?.message || 'Registration failed.';
        Swal.fire('Error', msg, 'error');
      }
    });
  }
}
