import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormService } from '../../services/form';
import { Form } from '../../models/inputs.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  forms: Form[] = [];  // Liste des formulaires

  constructor(
    private formService: FormService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Charger les formulaires au démarrage
    this.loadForms();
  }

  // Charger tous les formulaires depuis localStorage
  loadForms(): void {
    this.forms = this.formService.getForms();
  }

  // Aller à la page de création de formulaire
  createNewForm(): void {
    this.router.navigate(['/admin/create']);
  }

  // Supprimer un formulaire
  deleteForm(id: string): void {
    if (confirm('Voulez-vous vraiment supprimer ce formulaire ?')) {
      this.formService.deleteForm(id);
      this.loadForms();  // Recharger la liste
    }
  }

  // Copier le lien du formulaire
  copyFormLink(id: string): void {
    const link = `${window.location.origin}/form/${id}`;
    navigator.clipboard.writeText(link);
    alert('Lien copié ! ' + link);
  }

  // Voir les réponses d'un formulaire
  viewResponses(id: string): void {
    const responses = this.formService.getResponsesByFormId(id);
    alert(`Ce formulaire a ${responses.length} réponse(s)`);
  }
}
