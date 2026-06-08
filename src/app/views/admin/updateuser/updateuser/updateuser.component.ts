import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/_services/UserServices/user.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-updateuser',
  templateUrl: './updateuser.component.html',
  styleUrls: ['./updateuser.component.css']
})
export class UpdateuserComponent implements OnInit {

  userId: any;
  user: any;
  role: any;

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit() {
    this.userId = this.route.snapshot.queryParamMap.get('code');

    this.userService.getUserById(this.userId).subscribe({
      next: (value: any) => {

        this.user = value.user;
        this.role = value.role;

      }, error: (err) => {
        console.log(err)
      },
    })
  }




  updateUser() {
    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you really want to update this user?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, update it!',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        const payload = {
          userName: this.user.userName,
          firstName: this.user.firstName,
          lastName: this.user.lastName,
          cin: this.user.cin,
          email: this.user.email,
          phoneNum: this.user.phoneNum,
          password: this.user.password,
          role: this.role
        };

        this.userService.updateUser(this.userId, payload).subscribe({
          next: res => {
            Swal.fire({
              icon: 'success',
              title: 'Updated!',
              text: 'User has been updated successfully.'
            }).then(() => {
              this.router.navigate(['/admin/gestionusers']);
            });
          },
          error: err => {
            console.error(err);
            Swal.fire({
              icon: 'error',
              title: 'Error!',
              text: 'An error occurred while updating the user.'
            });
          }
        });
      }
    });
  }


}
