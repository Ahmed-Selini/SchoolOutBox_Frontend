import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/app/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AdminServiceService {

  private apiUrl = `${environment.apiUrl}request-offer`;

  constructor(private http: HttpClient) { }

  createRequestOffer(data: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, data);
  }

  getAllRequestsOffer(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getOneRequestOffer(id: String): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/findOneRequestOffer/${id}`);
  }

  updateRequestOffer(id: String, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, data);
  }

  deleteRequestOffer(id: String): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  updateVerificationStatus(id: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/verify/${id}`, {});
  }

  getRequestOfferByRegion(region: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}ByRegion/${region}`);
  }

}

