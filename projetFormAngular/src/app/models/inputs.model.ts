// 📝 Définition d'un champ de formulaire
export interface FormField {
  id: string;                                    // Identifiant unique du champ
  label: string;                                 // Texte affiché pour l'utilisateur
  type: 'text' | 'email' | 'date' | 'select' | 'textarea';  // Type de champ
  required: boolean;                             // Champ obligatoire ou non
  options?: string[];                            // Options pour le type 'select'
}

// 📋 Définition d'un formulaire complet
export interface Form {
  id: string;                                    // Identifiant unique du formulaire
  title: string;                                 // Titre du formulaire
  description: string;                           // Description du formulaire
  fields: FormField[];                           // Liste des champs
  createdAt: Date;                               // Date de création
}

// ✅ Définition d'une réponse utilisateur
export interface FormResponse {
  id: string;                                    // Identifiant unique de la réponse
  formId: string;                                // ID du formulaire concerné
  answers: { [fieldId: string]: any };           // Réponses : { "field1": "valeur1", ... }
  submittedAt: Date;                             // Date de soumission
}
