import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { FormCreatorComponent } from './components/form-creator/form-creator.component';
import { FormViewComponent } from './components/form-view/form-view.component';

export const routes: Routes = [
  // Page d'accueil = Dashboard Admin
  { path: '', redirectTo: '/admin', pathMatch: 'full' },
  
  // Dashboard admin : liste des formulaires
  { path: 'admin', component: DashboardComponent },
  
  // Créer un nouveau formulaire
  { path: 'admin/create', component: FormCreatorComponent },
  
  // Page utilisateur : remplir un formulaire
  { path: 'form/:id', component: FormViewComponent },
  
  // Redirection pour les routes inconnues
  { path: '**', redirectTo: '/admin' }
];
