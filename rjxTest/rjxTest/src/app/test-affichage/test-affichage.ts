import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, switchMap, filter } from 'rxjs/operators';
import { SondageService, ResultatPrenom } from './sondage.service';
import { provideHttpClient } from '@angular/common/http';

@Component({
  selector: 'app-test-affichage',
  imports: [CommonModule, FormsModule],
  templateUrl: './test-affichage.html',
  styleUrl: './test-affichage.css',
})
export class TestAffichage {
  // Variables du formulaire
  prenom: string = '';
  genreSelectionne: 'masculin' | 'feminin' | null = null;
  
  // Subject RxJS pour gérer la saisie avec debounce
  private prenomSubject = new Subject<string>();// subject pour la saisie du prénom
  
  // Variables pour l'affichage des résultats
  afficherResultats: boolean = false;
  chargementAPI: boolean = false;
  themeActuel: 'neutre' | 'masculin' | 'feminin' = 'neutre';
  
  // Résultats de l'API
  resultatActuel: ResultatPrenom | null = null;
  
  // Historique des recherches
  historique: ResultatPrenom[] = [];
  
  // Message d'erreur
  messageErreur: string = '';
  
  // Variables pour le sondage manuel (ancien système)
  data: any[] = [];
  pourcentageMasculin: number = 0;
  pourcentageFeminin: number = 0;
  nombreMasculin: number = 0;
  nombreFeminin: number = 0;
  prenomsMasculins: string[] = [];
  prenomsFeminins: string[] = [];

  constructor(private sondageService: SondageService) {
    // Configuration avec debounceTime (attendre 1 seconde après la saisie)
    // et switchMap pour appeler l'API Genderize
    this.prenomSubject
      .pipe(
        debounceTime(1000), // si l’utilisateur tape “A-l-i-c-e”, un seul appel sera fait 1 seconde après la fin
        filter(prenom => prenom.trim().length > 0), // Filtrer les prénoms vides
        switchMap(prenom => { //switchMap pour annuler les appels précédents
          // Appel de l'API Genderize.io
          this.chargementAPI = true;
          this.messageErreur = '';
          return this.sondageService.getPrenomInfo(prenom);//appelles ton service pour récupérer les infos du prénom
        })
      )
      .subscribe({ 
        next: (resultat) => { //C’est exécuté à chaque résultat de l’API réussi.
          this.chargementAPI = false;
          if (resultat) {
            this.resultatActuel = resultat; // stocker le résultat actuel
            this.afficherResultats = true;
            
            // *** CORRECTION : Changer le thème selon le genre ***
            if (resultat.genre === 'masculin') {
              this.themeActuel = 'masculin';
            } else if (resultat.genre === 'feminin') {
              this.themeActuel = 'feminin';
            } else {
              this.themeActuel = 'neutre';
            }
            
            // Ajouter à l'historique si pas déjà présent
            const existe = this.historique.some(h => 
              h.prenom.toLowerCase() === resultat.prenom.toLowerCase()
            );
            if (!existe) {
              this.historique.unshift(resultat);
              // Limiter l'historique à 10 éléments
              if (this.historique.length > 10) {
                this.historique.pop();
              }
            }
          } else {
            this.messageErreur = 'Erreur lors de la récupération des données.';
            this.afficherResultats = false;
            this.themeActuel = 'neutre';
          }
        },
        error: (error) => {
          console.error('Erreur:', error);
          this.chargementAPI = false;
          this.messageErreur = 'Erreur de connexion à l\'API.';
          this.afficherResultats = false;
        }
      });
  }

  // Méthode appelée quand l'utilisateur tape dans le champ
  onPrenomChange() {
    if (this.prenom.trim().length > 0) {
      this.prenomSubject.next(this.prenom.trim()); // émettre la valeur du prénom la valeur du prénom dans mon Subject RxJS (prenomSubject). 
    } else {
      this.afficherResultats = false;
      this.resultatActuel = null;
      this.themeActuel = 'neutre';
    }
  }
  

  // Sélectionner un prénom de l'historique
  selectionnerHistorique(resultat: ResultatPrenom) {
    this.prenom = resultat.prenom;
    this.resultatActuel = resultat;
    this.afficherResultats = true;
    
    // Changer le thème selon le genre
    if (resultat.genre === 'masculin') {
      this.themeActuel = 'masculin';
    } else if (resultat.genre === 'feminin') {
      this.themeActuel = 'feminin';
    } else {
      this.themeActuel = 'neutre';
    }
  }

  // Réinitialiser
  reinitialiser() {
    this.prenom = '';
    this.afficherResultats = false;
    this.resultatActuel = null;
    this.historique = [];
    this.messageErreur = '';
    this.data = [];
    this.genreSelectionne = null;
    this.pourcentageMasculin = 0;
    this.pourcentageFeminin = 0;
    this.nombreMasculin = 0;
    this.nombreFeminin = 0;
    this.prenomsMasculins = [];
    this.prenomsFeminins = [];
    this.themeActuel = 'neutre';
  }
  
  // Obtenir la couleur selon le genre
  getCouleurGenre(genre: string): string {
    if (genre === 'masculin') return '#3b82f6';
    if (genre === 'feminin') return '#ec4899';
    return '#000000ff';
  }
  
  // Obtenir l'icône selon le genre
  getIconeGenre(genre: string): string {
    if (genre === 'masculin') return '👨';
    if (genre === 'feminin') return '👩';
    return '❓';
  }
}

