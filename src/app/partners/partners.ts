import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-partners',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './partners.html',
  styleUrl: './partners.css'
})
export class Partners {
  partners = [
    { name: 'Microsoft', logo: 'assets/ms.png', level: 'Platinum', site: 'https://microsoft.com' },
    { name: 'Apple, Inc.', logo: 'assets/apple.png', level: 'Gold', site: 'https://apple.com' },
    { name: 'Amazon', logo: 'assets/amazon.png', level: 'Silver', site: 'https://amazon.com' },
    { name: 'Google, Inc.', logo: 'assets/gogol.png', level: 'Bronze', site: 'https://google.com' }
  ];
}
