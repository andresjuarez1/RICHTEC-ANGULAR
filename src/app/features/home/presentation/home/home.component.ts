import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Testimonial {
  name: string;
  role: string;
  comment: string;
  image: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  testimonials: Testimonial[] = [
    {
      name: 'Juan Pérez',
      role: 'CEO, Empresa A',
      comment:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean risus risus, suscipit a augue eu, feugiat semper nisl.',
      image: '/assets/images/home/person-home.png',
    },
    {
      name: 'María López',
      role: 'Directora, Empresa B',
      comment:
        'Excelente servicio, superaron todas nuestras expectativas. El equipo fue muy profesional durante todo el proceso.',
      image: '/assets/images/home/person-home.png',
    },
    {
      name: 'Carlos Ramírez',
      role: 'Fundador, Empresa C',
      comment:
        'Increíble experiencia trabajando con ellos. Los resultados hablan por sí solos, altamente recomendados.',
      image: '/assets/images/home/person-home.png',
    },
    {
      name: 'Ana Torres',
      role: 'Gerente, Empresa D',
      comment:
        'Profesionalismo y calidad en cada detalle. Sin duda volveremos a trabajar juntos en futuros proyectos.',
      image: '/assets/images/home/person-home.png',
    },
    {
      name: 'Roberto Silva',
      role: 'CTO, Empresa E',
      comment:
        'El mejor equipo con el que hemos trabajado. Entregaron todo a tiempo y con una calidad impecable.',
      image: '/assets/images/home/person-home.png',
    },
  ];

  readonly CARD_WIDTH = 300;
  readonly GAP = 16;

  trackTranslate = '';

  ngOnInit() {
    const totalWidth = this.testimonials.length * (this.CARD_WIDTH + this.GAP);
    this.trackTranslate = `${totalWidth}px`;
  }

  get doubledTestimonials(): Testimonial[] {
    return [...this.testimonials, ...this.testimonials];
  }
}
