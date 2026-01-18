import { Injectable } from '@angular/core';
import { Form, FormResponse } from '../models/inputs.model';

@Injectable({
  providedIn: 'root'   // Service disponible dans toute l'application
})
export class FormService {
  // 🔑 Clés pour le localStorage
  private readonly FORMS_KEY = 'custom_forms';
  private readonly RESPONSES_KEY = 'form_responses';

  // 📋 GESTION DES FORMULAIRES

  // Récupérer tous les formulaires
  getForms(): Form[] {
    const data = localStorage.getItem(this.FORMS_KEY);
    return data ? JSON.parse(data) : [];
  }

  // Récupérer un formulaire par son ID
  getFormById(id: string): Form | undefined {
    const forms = this.getForms();
    return forms.find(form => form.id === id);
  }

  // Sauvegarder un nouveau formulaire
  saveForm(form: Form): void {
    const forms = this.getForms();
    forms.push(form);
    localStorage.setItem(this.FORMS_KEY, JSON.stringify(forms));
  }

  // Supprimer un formulaire
  deleteForm(id: string): void {
    const forms = this.getForms().filter(form => form.id !== id);
    localStorage.setItem(this.FORMS_KEY, JSON.stringify(forms));
  }

  // ✅ GESTION DES RÉPONSES

  // Récupérer toutes les réponses
  getResponses(): FormResponse[] {
    const data = localStorage.getItem(this.RESPONSES_KEY);
    return data ? JSON.parse(data) : [];
  }

  // Récupérer les réponses d'un formulaire spécifique
  getResponsesByFormId(formId: string): FormResponse[] {
    return this.getResponses().filter(response => response.formId === formId);
  }

  // Sauvegarder une réponse utilisateur
  saveResponse(response: FormResponse): void {
    const responses = this.getResponses();
    responses.push(response);
    localStorage.setItem(this.RESPONSES_KEY, JSON.stringify(responses));
  }
}
