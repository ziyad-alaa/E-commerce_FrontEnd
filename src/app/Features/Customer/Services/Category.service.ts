import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../enviroments/enviroment.development';
import { Category } from '../Models/Category.model';

@Injectable({
    providedIn: 'root'
})
export class CategoryService {
    private baseUrl =  environment.apiUrl; 
    private apiUrl = this.baseUrl+'/Category'; 

    constructor(private http: HttpClient) {}

    // this function to get all products with pagination and filtering
    getCategories(): Observable<Category[]> {

         return this.http.get<Category[]>(`${this.apiUrl}`);
    }
}