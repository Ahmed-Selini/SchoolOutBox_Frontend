import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/app/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private apiUrl = `${environment.apiUrl}category-request`;

  constructor(private http: HttpClient) { }

  //All category path

  CreateCategory(f: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/`, f);
  }

  GetAllCategory(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/`);
  }

  DeleteCategory(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getCategoryById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  updateCategory(id: string, userData: any) {
    return this.http.put(`${this.apiUrl}/${id}`, userData);
  }



  //All TypeSupply path
  private apiUrltype = `${environment.apiUrl}supply-types`;

  CreateTypeSupply(f: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrltype}/`, f);
  }

  GetAllTypeSupply(): Observable<any> {
    return this.http.get<any>(`${this.apiUrltype}/`);
  }

  DeleteTypeSupply(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrltype}/${id}`);
  }

  getTypeSupplyById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrltype}/${id}`);
  }

  updateTypeSupply(id: string, userData: any): Observable<any> {
    return this.http.put(`${this.apiUrltype}/${id}`, userData);
  }



}
