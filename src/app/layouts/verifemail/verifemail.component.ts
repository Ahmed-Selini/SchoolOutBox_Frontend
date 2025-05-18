import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../_services/Authentification/auth.service';

@Component({
  selector: 'app-verifemail',
  templateUrl: './verifemail.component.html',
  styleUrls: ['./verifemail.component.css']
})
export class VerifemailComponent implements OnInit {
  message: string = '';
  error: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const token = this.route.snapshot.queryParamMap.get('token');
    const verificationCode = this.route.snapshot.queryParamMap.get('verificationCode');

    if (token && verificationCode) {
      this.authService.verifyEmail(token, verificationCode).subscribe({
        next: (res: any) => {
          this.message = res.message;
          this.error = false;
        },
        error: (err) => {
          this.message = err.error.message || 'Erreur de vérification';
          this.error = true;
        }
      });
    } else {
      this.message = 'Lien invalide.';
      this.error = true;
    }
  }
}
