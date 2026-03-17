import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  imports: [CommonModule],
})
export class HomeComponent implements OnInit, OnDestroy {
  currentIndex = 0;
  intervalId: any;

  clients = [
    {
      name: 'Juan Perez',
      description: 'Lorem ipsum dolor sit amet...',
      image: '/assets/images/home/person-home.png',
    },
    {
      name: 'Maria Lopez',
      description: 'Cliente satisfecho con el servicio...',
      image: '/assets/images/home/person-home.png',
    },
    {
      name: 'Carlos Ramirez',
      description: 'Excelente experiencia trabajando juntos...',
      image: '/assets/images/home/person-home.png',
    },
  ];

  ngOnInit() {
    this.startAutoSlide();
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  startAutoSlide() {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 4000); // cada 4 segundos
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.clients.length;
  }

  prevSlide() {
    this.currentIndex = (this.currentIndex - 1 + this.clients.length) % this.clients.length;
  }
}
