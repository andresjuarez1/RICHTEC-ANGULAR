import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  category: string;
  location: string;
  year: string;
  image: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'Casa Bosque',
      category: 'Residencial',
      location: 'Valle de Bravo, México',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1471'
    },
    {
      title: 'Edificio Horizonte',
      category: 'Comercial',
      location: 'Monterrey, NL',
      year: '2022',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1470'
    },
    {
      title: 'Villa Mar',
      category: 'Residencial',
      location: 'Cancún, QR',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1470'
    },
    {
      title: 'Centro Cultural ArtHaus',
      category: 'Institucional',
      location: 'Guadalajara, JL',
      year: '2021',
      image: 'https://images.unsplash.com/photo-1518005020251-6fbbc0cbb350?auto=format&fit=crop&q=80&w=1471'
    },
    {
      title: 'Loft Industrial',
      category: 'Remodelación',
      location: 'Puebla, PUE',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1600585154340-be6199f7d009?auto=format&fit=crop&q=80&w=1470'
    },
    {
      title: 'Pabellón Futura',
      category: 'Industrial',
      location: 'Querétaro, QRO',
      year: '2022',
      image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1469'
    }
  ];
}
