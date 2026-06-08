import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { AuthService } from 'src/app/_services/Authentification/auth.service';
import { UserService } from 'src/app/_services/UserServices/user.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-association-layout',
  templateUrl: './association-layout.component.html',
  styleUrls: ['./association-layout.component.css']
})
export class AssociationLayoutComponent implements OnInit{

  Userid: any;
    UserData: any;
    // imagepath: any = environment.imgUrl;
    private unsub = new Subject<void>();
    lang: any;
    OBtoken = {
      token: '',
    };
  
    userName: any
    profileImage:any
    constructor(private ads: AuthService,
      private router: Router,public ds: UserService) {
      this.userName = localStorage.getItem("userName")
      this.profileImage = localStorage.getItem("profileImage")
    }
    getImagePath(imagePath: string): string {
      return 'http://localhost:8080/api/' + imagePath.replace(/\\/g, '/');
    }
  
    ngOnInit(): void {
  
    }
    
  
  
  
    private handleTokenExpiration(): void {
      // Clear local storage and reload the page
      localStorage.removeItem('auth-token');
      localStorage.removeItem('ROLE_KEY');
      window.location.reload();
    }
  
    changeLanguage(lang: any) {
      localStorage.setItem('Lang', lang.target.value);
      window.location.reload();
    }
  
    ngOnDestroy(): void {
      this.unsub.next();
      this.unsub.complete();
    }
  
    //Sidebar toggle show hide function
    status = false;
    addToggle() {
      this.status = !this.status;
    }
  
    logout() {
      this.ads.logout().subscribe({
        next: (res) => {
          Swal.fire({
            icon: 'success',
            title: 'Logged out',
            text: 'You have been logged out successfully!',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK'
          }).then(() => {
            this.router.navigate(['/login']);
            localStorage.clear();
          });
  
          console.log(res)
        },
        error: (err) => {
          console.log(err)
          Swal.fire({
            icon: 'error',
            title: 'Logout Failed',
            text: 'An error occurred during logout. Please try again.',
            confirmButtonColor: '#d33',
            confirmButtonText: 'OK'
          });
        }
      });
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
