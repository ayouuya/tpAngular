# 🔍 Analyseur de Prénoms avec API Genderize.io

## 📋 Description

Application Angular moderne qui utilise l'API Genderize.io pour analyser les prénoms et déterminer leur genre avec un pourcentage de probabilité.

## ✨ Fonctionnalités

### 🎯 Opérateurs RxJS utilisés :

1. **debounceTime(1000)** - Attend 1 seconde après la dernière frappe avant d'appeler l'API
2. **filter** - Filtre les prénoms vides pour éviter les appels API inutiles
3. **switchMap** - Annule les requêtes précédentes et lance une nouvelle requête API

### 🔄 Flux de données :

```
Utilisateur tape un prénom → 
debounceTime (1s) → 
filter (prénom non vide) → 
switchMap (appel API Genderize.io) → 
Affichage des résultats
```

### 📊 Informations affichées :

- **Genre** : Masculin, Féminin ou Inconnu
- **Probabilité** : Pourcentage de confiance (0-100%)
- **Échantillons** : Nombre de personnes dans la base de données
- **Historique** : Les 10 dernières recherches

## 🎨 Design Moderne

- Interface réactive et responsive
- Animations fluides
- Dégradés de couleurs modernes
- Cartes avec ombres élégantes
- Indicateur de chargement animé
- Barre de progression dynamique

## 🚀 Utilisation

1. Tapez un prénom dans la barre de recherche
2. Attendez 1 seconde (debounceTime)
3. Les résultats s'affichent automatiquement :
   - Genre du prénom
   - Pourcentage de probabilité
   - Nombre d'échantillons dans la base de données
4. Cliquez sur un prénom dans l'historique pour le revoir
5. Cliquez sur "Réinitialiser l'historique" pour tout effacer

## 📡 API Utilisée

**Genderize.io** : https://api.genderize.io/
- API gratuite pour déterminer le genre d'un prénom
- Basée sur des millions de données
- Retourne le genre et la probabilité

Exemple de requête :
```
https://api.genderize.io/?name=aya
```

Réponse :
```json
{
  "name": "aya",
  "gender": "female",
  "probability": 0.98,
  "count": 25432
}
```

## 🛠️ Technologies

- **Angular 18+** (Standalone Components)
- **RxJS** (Reactive Programming)
- **HttpClient** (HTTP Requests)
- **CSS3** (Animations & Gradients)
- **TypeScript**

## 📱 Responsive

L'application s'adapte automatiquement à tous les écrans :
- Desktop (> 768px)
- Tablet
- Mobile

## 🎓 Concepts RxJS pour débutants

### 1. **Subject**
Un Subject est comme un canal de communication. On peut y envoyer des valeurs avec `.next()`.

### 2. **debounceTime**
Attend un certain temps après la dernière action avant d'exécuter le code. Parfait pour les champs de recherche !

### 3. **filter**
Filtre les valeurs selon une condition (comme un if).

### 4. **switchMap**
Annule la requête précédente et lance la nouvelle. Idéal pour les appels API !

## 🎯 Exemple d'utilisation

```typescript
// Quand l'utilisateur tape "Aya"
this.prenomSubject
  .pipe(
    debounceTime(1000),     // Attend 1 seconde
    filter(p => p.length > 0), // Vérifie que ce n'est pas vide
    switchMap(prenom => 
      this.api.getPrenomInfo(prenom) // Appelle l'API
    )
  )
  .subscribe(resultat => {
    // Affiche : Genre: Féminin, Probabilité: 98%
  });
```

## 🎨 Personnalisation

Les couleurs sont définies dans les variables CSS :
```css
:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --bg-gradient: linear-gradient(to bottom right, #f8fafc, #e2e8f0);
}
```

## 📝 Notes

- L'API gratuite est limitée à 1000 requêtes/jour
- Les résultats sont basés sur des statistiques
- Certains prénoms peuvent ne pas être dans la base de données

---

Créé avec ❤️ en utilisant Angular et RxJS
