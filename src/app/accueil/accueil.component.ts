import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../service/auth.service';
@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './accueil.component.html',
  styleUrl: './accueil.component.css',
  host: {
   '[style.background-image]': '"url(assets/images/page.jpg)"',
    '[style.display]': '"block"',
    '[style.top]': '"0"',
    '[style.left]': '"0"',
    '[style.width]': '"100vw"',
    '[style.height]': '"310vh"',
    '[style.background-size]': '"cover"',
    '[style.background-position]': '"center"',
    '[style.background-repeat]': '"no-repeat"'
  }
})
export class AccueilComponent {
  email: string = '';
  password: string = '';
  isLoading: boolean = false;

  constructor(private authService: AuthService) {}

  onLoginSubmit() {
    this.isLoading = true;
    this.authService.login(this.email, this.password).subscribe({
      next: (res) => {
        this.isLoading = false;
        console.log('Connecté avec succès :', res);
        // Rediriger ou stocker le token si tu en as un
      },
      error: (err) => {
        this.isLoading = false;
        console.error('Erreur de connexion :', err);
      }
    });
  }
}
