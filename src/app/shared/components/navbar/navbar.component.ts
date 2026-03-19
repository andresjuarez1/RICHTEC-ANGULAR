import { Component, HostListener, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  private readonly router = inject(Router);

  isMenuOpen = false;
  isScrolled = false;

  get isHomeRoute(): boolean {
    return this.router.url === '/' || this.router.url === '';
  }

  get useWhiteText(): boolean {
    return this.isHomeRoute || this.isScrolled;
  }

  get logoSrc(): string {
    if (this.isScrolled) {
      return '/assets/images/navbar/logo.png';
    }
    return this.isHomeRoute
      ? '/assets/images/navbar/logo.png'
      : '/assets/images/navbar/logo-black.png';
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 10;
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }
}
