import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { AuthService } from '../../../../auth/services/auth.service';
import { RegisterCustomerRequest } from '../../../models/auth.model';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { LoadingService } from '../../../../Shared/services/loading.service';

@Component({
  selector   : 'app-register-customer',
  standalone:false,
  templateUrl: './register-customer.component.html',
  styleUrls  : ['./register-customer.component.css']
  
})
export class RegisterCustomerComponent implements OnInit {
  maxDate: string;
  registerForm!: FormGroup;
  submitted = false;
  loading   = false;

  constructor(
    private loadingService: LoadingService,
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    const today = new Date();
    const year = today.getFullYear();
    const month = (today.getMonth() + 1).toString().padStart(2, '0');
    const day = today.getDate().toString().padStart(2, '0');
    this.maxDate = `${year}-${month}-${day}`;
  }

  ngOnInit(): void {
    this.buildForm();
  }

  private buildForm(): void {
    this.registerForm = this.fb.group({
      UserName        : ['', [Validators.required, Validators.minLength(3)]],
      email           : ['', [Validators.required, Validators.email]],
      password        : ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword : ['', Validators.required],
    }, { validators: this.passwordMatch });
  }

  private passwordMatch = (g: AbstractControl): ValidationErrors|null =>
    g.get('password')?.value === g.get('confirmPassword')?.value ? null : { mismatch: true };

  onSubmit(): void {
    this.loadingService.show();
    const payload: RegisterCustomerRequest = this.registerForm.value;

    this.auth.registerCustomer(payload).subscribe({
      next: () => {
        this.loadingService.hide();
        Swal.fire('Success', 'Registration successful', 'success');
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        this.loadingService.hide();
        Swal.fire('Error', err?.error?.message || 'Registration failed', 'error');
      }
    });
  }
  msg(ctrl: string): string|null {
    const c = this.registerForm.get(ctrl);
    if (!c || !(c.touched || this.submitted)) return null;
       if (ctrl === 'governorateId' && c.errors?.['required'] &&  this.registerForm.get('countryId')?.value==null) {
    return 'Please select a country first';
  }

    if (c.errors?.['required'])  return 'Required';
    if (c.errors?.['email'])     return 'Invalid email';
    if (c.errors?.['minlength']) return `Min ${c.errors['minlength'].requiredLength} chars`;
    if (c.errors?.['min'])       return 'Value > 0';
    if (this.registerForm.errors?.['mismatch'] &&
        (ctrl === 'password' || ctrl === 'confirmPassword'))
      return 'Passwords mismatch';

    return null;
  }

}
