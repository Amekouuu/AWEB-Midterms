import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Import this to use *ngFor if needed

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})

export class Home {
  conferences = [
    {
      city: 'France',
      desc: 'The largest country in Western Europe...',
      category: 'Architecture and Fine Arts',
      img: 'assets/evmConvention.jpg' // Exact filename from your assets folder
    },
    {
      city: 'Seoul',
      desc: "The capital and largest metropolis of South Korea.",
      category: 'Humanities and Arts',
      img: 'assets/kingsborough.jpg' // Exact filename from your assets folder
    },
    {
      city: 'San Francisco',
      desc: 'Cultural and financial center of the western United States.',
      category: 'Science and Technology',
      img: 'assets/lausEventCenter.jpg' // Exact filename from your assets folder
    },
    {
      city: 'SMX Clark',
      desc: 'A modern venue for international research gatherings.',
      category: 'Engineering and Tech',
      img: 'assets/smxClark.jpg' // Exact filename from your assets folder
    }
  ];
}
