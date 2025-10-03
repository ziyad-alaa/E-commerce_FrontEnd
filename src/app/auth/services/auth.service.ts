import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { CookieService } from 'ngx-cookie-service';
import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject,throwError } from 'rxjs';
import { environment } from '../../../enviroments/enviroment.development';
import {jwtDecode} from 'jwt-decode';



import {
  LoginRequest,
  LoginResponse,
  RegisterCustomerRequest,
  CustomerProfile
} from '../models/auth.model';
import { tap } from 'rxjs/operators';
import { catchError } from 'rxjs/operators';


@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = environment.apiUrl;

  private loginStatusSubject: BehaviorSubject<boolean>;
  loginStatus$: Observable<boolean>;


  constructor(private http: HttpClient, private cookieService: CookieService) {
    const tokenExists = this.cookieService.check('auth_token');
    this.loginStatusSubject = new BehaviorSubject<boolean>(tokenExists);
    this.loginStatus$ = this.loginStatusSubject.asObservable();
  }

 public checkTokenAndLogoutIfExpired(): void {
    const token = this.cookieService.get('auth_token');
    if (!token) {
      return;
    }

    try {
      const decodedToken: any = jwtDecode(token);
      const expirationDate = decodedToken.exp * 1000;
      const now = Date.now();

      if (expirationDate < now) {

        console.warn('AuthService: Token has expired. Logging out.');
        this.logout();
      }
    } catch (error) {
      console.error('AuthService: Error decoding token. Logging out.', error);
      this.logout();
    }
  }



  login(data: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/auth/login`, data).pipe(
      tap(response => {
        if (response && response.token) {
          this.cookieService.set('auth_token', response.token, { path: '/' });
          this.setLoggedIn(true);
        }
      }),
      catchError((err) => {
        return throwError(err);
      })
    );
  }
logout(): void {

  this.cookieService.delete('auth_token', '/');


  localStorage.clear();
  sessionStorage.clear();

  this.setLoggedIn(false);
}


  setLoggedIn(status: boolean): void {
    this.loginStatusSubject.next(status);
  }

  private getAuthHeaders(): HttpHeaders {
    const token = this.cookieService.get('auth_token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  confirmEmail(userId: string, token: string) {
    const params = new HttpParams({ fromObject: { userId, token } });
    return this.http.get<void>(`${this.baseUrl}/auth/confirm-email`, { params });
  }
  confirmNewEmail(userId: string, newEmail: string, token: string) {
  const params = new HttpParams({
    fromObject: { userId, newEmail, token }
  });

  return this.http.get<void>(`${this.baseUrl}/auth/confirm-new-email`, { params });
}

  forgotPassword(email: string): Observable<{ success: boolean; message: string }> {
  return this.http.post<{ success: boolean; message: string }>(
    `${this.baseUrl}/auth/forgot-password`,
    { email }
  );
}
resetPassword(data: {
  token: string;
  newPassword: string;
  confirmNewPassword: string;
  userId: string;
}) {
  const params = new URLSearchParams({
    userId: data.userId,
  });

  return this.http.post(
    `${this.baseUrl}/auth/reset-password?${params.toString()}`,
    {
      token:data.token,
      newPassword: data.newPassword,
      confirmNewPassword: data.confirmNewPassword
    }
  );
}

getcustomerProfile(): Observable<CustomerProfile> {
  return this.http.get<CustomerProfile>(`${this.baseUrl}/Customer/profile`);
}

  registerCustomer(data: RegisterCustomerRequest): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/register-Customer`, data);
  }

 

changeEmail(payload: {
  newEmail: string;
  currentPassword: string;
}): Observable<{ success: boolean; message: string }> {

  return this.http.put<{ success: boolean; message: string }>(
    `${this.baseUrl}/auth/change-email`,
    payload,
    { headers: this.getAuthHeaders() }
  );
}


changePassword(payload: {
  oldPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}): Observable<{ success: boolean; message: string }> {

  return this.http.put<{ success: boolean; message: string }>(
    `${this.baseUrl}/auth/change-password`,
    payload,
    { headers: this.getAuthHeaders() }
  );
}






updatePatientProfile(data: any) {
  return this.http.put(`${this.baseUrl}/Patient/profile`, data);
}

getUserRole(): string | null {
  const token = this.cookieService.get('auth_token');
  console.log('Token:', token);
  if (token) {
    const decodedToken: any = jwtDecode(token);
    console.log('Decoded Token:', decodedToken);

    console.log(decodedToken['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'])
    return decodedToken['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || null;
  }
  return null; // If no token exists
}

getUserName(): string | null {
  const token = this.cookieService.get('auth_token');
  console.log('Token:', token);
  if (token) {
    const decodedToken: any = jwtDecode(token);
    console.log('Decoded Token:', decodedToken);


  
   const userName =
    decodedToken['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] ||
    decodedToken['unique_name'] ||
    decodedToken['nameid'] ||
    null;
    return userName;
  }
  return null; // If no token exists
}




}
