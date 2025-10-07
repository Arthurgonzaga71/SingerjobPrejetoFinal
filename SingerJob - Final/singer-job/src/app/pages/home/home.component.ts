import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Artist {
  id: number;
  name: string;
  genre: string;
  bio: string;
  avatar: string;
  likes: number;
  liked?: boolean;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: true,
  imports: [CommonModule, RouterLink]
})
export class HomeComponent {
  artists: Artist[] = [
    { id: 1, name: 'Ana Du', genre: 'Pop', bio: 'Voz suave, show pra multidão.', avatar: 'https://via.placeholder.com/100', likes: 12 },
    { id: 2, name: 'Rafael Beats', genre: 'Eletrônica', bio: 'Bass que sacode o peito.', avatar: 'https://via.placeholder.com/100', likes: 8 },
    { id: 3, name: 'Lia Trap', genre: 'Trap', bio: 'Rimas afiadas e flow pesado.', avatar: 'https://via.placeholder.com/100', likes: 5 },
    { id: 4, name: 'DJ Thunder', genre: 'Eletrônica', bio: 'Batidas que fazem o chão tremer.', avatar: 'https://via.placeholder.com/100', likes: 15 },
    { id: 5, name: 'Vitor Melo', genre: 'Rock', bio: 'Guitarras elétricas e atitude.', avatar: 'https://via.placeholder.com/100', likes: 9 }
  ];

  toggleLike(a: Artist) {
    a.liked = !a.liked;
    a.likes += a.liked ? 1 : -1;
  }
}
