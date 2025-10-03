import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AuthService } from './auth/services/auth.service';
import { Router,NavigationEnd  } from '@angular/router';
import { filter } from 'rxjs/operators';




@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  standalone: false,
})
export class AppComponent {

  title = 'E-commerce';

  showNavFooter = true;
constructor(
  public dialog: MatDialog,
  private authService: AuthService,
    private router: Router,
) {
    this.authService.checkTokenAndLogoutIfExpired();


}
ngOnInit(): void {
    // this.handleInitialRedirect();

    this.authService.loginStatus$.subscribe(() => {
      const role = this.authService.getUserRole();
      this.showNavFooter =  (role !== 'SuperAdmin') ;

    });

   this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.checkRouteVisibility();
    });


    this.checkRouteVisibility();

}


checkRouteVisibility(): void {
  const currentRoute = this.router.url;

  const hideNavFooter = this.router.routerState.snapshot.root.firstChild?.data?.['hideNavFooter'] || false;
  this.showNavFooter = !(
    currentRoute.includes('confirm') ||
    hideNavFooter ||
    currentRoute.startsWith('/doctor') || // Hide for doctor-dashboard
    this.authService.getUserRole() === 'ServiceProvider' ||
    this.authService.getUserRole() === 'SuperAdmin' ||
    this.authService.getUserRole() === 'HospitalServiceProvider'
  );
}




}

