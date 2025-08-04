import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

export interface Job {
  title: string;
  company: string;
  location: string;
  industry: string;
  email: string;
  numero: number;
  type?: string;
  experience?: string;
}
@Component({
  selector: 'app-recherche',
  standalone: true,
  imports: [RouterLink,FormsModule,CommonModule],
  templateUrl: './recherche.component.html',
  styleUrl: './recherche.component.css'
})


export class RechercheComponent {
  selectedFile: File | null = null;
  experienceLevel: string = '';
  city: string = '';
  industryFilter: string = '';
  region: string = '';
  title: string = '';
  keyword: string = '';
  jobType: string = '';
  educationLevel: string = '';
  skills: string = '';
  
  jobResults: Job[] = [
    { 
      title: "Développeur Web", 
      company: "TechCorp", 
      location: "Tunis, Île-de-sahara", 
      industry: "it", 
      email: "techcorp@gmail.com", 
      numero: 75486213,
      type: "full-time",
      experience: "mid"
    },
    { 
      title: "UI/UX Designer", 
      company: "DesignPro", 
      location: "Sousse, Tunisie", 
      industry: "design", 
      email: "contact@designpro.com", 
      numero: 71256324,
      type: "full-time",
      experience: "entry"
    },
    { 
      title: "Spécialiste Marketing Digital", 
      company: "MarketMakers", 
      location: "Tunis, Tunisie", 
      industry: "marketing", 
      email: "hr@marketmakers.com", 
      numero: 98563214,
      type: "part-time",
      experience: "senior"
    },
    { 
      title: "Data Scientist", 
      company: "DataSolutions", 
      location: "Nabeul, Tunisie", 
      industry: "it", 
      email: "datasolutions.tn@gmail.com", 
      numero: 90452378,
      type: "full-time",
      experience: "mid"
    },
    { 
      title: "Responsable Communication", 
      company: "ComAgency", 
      location: "Monastir, Tunisie", 
      industry: "communication", 
      email: "jobs@comagency.tn", 
      numero: 73589641,
      type: "part-time",
      experience: "senior"
    },
    { 
      title: "Développeur Mobile", 
      company: "AppDev", 
      location: "Sfax, Tunisie", 
      industry: "it", 
      email: "recrutement@appdev.com", 
      numero: 91123678,
      type: "full-time",
      experience: "entry"
    }
  ];
  
  filteredResults: Job[] = [];
  
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input?.files?.length) {
      this.selectedFile = input.files[0];
    }
  }
  
  onSearch() {
    // Si aucun critère n'est spécifié, afficher tous les résultats
    this.filteredResults = this.jobResults.filter(job => 
      job.industry.toLowerCase() === this.industryFilter.toLowerCase()
    );
    }}