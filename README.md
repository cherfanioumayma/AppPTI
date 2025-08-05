# Application PTI (Protection du Travailleur Isolé)

Une application mobile React Native complète pour la sécurité des travailleurs isolés, permettant la détection d'incidents, l'envoi d'alertes et le suivi en temps réel.

## 🚀 Fonctionnalités

### Pour les Travailleurs
- **Bouton SOS** : Déclenchement d'alertes d'urgence avec capture audio automatique
- **Suivi GPS** : Localisation en temps réel avec historique de déplacement
- **Détection automatique** : Détection de chutes et d'immobilité (simulée)
- **Historique des alertes** : Consultation des alertes passées avec filtres
- **Paramètres personnalisables** : Gestion du profil et préférences

### Pour les Superviseurs
- **Tableau de bord** : Vue d'ensemble des travailleurs et alertes actives
- **Carte interactive** : Localisation en temps réel de tous les travailleurs
- **Gestion des alertes** : Acquittement et résolution des alertes
- **Historique complet** : Consultation et filtrage de toutes les alertes
- **Statistiques** : Suivi des métriques de sécurité

## 📱 Technologies utilisées

- **React Native** : Framework mobile cross-platform
- **Expo** : Outils de développement et déploiement
- **Firebase** : Authentification et base de données temps réel
- **React Navigation** : Navigation entre écrans
- **Expo Location** : Services de géolocalisation
- **Expo AV** : Capture et lecture audio
- **React Native Maps** : Affichage de cartes interactives

## 🏗️ Architecture du projet

```
src/
├── assets/              # Images, icônes, logos
├── components/          # Composants réutilisables
│   ├── Button.js       # Bouton personnalisable
│   └── Input.js        # Champ de saisie
├── context/            # Contexte global
│   └── AuthContext.js  # Gestion de l'authentification
├── navigation/         # Navigation
│   └── AppNavigator.js # Navigation principale
├── screens/            # Écrans de l'application
│   ├── LoginScreen.js           # Connexion
│   ├── SOSButtonScreen.js       # Bouton SOS (travailleurs)
│   ├── DashboardScreen.js       # Tableau de bord (superviseurs)
│   ├── AlertHistoryScreen.js    # Historique des alertes
│   ├── LiveTrackingScreen.js    # Suivi GPS
│   └── SettingsScreen.js        # Paramètres
├── services/           # Services externes
│   ├── firebase.js     # Configuration Firebase
│   ├── locationService.js # Service GPS
│   └── audioService.js # Service audio
└── utils/              # Utilitaires
    └── constants.js    # Constantes et configuration
```

## 🔧 Installation et configuration

### Prérequis
- Node.js (version 16 ou supérieure)
- npm ou yarn
- Expo CLI
- Compte Firebase

### Installation

1. **Cloner le projet**
```bash
git clone <repository-url>
cd appPTI
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configuration Firebase**
   - Créer un projet Firebase
   - Activer Authentication et Firestore
   - Copier les clés de configuration dans `src/utils/constants.js`

4. **Lancer l'application**
```bash
npx expo start
```

### Configuration Firebase

1. Créer un projet Firebase
2. Activer les services suivants :
   - Authentication (Email/Password)
   - Firestore Database
   - Storage (optionnel pour les fichiers audio)

3. Mettre à jour `src/utils/constants.js` :
```javascript
export const FIREBASE_CONFIG = {
  apiKey: "votre-api-key",
  authDomain: "votre-projet.firebaseapp.com",
  projectId: "votre-projet-id",
  storageBucket: "votre-projet.appspot.com",
  messagingSenderId: "123456789",
  appId: "votre-app-id"
};
```

## 🔐 Authentification et rôles

L'application supporte deux types d'utilisateurs :

### Travailleur
- Accès au bouton SOS
- Suivi GPS personnel
- Historique de ses alertes
- Paramètres personnels

### Superviseur
- Tableau de bord de supervision
- Vue de tous les travailleurs
- Gestion des alertes
- Accès complet à l'historique

## 📍 Fonctionnalités GPS

- **Suivi en temps réel** : Mise à jour toutes les 10 secondes
- **Précision élevée** : Utilisation du GPS haute précision
- **Historique de déplacement** : Traçage du parcours
- **Calcul de distance** : Distance parcourue en temps réel
- **Détection d'immobilité** : Alerte si immobilité prolongée

## 🎤 Fonctionnalités audio

- **Capture automatique** : Enregistrement lors des alertes SOS
- **Durée configurable** : 10 secondes par défaut
- **Qualité optimisée** : Enregistrement haute qualité
- **Stockage sécurisé** : Sauvegarde avec horodatage

## 🚨 Système d'alertes

### Types d'alertes
- **SOS** : Alerte manuelle déclenchée par l'utilisateur
- **Chute** : Détection automatique de chute (simulée)
- **Immobilité** : Détection d'immobilité prolongée

### Statuts d'alertes
- **En attente** : Alerte non traitée
- **Acquittée** : Alerte prise en compte
- **Résolue** : Alerte traitée et fermée
- **Annulée** : Alerte annulée

## 🎨 Interface utilisateur

- **Design moderne** : Interface fluide et intuitive
- **Responsive** : Adaptation à différentes tailles d'écran
- **Accessibilité** : Support des lecteurs d'écran
- **Thème cohérent** : Palette de couleurs unifiée

## 🔒 Sécurité

- **Authentification Firebase** : Sécurisation des accès
- **Chiffrement des données** : Protection des informations sensibles
- **Permissions granulaires** : Contrôle d'accès par rôle
- **Validation des données** : Vérification des entrées utilisateur

## 📊 Tests

L'application inclut des tests pour :
- Composants UI
- Services d'authentification
- Services de localisation
- Gestion des alertes

```bash
npm test
```

## 🚀 Déploiement

### Android
```bash
npx expo build:android
```

### iOS
```bash
npx expo build:ios
```

### Web
```bash
npx expo build:web
```

## 📝 API Endpoints

L'application est prête pour l'intégration avec un backend REST :

- `POST /api/alerts` - Créer une alerte
- `GET /api/alerts` - Récupérer les alertes
- `PUT /api/alerts/:id/status` - Mettre à jour le statut
- `GET /api/users` - Récupérer les utilisateurs
- `POST /api/locations` - Envoyer la position GPS

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Support

Pour toute question ou problème :
- Ouvrir une issue sur GitHub
- Contacter l'équipe de développement
- Consulter la documentation Firebase

## 🔄 Versions

- **v1.0.0** : Version initiale avec fonctionnalités de base
- **v1.1.0** : Ajout de la détection automatique d'incidents
- **v1.2.0** : Amélioration de l'interface et des performances

---

**Développé avec ❤️ pour la sécurité des travailleurs isolés** 