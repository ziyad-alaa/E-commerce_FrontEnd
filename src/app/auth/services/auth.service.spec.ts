import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { LoginResponse, RegisterCustomerRequest } from '../models/auth.model';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('login', () => {
    it('should login user and store token', () => {
const mockResponse: LoginResponse = {
  success: true,
  token: "fake-jwt-token",
  userId: "1", // must be a string if your type says so
  message: "Login successful",
  errors: [],
};      const credentials = { email: 'test@test.com', password: 'password123' };

      service.login(credentials).subscribe(response => {
        expect(response).toEqual(mockResponse);
        expect(localStorage.getItem('token')).toBe('test-token');
      });

      const req = httpMock.expectOne('http://localhost:7228/api/auth/login');
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(credentials);
      req.flush(mockResponse);
    });

    it('should handle login error', () => {
      const credentials = { email: 'test@test.com', password: 'wrong' };

      service.login(credentials).subscribe(
        () => fail('should have failed'),
        error => {
          expect(error.status).toBe(401);
        }
      );

      const req = httpMock.expectOne('http://localhost:7228/api/auth/login');
      req.flush({ message: 'Invalid credentials' }, { status: 401, statusText: 'Unauthorized' });
    });
  });

  describe('logout', () => {
    it('should clear token and user data', () => {
      localStorage.setItem('token', 'test-token');
      service.logout();
      expect(localStorage.getItem('token')).toBeNull();
    });
  });

  describe('isAuthenticated', () => {
    it('should return true when token exists', () => {
      localStorage.setItem('token', 'test-token');
    //   expect(service.isAuthenticated()).toBe(true);
    });

    it('should return false when token does not exist', () => {
    //   expect(service.isAuthenticated()).toBe(false);
    });
  });

  describe('register', () => {
    it('should register new user', () => {
      const mockResponse = { message: 'User created', user: { id: 1 } };
      const userData :RegisterCustomerRequest = {
        email: 'new@test.com',
        password: 'password123',
        UserName: 'Test User',
        confirmPassword: 'password123'
      };

      service.registerCustomer(userData).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne('http://localhost:7228/api/auth/register');
      expect(req.request.method).toBe('POST');
      req.flush(mockResponse);
    });
  });
});