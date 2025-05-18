import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/app/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PostCommentService {



  

  constructor(private http: HttpClient) { }

  // All about Posts (CRUD)

  private apiUrl = `${environment.apiUrl}posts`;

  CreatePost(f: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/`, f);
  }

  GetAllPosts(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/`);
  }

  DeletePost(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getPostById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  updatePost(id: string, userData: any) {
    return this.http.put(`${this.apiUrl}/${id}`, userData);
  }


  // All about Comment (CRUD)

  private apiUrlComm = `${environment.apiUrl}comments`;

  CreateComment(f: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrlComm}/`, f);
  }

  GetAllComments(): Observable<any> {
    return this.http.get<any>(`${this.apiUrlComm}/`);
  }

  DeleteComment(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrlComm}/${id}`);
  }

  getCommentById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrlComm}/${id}`);
  }

  updateComment(id: string, userData: any) {
    return this.http.put(`${this.apiUrlComm}/${id}`, userData);
  }
}
