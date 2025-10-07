import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class PerfilComponent {
  user = {
    name: 'Nome do Artista',
    genre: 'Trap',
    bio: 'Vivendo pelo som.',
    avatar: 'https://via.placeholder.com/150',
    city: 'São Paulo'
  };

  onFileChange(event: any) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.user.avatar = e.target.result;
    };
    reader.readAsDataURL(file);
  }
}
