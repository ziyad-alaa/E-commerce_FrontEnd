import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { ConfirmEmailComponent } from './pages/confirm-email/confirm-email.component';
import { PasswordRecoveryComponent } from './pages/password-recovery/password-recovery.component';
import { ResetPasswordComponent } from './pages/reset-password/reset-password.component';
import { PublicGuard } from './guards/public.guard';
import { RegisterCustomerComponent } from './pages/register/register-customer/register-customer.component';
const routes: Routes = [
{ path: 'login', component: LoginComponent, canActivate: [PublicGuard] },
  { path: 'register/customer', component: RegisterCustomerComponent, canActivate: [PublicGuard] },
  
{ path: 'confirm-email', component: ConfirmEmailComponent },
{ path: 'confirm-new-email', component: ConfirmEmailComponent },

  { path: 'recover', component: PasswordRecoveryComponent, canActivate: [PublicGuard] },
  { path: 'reset-password', component: ResetPasswordComponent, canActivate: [PublicGuard] }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule {}
