import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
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
@Injectable({
  providedIn: 'root'
})
export class PostuleService {

  private baseUrl = 'http://localhost:8080/offres'; // URL de l'API Spring

  constructor(private http: HttpClient) { }

  // Méthode pour publier une offre d'emploi
  publierOffre(offre: OffreEmploi): Observable<OffreEmploi> {
    return this.http.post<OffreEmploi>(`${this.baseUrl}/publier`, offre);
  }
  getNotifications(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/notifications`); // Utilisation de baseUrl ici
  }
}
