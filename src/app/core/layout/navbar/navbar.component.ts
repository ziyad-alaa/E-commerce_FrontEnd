import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { AuthService } from '../../../auth/services/auth.service';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit, OnDestroy {

  // Authentication state
  isLoggedIn = false;
  userName = '';
  userEmail = '';
  userImage: string = '';
  defaultUserImage = '/assets/images/user.png';
  lastlogin = '';
  // E-commerce state
  cartItemCount = 0;
  wishlistCount = 0;
  searchQuery = '';

  // Dropdown states
  dropdownOpen = false;
  profileDropdownOpen = false;
  showMobileSearch = false;
  
  // Navigation state
  activeLink: string = '';
  private routerSubscription!: Subscription;

  // Dropdown timeout handlers
  private dropdownTimeout: any;
  private profileTimeout: any;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private authService: AuthService,
    private cookieService: CookieService
  ) {}

  @HostListener('window:scroll', ['$event'])
  onWindowScroll(event: Event) {
    const navbar = document.querySelector('.professional-navbar');
    if (navbar) {
      if (window.pageYOffset > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  }

  ngOnInit(): void {
    this.initializeAuthState();
    this.initializeNavigation();
    this.loadCartAndWishlistCounts();
  }

  private initializeAuthState(): void {
    this.authService.loginStatus$.subscribe(status => {
      this.isLoggedIn = status;
      if (status) {
        this.loadUserProfile();
      } else {
        this.resetUserData();
      }
    });
  }

  private loadUserProfile(): void {
    const role = this.authService.getUserRole();

    if ( role === 'Customer') {
      this.authService.getcustomerProfile().subscribe({
        next: (res) => {
          console.log('Customer Profile:', res);
          this.userName = res.userName || 'Customer';
          this.userEmail = res.email || '';
          this.userImage =  this.defaultUserImage;
          this.lastlogin = res.lastLogin.toString() || '';

         },
        error: () => {
          this.userName = 'Customer';
          this.userEmail = '';
          this.userImage = this.defaultUserImage;

        }
      });
    } else if (role === 'Seller') {
      // Load seller profile if you have a seller service
      this.userName = 'Seller';
      this.userImage = this.defaultUserImage;
    } else {
      this.userName = role || 'User';
      this.userImage = this.defaultUserImage;
    }
  }

  private resetUserData(): void {
    this.userName = '';
    this.userEmail = '';
    this.userImage = this.defaultUserImage;
    this.cartItemCount = 0;
    this.wishlistCount = 0;
  }

  private initializeNavigation(): void {
    this.routerSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.updateActiveLink();
      this.closeAllDropdowns();
    });
    
    this.updateActiveLink();
  }

  private updateActiveLink(): void {
    const url = this.router.url;
    if (url.includes('#faq-section')) {
      this.activeLink = 'faq';
    } else if (url.includes('?')) {
      this.activeLink = url.split('?')[0];
    } else {
      this.activeLink = url;
    }
  }

  private loadCartAndWishlistCounts(): void {
    // TODO: Implement actual cart and wishlist services
    // Example:
    // this.cartService.getCartItemCount().subscribe(count => this.cartItemCount = count);
    // this.wishlistService.getWishlistCount().subscribe(count => this.wishlistCount = count);
    
    // Placeholder values for demonstration
    if (this.isLoggedIn) {
      this.cartItemCount = 3; // Replace with actual service call
      this.wishlistCount = 5; // Replace with actual service call
    }
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
    this.clearTimeouts();
  }

  private clearTimeouts(): void {
    if (this.dropdownTimeout) {
      clearTimeout(this.dropdownTimeout);
    }
    if (this.profileTimeout) {
      clearTimeout(this.profileTimeout);
    }
  }

  // --- Navigation Methods ---
  setActive(link: string): void {
    this.activeLink = link;
  }

  // --- Search Methods ---
  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/products'], { 
        queryParams: { search: this.searchQuery.trim() } 
      });
      this.showMobileSearch = false;
    }
  }

  toggleMobileSearch(): void {
    this.showMobileSearch = !this.showMobileSearch;
  }

  // --- Authentication Methods ---
  login(): void {
    this.router.navigate(['/auth/login']);
  }

  logout(): void {
    this.authService.logout();
    this.authService.setLoggedIn(false);
    this.resetUserData();
    this.closeAllDropdowns();
    this.router.navigate(['/']);
  }

  // --- Profile Navigation Methods ---
  goToDashboard(): void {
    const role = this.authService.getUserRole();
    if (role === 'Seller') {
      this.router.navigate(['/seller/dashboard']);
    } else {
      this.router.navigate(['/customer/dashboard']);
    }
    this.closeAllDropdowns();
  }

  goToProfile(): void {
    this.router.navigate(['/profile']);
    this.closeAllDropdowns();
  }

  goToProfileSettings(): void {
    this.router.navigate(['/profile'], { queryParams: { tab: 'settings' } });
    this.closeAllDropdowns();
  }

  // --- Dropdown Methods ---
  showRegisterDropdown(): void {
    this.clearTimeouts();
    this.dropdownOpen = true;
  }

  hideRegisterDropdown(): void {
    this.dropdownTimeout = setTimeout(() => {
      this.dropdownOpen = false;
    }, 200);
  }

  toggleRegisterDropdown(): void {
    this.dropdownOpen = !this.dropdownOpen;
    if (this.dropdownOpen) {
      this.profileDropdownOpen = false;
    }
  }

  showProfileDropdown(): void {
    this.clearTimeouts();
    this.profileDropdownOpen = true;
  }

  hideProfileDropdown(): void {
    this.profileTimeout = setTimeout(() => {
      this.profileDropdownOpen = false;
    }, 200);
  }

  toggleProfileDropdown(): void {
    this.profileDropdownOpen = !this.profileDropdownOpen;
    if (this.profileDropdownOpen) {
      this.dropdownOpen = false;
    }
  }

  closeDropdowns(): void {
    this.dropdownOpen = false;
    this.profileDropdownOpen = false;
    this.clearTimeouts();
  }

  closeAllDropdowns(): void {
    this.dropdownOpen = false;
    this.profileDropdownOpen = false;
    this.showMobileSearch = false;
    this.clearTimeouts();
  }

  // --- Cart and Wishlist Methods ---
  goToCart(): void {
    this.router.navigate(['/cart']);
  }

  goToWishlist(): void {
    this.router.navigate(['/wishlist']);
  }

  // --- Utility Methods ---
  onClickOutside(event: Event): void {
    const target = event.target as HTMLElement;
    const dropdownElements = document.querySelectorAll('.dropdown');
    
    let clickedInsideDropdown = false;
    dropdownElements.forEach(dropdown => {
      if (dropdown.contains(target)) {
        clickedInsideDropdown = true;
      }
    });

    if (!clickedInsideDropdown) {
      this.closeAllDropdowns();
    }
  }

  // --- Brand Click Handler ---
  onBrandClick(): void {
    this.router.navigate(['/']);
    this.closeAllDropdowns();
  }

  // --- Mobile Menu Toggle ---
  onMobileMenuToggle(): void {
    // Bootstrap handles the collapse, but we can add custom logic here
    this.closeAllDropdowns();
  }
}