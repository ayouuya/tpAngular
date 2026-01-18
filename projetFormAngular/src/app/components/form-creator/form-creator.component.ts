import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FormService } from '../../services/form';
import { Form, FormField } from '../../models/inputs.model';

@Component({
  selector: 'app-form-creator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-creator.component.html',
  styleUrl: './form-creator.component.css'
})
export class FormCreatorComponent {
  // Informations du formulaire
  formTitle: string = '';
  formDescription: string = '';

  // Liste des champs du formulaire
  fields: FormField[] = [];

  // Champ en cours de création
  newField: FormField = {
    id: '',
    label: '',
    type: 'text',
    required: false,
    options: []
  };

  // Pour le type 'select' : texte des options
  newOption: string = '';

  constructor(
    private formService: FormService,
    private router: Router
  ) {}

  // Ajouter un champ à la liste
  addField(): void {
    if (!this.newField.label) {
      alert('Le label du champ est obligatoire !');
      return;
    }

    // Créer un ID unique pour le champ
    const field: FormField = {
      id: 'field_' + Date.now(),
      label: this.newField.label,
      type: this.newField.type,
      required: this.newField.required,
      options: this.newField.type === 'select' ? [...this.newField.options!] : undefined
    };

    this.fields.push(field);

    // Réinitialiser le champ
    this.newField = {
      id: '',
      label: '',
      type: 'text',
      required: false,
      options: []
    };
  }

  // Supprimer un champ
  removeField(index: number): void {
    this.fields.splice(index, 1);
  }

  // Ajouter une option pour le type 'select'
  addOption(): void {
    if (this.newOption.trim()) {
      if (!this.newField.options) {
        this.newField.options = [];
      }
      this.newField.options.push(this.newOption.trim());
      this.newOption = '';
    }
  }

  // Supprimer une option
  removeOption(index: number): void {
    this.newField.options?.splice(index, 1);
  }

  // Sauvegarder le formulaire complet
  saveForm(): void {
    if (!this.formTitle) {
      alert('Le titre du formulaire est obligatoire !');
      return;
    }

    if (this.fields.length === 0) {
      alert('Ajoutez au moins un champ !');
      return;
    }

    const form: Form = {
      id: 'form_' + Date.now(),
      title: this.formTitle,
      description: this.formDescription,
      fields: this.fields,
      createdAt: new Date()
    };

    this.formService.saveForm(form);
    alert('✅ Formulaire créé avec succès !');
    this.router.navigate(['/admin']);
  }

  // Annuler et retourner au dashboard
  cancel(): void {
    if (confirm('Voulez-vous vraiment annuler ? Les modifications seront perdues.')) {
      this.router.navigate(['/admin']);
    }
  }
}
