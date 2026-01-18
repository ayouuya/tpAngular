import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

// Interface pour la réponse de l'API Genderize
//le model des données reçues de l'API
export interface GenderizeResponse { // réponse brute de l'API
  name: string;
  gender: 'male' | 'female' | null;
  probability: number;
  count: number;
}

// Interface pour les résultats traités
//le model des données traitées et utilisées dans l'application
export interface ResultatPrenom { // résultat traité et formaté
  prenom: string;
  genre: 'masculin' | 'feminin' | 'inconnu';
  probabilite: number;
  count: number;
}

@Injectable({
  providedIn: 'root'
})
export class SondageService {
  
  private apiUrl = 'https://api.genderize.io/';

  constructor(private http: HttpClient) {}

  // Appel API Genderize pour obtenir les informations sur un prénom
  getPrenomInfo(prenom: string): Observable<ResultatPrenom | null> {
    return this.http.get<GenderizeResponse>(`${this.apiUrl}?name=${prenom}`).pipe( //pipeline pour transformer la réponse
      map(response => {
        if (!response.gender) {
          return {
            prenom: response.name,
            genre: 'inconnu' as 'inconnu',
            probabilite: 0,
            count: response.count
          };
        }
        
        return {
          prenom: response.name,
          genre: (response.gender === 'male' ? 'masculin' : 'feminin') as 'masculin' | 'feminin',
          probabilite: Math.round(response.probability * 100),
          count: response.count
        };
      }),
      catchError(error => {
        console.error('Erreur API Genderize:', error);
        return of(null);
      })
    );
  }
}


