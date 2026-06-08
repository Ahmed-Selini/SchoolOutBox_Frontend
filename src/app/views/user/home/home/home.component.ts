import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/_services/Authentification/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit{
  ngOnInit(): void {
    
  }
  imageUrl = 'assets/images/slider/Charity.png';

  constructor(public authService: AuthService, private router: Router){}

  navigateIfLoggedIn(path: string) {
  if (this.authService.isItLoggedIn()) {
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


}
