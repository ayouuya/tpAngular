import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { FormService } from '../../services/form';
import { Form, FormResponse } from '../../models/inputs.model';

@Component({
  selector: 'app-form-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-view.component.html',
  styleUrl: './form-view.component.css'
})
export class FormViewComponent implements OnInit {
  form: Form | undefined;
  answers: { [fieldId: string]: any } = {};  // Stocke les réponses
  submitted: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private formService: FormService
  ) {}

  ngOnInit(): void {
    // Récupérer l'ID du formulaire depuis l'URL
    const formId = this.route.snapshot.paramMap.get('id');
    
    if (formId) {
      this.form = this.formService.getFormById(formId);
      
      if (!this.form) {
        alert('❌ Formulaire introuvable !');
        this.router.navigate(['/']);
      }
    }
  }

  // Soumettre le formulaire
  submitForm(): void {
    if (!this.form) return;

    // Vérifier que tous les champs obligatoires sont remplis
    for (const field of this.form.fields) {
      if (field.required && !this.answers[field.id]) {
        alert(`Le champ "${field.label}" est obligatoire !`);
        return;
      }
    }

    // Créer la réponse
    const response: FormResponse = {
      id: 'response_' + Date.now(),
      formId: this.form.id,
      answers: this.answers,
      submittedAt: new Date()
    };

    // Sauvegarder dans localStorage
    this.formService.saveResponse(response);
    
    this.submitted = true;
  }

  // Réinitialiser le formulaire
  resetForm(): void {
    this.answers = {};
    this.submitted = false;
  }
}
