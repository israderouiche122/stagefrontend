import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';
interface Utilisateur {
  nom: string;
  prenom: string;
  email: string;
  motDePasse: string;
  role: string;
}
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  login(email: string, motDePasse: string) {
    return this.http.post<any>('http://localhost:8080/utilisateurs/connexion', {
      email: email,
      motDePasse: motDePasse
    });
  }

  private baseUrl = 'http://localhost:8080/utilisateurs';

  constructor(private http: HttpClient) { }

  inscrireUtilisateur(utilisateur: Utilisateur): Observable<Utilisateur> {
    return this.http.post<Utilisateur>(`${this.baseUrl}/inscription`, utilisateur)
      .pipe(
        catchError(this.handleError)  // Gestion des erreurs
      );
  }

  private handleError(error: any) {
    console.error('Une erreur est survenue : ', error);
    return throwError(() => new Error(error.message || 'Erreur inconnue'));
  }
}
