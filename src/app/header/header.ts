import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // Importa RouterLink

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink], // Añade RouterLink al array de imports
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent {
}