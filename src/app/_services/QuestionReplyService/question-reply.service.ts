import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/app/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class QuestionReplyService {

  constructor(private http: HttpClient) { }

  // All about Question (CRUD)

  private apiUrl = `${environment.apiUrl}questions`;

  CreateQuestion(f: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/`, f);
  }

  GetAllQuestions(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/`);
  }

  DeleteQuestion(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getQuestionById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  updateQuestion(id: string, userData: any) {
    return this.http.put(`${this.apiUrl}/${id}`, userData);
  }


  // All about Reply (CRUD)

  private apiUrlComm = `${environment.apiUrl}replays`;

  CreateReply(f: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrlComm}/`, f);
  }

  GetAllReplys(): Observable<any> {
    return this.http.get<any>(`${this.apiUrlComm}/`);
  }

  DeleteReply(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrlComm}/${id}`);
  }

  getReplyById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrlComm}/${id}`);
  }

  updateReply(id: string, userData: any) {
    return this.http.put(`${this.apiUrlComm}/${id}`, userData);
  }
}
