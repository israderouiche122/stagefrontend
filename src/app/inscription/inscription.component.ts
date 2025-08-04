import { Component, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../service/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
interface Utilisateur {
  nom: string;
  prenom: string;
  email: string;
  motDePasse: string;
  role: string;
}
@Component({
  selector: 'app-inscription',
  imports: [FormsModule,CommonModule],
  templateUrl: './inscription.component.html',
  styleUrl: './inscription.component.css'
})
export class InscriptionComponent {
  @ViewChild('registerForm') registerForm!: NgForm; 
utilisateur: Utilisateur = {
    nom: '',
    prenom: '',
    email: '',
    motDePasse: '',
    role: 'Candidat'
  };

  constructor(private authService: AuthService, private router: Router) {}
  onSubmit() {
    this.authService.inscrireUtilisateur(this.utilisateur)
    .subscribe({
      next: (data) => {
        this.router.navigate(['/accuille']);
      },
      error: (error: HttpErrorResponse) => {
        alert("Erreur");
      }
    });
}
}