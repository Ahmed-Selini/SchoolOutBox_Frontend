import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AuthService } from 'src/app/_services/Authentification/auth.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.css']
})
export class SigninComponent implements OnInit {


  constructor(private ads: AuthService, private router: Router) { }

  ngOnInit(): void {

  }

  login(f: any) {
    let data = f.value;
    this.ads.login(data).subscribe(
      response => {
        if (response.roles && response.roles.includes('admin')) {
          this.ads.saveDataProfil(response.token, response.userName, 'admin', response.profileImage, response.id);
          this.router.navigate(['/admin']);
        } else if (response.roles && response.roles.includes('user')) {
          this.ads.saveDataProfil(response.token, response.userName, 'user', response.profileImage, response.id);
          this.router.navigate(['/']);
        } else if (response.roles && response.roles.includes('association')) {
          this.ads.saveDataProfil(response.token, response.userName, 'association', response.profileImage, response.id);
          this.router.navigate(['/association']);
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Access Denied',
            text: "You don't have appropriate access rights.",
          });
        }
      },
      error => {
        console.log(error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: "You don't have an account. Please create one.",
        });
      }
    );
  }




}
