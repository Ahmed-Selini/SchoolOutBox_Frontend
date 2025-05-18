import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { UserService } from '../../../../_services/UserServices/user.service';

@Component({
  selector: 'app-adduser',
  templateUrl: './adduser.component.html',
  styleUrls: ['./adduser.component.css']
})
export class AdduserComponent implements OnInit {

  loading: boolean = false;
  Userid: string = '';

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

    const formData = new FormData();
    formData.append('userName', form.value.userName);
    formData.append('firstName', form.value.firstName);
    formData.append('lastName', form.value.lastName);
    formData.append('cin', form.value.cin);
    formData.append('email', form.value.email);
    formData.append('phoneNum', form.value.PhoneNum);
    formData.append('password', form.value.password);
    formData.append('role', form.value.role);

    console.log(form.value.userName);

    this.Datauser.signup(formData).subscribe({
      next: (res) => {
        Swal.fire('Success', res.message || 'Registration successful. Please check your email.', 'success');
      },
      error: (err) => {
        const msg = err.error?.message || 'Registration failed.';
        Swal.fire('Error', msg, 'error');
      }
    });
  }

}
