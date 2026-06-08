import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/app/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = `${environment.apiUrl}users`;
  private apiUrlsign = `${environment.apiUrl}auth`;

  constructor(private http: HttpClient) { }

  GetAllUser(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/`);
  }

  DeleteUser(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  signup(formData: FormData): Observable<any> {
    return this.http.post<any>(`${this.apiUrlsign}/signup`, formData);
  }

  getUserById(id: string):Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  updateUser(id: any, userData: any) {
    return this.http.put(`${this.apiUrl}/${id}`, userData);
  }

  updateUserImage(userId: string, formData: FormData): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/updateUserImage/${userId}`, formData);
  }

  toggleBlock(id: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/block/${id}`, {});
  }

  updateProfileImage(id: any, userData: any) {
    return this.http.put(`${this.apiUrl}/updateUserImage/${id}`, userData);
  }

}
