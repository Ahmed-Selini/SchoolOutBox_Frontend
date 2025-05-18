import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/app/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  profile = {
    userName: "",
    role: "",
    profileImage: ""
  }

  isLoggedIn: boolean = false
  constructor(private http: HttpClient) {

  }

  private apiUrl = `${environment.apiUrl}auth`;

  login(profile: any) {
    return this.http.post<any>(`${this.apiUrl}/signin`, profile);
  }
  saveDataProfil(token: any, userName: any, role: any, profileImage: any, userId:any) {
    localStorage.setItem("token", token);
    localStorage.setItem("role", role)
    localStorage.setItem("userName", userName)
    localStorage.setItem("profileImage", profileImage)
    localStorage.setItem("userId", userId)
    this.profile.userName = userName
    this.profile.role = role
    this.isLoggedIn = true
  }

  isItLoggedIn(): boolean {
    const token = localStorage.getItem('token');

    if (!token) {
      return false;
    }

    // Optionnel : vérifier si le token est expiré (si c’est un JWT par exemple)
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const now = Math.floor(Date.now() / 1000);
      return payload.exp && payload.exp > now;
    } catch (e) {
      return false; // Token invalide ou mal formé
    }
  }


  getAdminRole() {

    const role = localStorage.getItem('role');

    if (role !== 'admin') {
      return false
    }

    return true;

  }

  getUserRole() {

    const role = localStorage.getItem('role');

    if (role !== 'user') {
      return false
    }

    return true;

  }


  logout() {
    return this.http.post(`${this.apiUrl}/signout`, { withCredentials: true });
  }

  resetPassword(email: string, newPassword: string) {
    return this.http.post(`${this.apiUrl}/reset-password`, {
      email,
      newPassword
    });
  }

  requestPasswordReset(email: string): Observable<any> {
    localStorage.setItem('email', email);
    return this.http.post<any>(`${this.apiUrl}/request-password-reset`, { email });

  }

  verifyEmail(token: string, verificationCode: string) {
    return this.http.get<any>(
      `${this.apiUrl}/verifyEmail?token=${token}&verificationCode=${verificationCode}`
    );
  }

}
