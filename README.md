# 📚 Collection de TPs Angular

Collection de travaux pratiques Angular couvrant différents concepts et fonctionnalités du framework. Chaque projet est indépendant et démontre des aspects spécifiques du développement Angular moderne.

## 🎯 Projets Inclus

### 1. 📝 ExamManager - Gestion d'Examens Universitaires

**Dossier:** `angular_exam_manager/`

Application complète de gestion d'examens avec architecture full-stack :
- **Frontend:** Angular 19 avec RxJS et architecture modulaire
- **Backend:** ASP.NET Core Web API avec Entity Framework
- Authentification et autorisation par rôles (Enseignant/Administrateur)
- CRUD complet pour examens, salles et surveillants
- Guards de sécurisation et lazy loading
- Système de notifications

**Technologies:** Angular 19, RxJS, .NET Core, Entity Framework, TypeScript

📄 [Documentation détaillée](angular_exam_manager/exam_manager_app/README.md)

---

### 2. ✅ My-todo-app - Application de Gestion de Tâches

**Dossier:** `My-todo-app/`

Application de gestion de tâches (Todo List) démontrant les concepts de base d'Angular :
- Gestion d'état local
- Binding de données bidirectionnel
- Événements et formulaires
- Composants réutilisables

**Technologies:** Angular 20, TypeScript

---

### 3. 📋 ProjetFormAngular - Gestion de Formulaires

**Dossier:** `projetFormAngular/`

Projet focalisé sur les formulaires Angular :
- Formulaires réactifs (Reactive Forms)
- Validation de formulaires
- Angular Material
- Custom themes

**Technologies:** Angular 20, Angular Material, TypeScript

---

### 4. 🔄 RjxTest - RxJS et Programmation Réactive

**Dossier:** `rjxTest/`

Projet d'apprentissage de RxJS et la programmation réactive :
- Observables et Opérateurs RxJS
- Gestion d'état réactive
- Flux de données asynchrones
- Patterns de programmation réactive

**Technologies:** Angular 20, RxJS, TypeScript

📄 [Documentation API](rjxTest/rjxTest/API_USAGE.md)

---

### 5. 👨‍🎓 StudentManager - Gestion d'Étudiants

**Dossier:** `studentManger/`

Application de gestion d'étudiants avec fonctionnalités avancées :
- CRUD complet d'étudiants
- Recherche et filtrage
- Statistiques et visualisations
- Formulaires détaillés
- Server-Side Rendering (SSR)

**Technologies:** Angular 20, SSR, TypeScript

---

## 🚀 Installation et Utilisation

### Prérequis

- Node.js (version 18 ou supérieure)
- npm ou yarn
- Angular CLI (`npm install -g @angular/cli`)
- .NET SDK 8.0+ (pour ExamManager backend uniquement)

### Installation Générale

Chaque projet peut être installé et exécuté indépendamment :

```bash
# Naviguer vers le dossier du projet souhaité
cd <nom-du-projet>

# Installer les dépendances
npm install

# Lancer le serveur de développement
ng serve
```

L'application sera accessible à l'adresse : `http://localhost:4200/`

### Installation Spécifique - ExamManager (Full-Stack)

Pour le projet ExamManager qui inclut un backend .NET :

#### Frontend
```bash
cd angular_exam_manager/exam_manager_app
npm install
ng serve
```

#### Backend
```bash
cd angular_exam_manager/ExamManager.API
dotnet restore
dotnet run
```

Le backend sera accessible à : `https://localhost:7157/` (ou le port configuré)

---

## 📦 Structure du Repository

```
angular_git/
├── angular_exam_manager/       # TP Gestion d'examens (Full-Stack)
│   ├── exam_manager_app/       # Frontend Angular
│   └── ExamManager.API/        # Backend .NET Core
├── My-todo-app/                # TP Todo List
├── projetFormAngular/          # TP Formulaires Angular
├── rjxTest/                    # TP RxJS
├── studentManger/              # TP Gestion d'étudiants
└── README.md                   # Ce fichier
```

---

## 🛠️ Commandes Utiles

### Pour tous les projets Angular

```bash
# Démarrer le serveur de développement
ng serve

# Compiler le projet pour la production
ng build

# Exécuter les tests unitaires
ng test

# Générer un nouveau composant
ng generate component nom-composant

# Générer un nouveau service
ng generate service nom-service
```

### Ports de développement

Par défaut, chaque projet utilise le port 4200. Pour exécuter plusieurs projets simultanément :

```bash
ng serve --port 4201  # Pour un deuxième projet
ng serve --port 4202  # Pour un troisième projet, etc.
```

---

## 📚 Concepts Abordés

### Concepts de Base
- ✅ Composants et Templates
- ✅ Data Binding (One-way et Two-way)
- ✅ Directives structurelles (*ngIf, *ngFor)
- ✅ Event Binding
- ✅ Services et Dependency Injection

### Concepts Intermédiaires
- ✅ Routing et Navigation
- ✅ Formulaires réactifs
- ✅ HTTP Client et API
- ✅ RxJS et Observables
- ✅ Pipes personnalisés
- ✅ Guards de route

### Concepts Avancés
- ✅ Architecture modulaire
- ✅ Lazy Loading
- ✅ State Management
- ✅ Server-Side Rendering (SSR)
- ✅ Authentication et Authorization
- ✅ Angular Material

---

## 🔧 Technologies Utilisées

- **Angular:** Versions 19-20
- **TypeScript:** ES2022+
- **RxJS:** Programmation réactive
- **Angular Material:** UI Components
- **ASP.NET Core:** Backend API (.NET 8)
- **Entity Framework Core:** ORM
- **Bootstrap:** Styling (certains projets)

---

## 📖 Ressources d'Apprentissage

- [Documentation officielle Angular](https://angular.dev/)
- [RxJS Documentation](https://rxjs.dev/)
- [Angular Material](https://material.angular.io/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

---

## 🤝 Contribution

Ces projets sont des TPs à but éducatif. N'hésitez pas à :
- Explorer le code
- Modifier et expérimenter
- Ajouter de nouvelles fonctionnalités
- Partager vos améliorations

---

## 📝 Notes

- Chaque projet possède sa propre documentation dans son dossier respectif
- Les projets sont indépendants et peuvent être utilisés séparément
- Certains projets utilisent des versions différentes d'Angular pour démontrer l'évolution du framework

---

## 📄 Licence

Projets éducatifs - Libre d'utilisation pour l'apprentissage

---

**Développé dans le cadre de formations Angular** 🚀
