import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../enviroments/enviroment.development'

@Injectable({
  providedIn: 'root'
})
export class HomeService {
  private ProductsUrl = `${environment.apiUrl}/Website/Specilties`;
  private CategoryUrl = `${environment.apiUrl}/Website/Specilties`;


  constructor(private http: HttpClient) { }

  getTopTreatments(): Observable<any> {
    return this.http.get<any>(this.ProductsUrl);
  }
    getTopHotels(): Observable<any[]> {
    return this.http.get<any[]>(this.CategoryUrl);
  }

}

