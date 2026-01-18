# ExamManager API - Backend .NET 8

API REST complète pour la gestion des examens universitaires avec base de données MySQL.

## 🚀 Technologies

- **.NET 8.0** - Framework backend
- **Entity Framework Core 8.0** - ORM
- **MySQL** - Base de données
- **Pomelo.EntityFrameworkCore.MySql** - Provider MySQL pour EF Core
- **Swagger/OpenAPI** - Documentation API
- **ASP.NET Core CORS** - Cross-Origin Resource Sharing

## 📋 Prérequis

1. **.NET 8 SDK** : [Télécharger](https://dotnet.microsoft.com/download)
2. **MySQL Server** : [Télécharger](https://dev.mysql.com/downloads/)
3. **Visual Studio 2022** ou **VS Code** avec extension C#

## ⚙️ Configuration

### 1. Installation de MySQL

```bash
# Créer la base de données
mysql -u root -p
CREATE DATABASE ExamManagerDB;
```

### 2. Configuration de la connexion

Modifier `appsettings.json` avec vos paramètres MySQL :

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Port=3306;Database=ExamManagerDB;User=root;Password=VOTRE_MOT_DE_PASSE;"
  }
}
```

### 3. Installation des dépendances

```bash
cd ExamManager.API
dotnet restore
```

### 4. Création de la base de données avec migrations

```bash
# Installer l'outil EF Core (si pas déjà fait)
dotnet tool install --global dotnet-ef

# Créer la migration initiale
dotnet ef migrations add InitialCreate

# Appliquer la migration
dotnet ef database update
```

## 🏃 Démarrage

```bash
# Lancer l'API
dotnet run

# L'API sera disponible sur :
# - https://localhost:7001
# - http://localhost:5000
# - Swagger UI: https://localhost:7001/swagger
```

## 📡 Endpoints API

### Examens (`/api/exams`)
- `GET /api/exams` - Liste tous les examens
- `GET /api/exams/{id}` - Détails d'un examen
- `POST /api/exams` - Créer un examen
- `PUT /api/exams/{id}` - Modifier un examen
- `DELETE /api/exams/{id}` - Supprimer un examen

### Salles (`/api/rooms`)
- `GET /api/rooms` - Liste toutes les salles
- `GET /api/rooms/{id}` - Détails d'une salle
- `POST /api/rooms` - Créer une salle
- `PUT /api/rooms/{id}` - Modifier une salle
- `DELETE /api/rooms/{id}` - Supprimer une salle

### Surveillants (`/api/invigilators`)
- `GET /api/invigilators` - Liste tous les surveillants
- `GET /api/invigilators/{id}` - Détails d'un surveillant
- `POST /api/invigilators` - Créer un surveillant
- `PUT /api/invigilators/{id}` - Modifier un surveillant
- `DELETE /api/invigilators/{id}` - Supprimer un surveillant

### Utilisateurs (`/api/users`)
- `GET /api/users` - Liste tous les utilisateurs
- `GET /api/users/{id}` - Détails d'un utilisateur
- `POST /api/users/login` - Connexion
- `POST /api/users` - Créer un utilisateur
- `PUT /api/users/{id}` - Modifier un utilisateur
- `DELETE /api/users/{id}` - Supprimer un utilisateur

## 🗄️ Modèle de données

### Tables principales

1. **Exams** - Informations sur les examens
2. **Rooms** - Salles d'examen
3. **Invigilators** - Surveillants
4. **Users** - Utilisateurs du système
5. **ExamInvigilators** - Table de liaison Many-to-Many

### Relations

- Un **Exam** a une **Room** (1-N)
- Un **Exam** peut avoir plusieurs **Invigilators** (N-N)
- Un **Invigilator** peut surveiller plusieurs **Exams** (N-N)

## 🔧 Commandes utiles

```bash
# Créer une nouvelle migration
dotnet ef migrations add NomDeLaMigration

# Mettre à jour la base de données
dotnet ef database update

# Supprimer la dernière migration
dotnet ef migrations remove

# Voir le SQL généré
dotnet ef migrations script

# Nettoyer et reconstruire
dotnet clean
dotnet build
```

## 📦 Structure du projet

```
ExamManager.API/
├── Controllers/          # Contrôleurs API
│   ├── ExamsController.cs
│   ├── RoomsController.cs
│   ├── InvigilatorsController.cs
│   └── UsersController.cs
├── Models/              # Modèles de données
│   ├── Exam.cs
│   ├── Room.cs
│   ├── Invigilator.cs
│   ├── User.cs
│   └── ExamInvigilator.cs
├── Data/                # Contexte et initialisation BD
│   ├── ExamManagerDbContext.cs
│   └── DbInitializer.cs
├── Program.cs           # Point d'entrée
├── appsettings.json     # Configuration
└── ExamManager.API.csproj
```

## 🌐 CORS

L'API est configurée pour accepter les requêtes de `http://localhost:4200` (Angular).

Pour modifier :
```csharp
// Dans Program.cs
policy.WithOrigins("http://localhost:4200", "http://autre-origine")
```

## 📝 Données de test

Au premier démarrage, la base est automatiquement peuplée avec :
- 5 salles
- 5 surveillants
- 5 examens
- 3 utilisateurs

## 🐛 Dépannage

### Erreur de connexion MySQL
```bash
# Vérifier que MySQL est démarré
sudo service mysql status  # Linux
# ou
Get-Service MySQL  # Windows PowerShell
```

### Port déjà utilisé
Modifier dans `Properties/launchSettings.json` :
```json
"applicationUrl": "https://localhost:7002;http://localhost:5001"
```

## 📄 License

MIT
