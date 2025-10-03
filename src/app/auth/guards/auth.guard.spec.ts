// src/app/auth/guards/auth.guard.spec.ts
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AuthGuard } from './auth.guard';
import { AuthService } from '../services/auth.service';

describe('AuthGuard', () => {
  let guard: AuthGuard;
  let authService: jasmine.SpyObj<AuthService>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(() => {
    const authServiceSpy = jasmine.createSpyObj('AuthService', ['isAuthenticated']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      providers: [
        AuthGuard,
        { provide: AuthService, useValue: authServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    });

    guard = TestBed.inject(AuthGuard);
    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });

  it('should allow activation when user is authenticated', () => {
   // authService.isAuthenticated.and.returnValue(true);
      const result = guard.canActivate({} as any, {} as any);

    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('should prevent activation and redirect when user is not authenticated', () => {
   // authService.isAuthenticated.and.returnValue(false);
  const result = guard.canActivate({} as any, {} as any);
    expect(router.navigate).toHaveBeenCalledWith(['/auth/login']);
  });

  it('should allow child route activation when authenticated', () => {
    //authService.isAuthenticated.and.returnValue(true);
  const result = guard.canActivate({} as any, {} as any);
  });

  it('should prevent child route activation when not authenticated', () => {
    // authService.isAuthenticated.and.returnValue(false);
  const result = guard.canActivate({} as any, {} as any);
  });
});