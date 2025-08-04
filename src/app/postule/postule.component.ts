import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PostuleService } from '../postules/postule.service';
import { Router } from '@angular/router';

export interface OffreEmploi {
  titre: string;
  description: string;
  competencesRequises: string;
  typeContrat: string;
  localisation: string;
  email: string;
  phone: string;
  company: string;
  contract: string;  
}
@Component({
  selector: 'app-postule',
  standalone: true,
  imports: [RouterLink,FormsModule,CommonModule],
  templateUrl: './postule.component.html',
  styleUrl: './postule.component.css',
  host: {
    '[style.background-image]': '"url(assets/images/page.jpg)"',
     '[style.display]': '"block"',
     '[style.top]': '"0"',
     '[style.left]': '"0"',
     '[style.width]': '"100vw"',
     '[style.height]': '"190vh"',
     '[style.background-size]': '"cover"',
     '[style.background-position]': '"center"',
     '[style.background-repeat]': '"no-repeat"'
   }
})
export class PostuleComponent {
  title: string = '';
  company: string = '';
  location: string = '';
  email: string = '';
  phone: string = '';
  description: string = '';
  skills: string = '';
  contract: string = '';
  roleToSkills: { [key: string]: string } = {
    "développeur java": "Java, Spring Boot, Git, SQL",
    "data analyst": "Python, Excel, SQL, Power BI",
    "développeur web": "HTML, CSS, JavaScript, Angular"
  };
  suggestSkills() {
    const titre = this.title?.toLowerCase().trim();
    console.log('Titre saisi :', titre);
    this.skills = this.roleToSkills[titre] || '';
    console.log('Compétences proposées :', this.skills);
  }
 

  constructor(private jobService: PostuleService, private router: Router) { }

  // Méthode pour envoyer le formulaire
  shareJob() {
    // Validation simple des champs du formulaire
    console.log('title:', this.title);
  console.log('company:', this.company);
  console.log('location:', this.location);
  console.log('email:', this.email);
  console.log('phone:', this.phone);
  console.log('description:', this.description);
  console.log('skills:', this.skills);
  console.log('contract:', this.contract);

  const offre: OffreEmploi = {
    titre: this.title,
    description: this.description,
    competencesRequises: this.skills,
    typeContrat: this.contract,
    localisation: this.location,
    email: this.email,
    phone: this.phone,
    company: this.company,
    contract: this.contract // Assurez-vous que 'contract' est bien défini
  };

  this.jobService.publierOffre(offre).subscribe({
    next: (data) => {
      console.log('Offre d\'emploi publiée', data);
      alert('offre ajoute avec succes');
      this.router.navigate(['/accuille']); // Redirection après succès
    },
    error: (error) => {
      console.error('Erreur lors de la publication', error);
      alert('Erreur lors de la publication de l\'offre');
    }
  });
  }
}
