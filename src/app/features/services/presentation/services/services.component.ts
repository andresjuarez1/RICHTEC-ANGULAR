import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Service {
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
})
export class ServicesComponent {
  services: Service[] = [
    {
      title: 'Diseño Arquitectónico',
      description: 'Desarrollo de proyectos arquitectónicos integrales, desde el concepto inicial hasta los planos ejecutivos, enfocados en la funcionalidad y estética.',
      icon: 'fas fa-pencil-ruler'
    },
    {
      title: 'Construcción y Obra',
      description: 'Llevamos sus ideas a la realidad con los más altos estándares de calidad en construcción, supervisando cada detalle del proceso constructivo.',
      icon: 'fas fa-hard-hat'
    },
    {
      title: 'Remodelaciones',
      description: 'Transformación y renovación de espacios existentes para darles una nueva vida, optimizando la distribución y los materiales.',
      icon: 'fas fa-tools'
    },
    {
      title: 'Diseño de Interiores',
      description: 'Creación de ambientes únicos que reflejan la personalidad del cliente, integrando mobiliario, iluminación y texturas de vanguardia.',
      icon: 'fas fa-couch'
    },
    {
      title: 'Visualización 3D / Renders',
      description: 'Representaciones fotorealistas que permiten visualizar el proyecto final antes de iniciar la construcción, facilitando la toma de decisiones.',
      icon: 'fas fa-cube'
    },
    {
      title: 'Gestión de Proyectos',
      description: 'Supervisión técnica, control de presupuestos y administración de tiempos para garantizar que cada proyecto se entregue según lo planeado.',
      icon: 'fas fa-clipboard-check'
    }
  ];
}
