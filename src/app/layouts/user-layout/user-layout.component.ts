import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/_services/Authentification/auth.service';
import { UserService } from 'src/app/_services/UserServices/user.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-user-layout',
  templateUrl: './user-layout.component.html',
  styleUrls: ['./user-layout.component.css']
})
export class UserLayoutComponent implements OnInit {
  dataArray: any;
  user: any;
  id: string = "";
  constructor(public authuser: AuthService, private router: Router, public ds: UserService) { }


  isMenuOpen: boolean = false;
  userName: string = '';
  profileImage: any;

  ngOnInit() {
    if (this.authuser.isItLoggedIn()) {
      this.userName = localStorage.getItem('userName') || '';
      this.profileImage = localStorage.getItem('profileImage') || 'assets/default-user.png';
    }
  }
  getImagePath(imagePath: string): string {
    return 'http://localhost:8080/api/' + imagePath.replace(/\\/g, '/');
  }

  logout(): void {
    this.authuser.logout();
    this.isMenuOpen = false;
    localStorage.clear();
    this.router.navigate(['/']);


    const id = localStorage.getItem('userId');
    if (id) {
      this.ds.getUserById(id).subscribe({
        next: (data) => {
          this.user = data.user;
          console.log(this.user);
        },
        error: (err) => {
          console.error('Error fetching user:', err);
        }
      });
    }

  }




  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  getUserInformation(): void {

  }

  navigateIfLoggedIn(path: string) {
    if (this.authuser.isItLoggedIn()) {
      this.router.navigate([path]);
    } else {
      Swal.fire({
        title: 'You must be logged in',
        text: 'Please log in to access this section.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Login',
        cancelButtonText: 'Cancel'
      }).then((result) => {
        if (result.isConfirmed) {
          this.router.navigate(['/login']);
        }
      });
    }
  }

  deleteUser(): void {
    const id = localStorage.getItem('userId');

    if (!id) {
      console.error('User ID not found in localStorage.');
      Swal.fire('Error', 'Unable to find the user ID.', 'error');
      return;
    }

    Swal.fire({
      title: 'Are you sure?',
      text: 'This action will permanently delete the user.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        this.ds.DeleteUser(id).subscribe({
          next: () => {
            Swal.fire('Deleted!', 'The user has been deleted.', 'success').then(() => {
              this.logout();
            });
          },
          error: (err) => {
            console.error('Error while deleting user:', err);
            Swal.fire('Error', 'User deletion failed.', 'error');
          }
        });
      }
    });
  }


}
