import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/_services/UserServices/user.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-my-account',
  templateUrl: './my-account.component.html',
  styleUrls: ['./my-account.component.css']
})
export class MyAccountComponent implements OnInit {

  userId: any;
  user: any;
  role: any;
  image: File | null = null;
  imageName: string = '';

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit() {
    this.userId = localStorage.getItem("userId");

    this.userService.getUserById(this.userId).subscribe({
      next: (value: any) => {

        this.user = value.user;
        this.role = "association";

      }, error: (err) => {
        console.log(err)
      },
    })
  }

  updateUser() {
    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you really want to update Yous Account?',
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
              text: 'Account has been updated successfully.'
            }).then(() => {
              localStorage.setItem("userName", payload.userName);
              this.router.navigate(['/association']);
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

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.image = file;
      this.imageName = file.name;

    }
    console.log('Selected image:', this.image);
  }

  updateImage(): void {
    if (!this.image) {
      Swal.fire({
        icon: 'error',
        title: 'No image selected',
        text: 'Please choose an image first.'
      });
      return;
    }

    if (!this.userId) {
      Swal.fire({
        icon: 'error',
        title: 'User ID not found',
        text: 'You must be logged in to update your profile image.'
      });
      return;
    }

    const formData = new FormData();
    
    formData.append('profileImage', this.image);
    console.log('Selected image:', formData);

    this.userService.updateProfileImage(this.userId, formData).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Profile Image Updated',
          text: 'Your profile picture has been successfully updated.'
        }).then(() => {
          localStorage.setItem('profileImage',"Images/"+formData);
        });
      },
      error: () => {
        Swal.fire({
          icon: 'error',
          title: 'Update Failed',
          text: 'Something went wrong while updating your profile image.'
        });
      }
    });
  }

}
