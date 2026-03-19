import { Component } from '@angular/core';

interface TeamMember {
  image: string;
  alt: string;
  title: string;
}

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
})
export class AboutUsComponent {
  teamMembers: TeamMember[] = [
    {
      image: '/assets/images/about-us/about-us-arquitectos.png',
      alt: 'Arquitectos',
      title: 'Arquitectos',
    },
    { image: '/assets/images/about-us/about-us-plomeros.png', alt: 'Plomeros', title: 'Plomeros' },
    {
      image: '/assets/images/about-us/about-us-electrisistas.png',
      alt: 'Electricistas',
      title: 'Electricistas',
    },
    {
      image: '/assets/images/about-us/about-us-albaniles.png',
      alt: 'Albañiles',
      title: 'Albañiles',
    },
    {
      image: '/assets/images/about-us/about-us-arquitectos.png',
      alt: 'Ingenieros',
      title: 'Ingenieros',
    },
    { image: '/assets/images/about-us/about-us-plomeros.png', alt: 'Plomeros', title: 'Plomeros' },
    {
      image: '/assets/images/about-us/about-us-electrisistas.png',
      alt: 'Madereros',
      title: 'Madereros',
    },
    {
      image: '/assets/images/about-us/about-us-albaniles.png',
      alt: 'Pintores',
      title: 'Pintores',
    },
  ];
}
