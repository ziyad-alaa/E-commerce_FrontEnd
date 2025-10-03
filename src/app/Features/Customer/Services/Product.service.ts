import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Productmodel } from '../Models/Product.model';
import { environment } from '../../../../enviroments/enviroment.development';
import { PaginationParameters } from '../../../Shared/Models/PaginationParameters.model';
import { ResponsePage } from '../../../Shared/Models/ResponsePage.model';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    private baseUrl =  environment.apiUrl; 
    private apiUrl = this.baseUrl+'/product'; 

    constructor(private http: HttpClient) {}

    // this function to get all products with pagination and filtering
    getProducts(paginationParams:PaginationParameters): Observable<ResponsePage<Productmodel>> {
        let params = new HttpParams()
      .set('PageNumber', paginationParams.pageNumber.toString())
      .set('PageSize', paginationParams.pageSize.toString());

    if (paginationParams.searchTerm) {
      params = params.set('SearchTerm', paginationParams.searchTerm);
    }

    if (paginationParams.CategoryId) {
      params = params.set('CategoryId', paginationParams.CategoryId);
    }

    if (paginationParams.minPrice) {
      params = params.set('MinPrice', paginationParams.minPrice.toString());
    }

    if (paginationParams.maxPrice) {
      params = params.set('MaxPrice', paginationParams.maxPrice.toString());
    }

        return this.http.get<ResponsePage<Productmodel>>(this.apiUrl, { params });
    }
   // this function to get product by id
    getProductById(id: number): Observable<Productmodel> {
        return this.http.get<Productmodel>(`${this.apiUrl}/${id}`);
    }

    createProduct(product: Productmodel): Observable<Productmodel> {
        return this.http.post<Productmodel>(this.apiUrl, product);
    }

    updateProduct(id: number, product: Productmodel): Observable<Productmodel> {
        return this.http.put<Productmodel>(`${this.apiUrl}/${id}`, product);
    }

    deleteProduct(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}