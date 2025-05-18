import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/_services/Authentification/auth.service';
import { UserService } from 'src/app/_services/UserServices/user.service';

@Component({
  selector: 'app-user-layout',
  templateUrl: './user-layout.component.html',
  styleUrls: ['./user-layout.component.css']
})
export class UserLayoutComponent implements OnInit {
  dataArray: any;
  user: any;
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

}
