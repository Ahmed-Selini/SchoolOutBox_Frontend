import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/app/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SuppliceService {

  private apiUrl = `${environment.apiUrl}request-supplice`;

  constructor(private http: HttpClient) { }

  createRequestSupplice(data: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, data);
  }

  getAllRequestsSupplice(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getOneRequestSupplice(id: String): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  updateRequestSupplice(id: String, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, data);
  }

  deleteRequestSupplice(id: String): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  updateVerificationStatus(id: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/verify/${id}`, {});
  }

  getRequestSuppliceByRegion(region: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}ByRegion/${region}`);
  }

}
