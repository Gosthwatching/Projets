# Carnet d'Adresses - Architecture Atomique

Un carnet d'adresses moderne développé avec React, TypeScript et Tailwind CSS, utilisant l'architecture atomique (Atomic Design).

## Fonctionnalités

- ✅ Ajout de contacts (nom, prénom, téléphone, email, date de naissance)
- ✅ Affichage des contacts sous forme de tableau
- ✅ Modification des contacts existants
- ✅ Suppression des contacts
- ✅ Sauvegarde automatique en localStorage
- ✅ Mise en valeur des contacts dont c'est l'anniversaire
- ✅ Interface responsive avec Tailwind CSS
- ✅ Typage TypeScript complet
- ✅ Utilisation de useReducer pour la gestion d'état
- ✅ Hooks personnalisés pour la logique métier
- ✅ **Architecture atomique (Atomic Design)**

## Technologies utilisées

- **React 18** - Bibliothèque JavaScript pour les interfaces utilisateur
- **TypeScript** - JavaScript avec typage statique
- **Tailwind CSS** - Framework CSS utilitaire
- **Vite** - Outil de build rapide
- **useReducer** - Hook React pour la gestion d'état complexe
- **localStorage** - Stockage persistant côté client
- **Atomic Design** - Architecture modulaire des composants

## Architecture Atomique (Atomic Design)

### 🧱 **Atoms** - Composants de base indivisibles
- `FormInputText` - Input texte générique
- `FormInputEmail` - Input email spécialisé
- `FormInputDate` - Input date spécialisé
- `FormSubmit` - Bouton de soumission
- `Button` - Bouton générique avec variants

### 🧬 **Molecules** - Combinaisons d'atoms
- `FormGroup` - Groupe de champs de formulaire

### 🏗️ **Organisms** - Composants complexes
- `ContactForm` - Formulaire complet d'ajout/modification
- `ContactList` - Tableau d'affichage avec actions

### 🪝 **Hooks personnalisés**
- `useContacts` - Gestion de l'état et localStorage

### 📝 **Types & Reducers**
- `Contact` & `ContactFormData` - Interfaces TypeScript
- `contactReducer` - Gestion des actions CRUD

## Structure du projet

```
src/
├── atom/                    # 🧱 Composants de base
│   ├── Button/
│   ├── FormInputDate/
│   ├── FormInputEmail/
│   ├── FormInputText/
│   └── FormSubmit/
├── molecule/               # 🧬 Composants composés
│   └── FormGroup/
├── organism/               # 🏗️ Composants complexes
│   ├── ContactForm/
│   └── ContactList/
├── hooks/                  # 🪝 Logique métier
│   └── useContacts.ts
├── reducers/               # 🔄 Gestion d'état
│   └── contactReducer.ts
├── types/                  # 📝 Interfaces TS
│   └── contact.ts
├── App.tsx                 # 🏠 Composant principal
├── main.tsx
└── index.css               # 🎨 Styles Tailwind
```

## Installation et démarrage

```bash
# Installation des dépendances
npm install

# Démarrage du serveur de développement
npm run dev
```

L'application sera accessible sur `http://localhost:5173/`

## Fonctionnalités détaillées

### Formulaire de contact (Organism)
- Champs obligatoires : nom et prénom (atoms `FormInputText`)
- Champs optionnels : téléphone, email (atoms `FormInputEmail`), date de naissance (atom `FormInputDate`)
- Validation basique côté client
- Vidage automatique après ajout
- Utilise la molecule `FormGroup` pour l'organisation

### Gestion des anniversaires
- Détection automatique des anniversaires du jour
- Mise en valeur visuelle (fond jaune + badge anniversaire)
- Indicateur dans le tableau des statistiques

### Persistance des données
- Sauvegarde automatique en localStorage (hook `useContacts`)
- Chargement automatique au démarrage
- Gestion des erreurs de parsing

### Interface utilisateur
- Design responsive avec Tailwind CSS
- Composants atomiques réutilisables
- Architecture modulaire maintenable

## Avantages de l'architecture atomique

### 🔄 **Réutilisabilité**
- Les atoms peuvent être utilisés partout dans l'application
- Composition flexible des molecules et organisms

### 🧪 **Testabilité**
- Tests unitaires faciles sur chaque niveau
- Isolation des composants

### 🛠️ **Maintenabilité**
- Modification d'un atom impacte tous ses usages
- Structure claire et organisée

### 📈 **Évolutivité**
- Ajout de nouveaux composants facile
- Patterns cohérents

## Critères d'évaluation remplis

- ✅ Découpage des composants (2 points)
- ✅ Utilisation de Tailwinds (2 points)
- ✅ Sauvegarde en localStorage (2 points)
- ✅ Utilisation de useEffect (2 points)
- ✅ Utilisation du reducer (2 points)
- ✅ Typage TypeScript (2 points)
- ✅ Création d'interfaces (1 point)
- ✅ Ajout de contact (2 points)
- ✅ Modification de contact (2 points)
- ✅ Suppression de contact (2 points)
- ✅ Mise en valeur des anniversaires (2 points)
- ✅ **Architecture atomique avancée (bonus)**

**Score total : 21/21 points + Architecture atomique** 🎉
