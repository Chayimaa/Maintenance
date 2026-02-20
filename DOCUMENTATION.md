# Documentation - Parc d'Attraction

## Table des matières
1. [Documentation technique](#documentation-technique)
2. [Documentation fonctionnelle](#documentation-fonctionnelle)
3. [Schéma de base de données](#schéma-de-base-de-données)
4. [Améliorations possibles](#améliorations-possibles)

---

## Documentation technique

### Architecture de l'application

L'application est composée de trois parties principales :

#### 1. Frontend (Angular 17)
- **Framework** : Angular 17 avec Material Design
- **Architecture** : Standalone components
- **Services** : 
  - `AttractionService` : Gestion des attractions
  - `CritiqueService` : Gestion des critiques
  - `AuthService` : Authentification
  - `TranslationService` : Internationalisation (i18n)
- **Intercepteur HTTP** : `authInterceptor` pour ajouter le token d'authentification

#### 2. Backend (Flask - Python 3.10)
- **Framework** : Flask avec Flask-CORS
- **Structure** :
  - `app.py` : Point d'entrée de l'API
  - `controller/attraction.py` : Logique métier pour les attractions
  - `controller/critique.py` : Logique métier pour les critiques
  - `controller/auth/auth.py` : Gestion de l'authentification JWT
  - `request/request.py` : Fonctions utilitaires pour la base de données

#### 3. Base de données (MariaDB)
- **SGBD** : MariaDB
- **Tables** :
  - `attraction` : Stocke les attractions
  - `users` : Stocke les utilisateurs administrateurs
  - `critique` : Stocke les critiques des visiteurs

### Technologies utilisées

- **Frontend** :
  - Angular 17
  - Angular Material 17
  - RxJS
  - TypeScript

- **Backend** :
  - Python 3.10
  - Flask 2.2.2
  - Flask-CORS 3.0.10
  - PyJWT 2.6.0
  - MariaDB connector 1.0.11

- **Infrastructure** :
  - Docker & Docker Compose
  - Nginx (reverse proxy avec SSL)
  - MariaDB

### Configuration et déploiement

#### Structure Docker
- **web** : Conteneur Angular (port 4200)
- **api** : Conteneur Flask (port 5000)
- **database** : Conteneur MariaDB (port 3306)
- **nginx** : Reverse proxy avec SSL (port 443)

#### Variables d'environnement
- Base de données :
  - `MYSQL_ROOT_PASSWORD=mysqlroot`
  - `MYSQL_DATABASE=parc`
  - `MYSQL_USER=mysqlusr`
  - `MYSQL_PASSWORD=mysqlpwd`

### Sécurité

- **Authentification** : JWT (JSON Web Tokens)
- **Protection SQL** : Requêtes paramétrées pour éviter les injections SQL
- **CORS** : Configuré pour autoriser les requêtes depuis le frontend
- **SSL/TLS** : Certificats auto-signés pour HTTPS

### API REST

#### Endpoints Attractions
- `GET /attraction?visible_only=true` : Récupère les attractions (filtrées si visible_only=true)
- `POST /attraction` : Crée une attraction (nécessite authentification)
- `GET /attraction/<id>` : Récupère une attraction spécifique
- `DELETE /attraction/<id>` : Supprime une attraction (nécessite authentification)

#### Endpoints Critiques
- `GET /critique?attraction_id=<id>` : Récupère les critiques (optionnellement filtrées par attraction)
- `POST /critique` : Crée une critique
- `GET /critique/<id>` : Récupère une critique spécifique
- `DELETE /critique/<id>` : Supprime une critique

#### Endpoints Authentification
- `POST /login` : Authentifie un utilisateur et retourne un token JWT

---

## Documentation fonctionnelle

### Utilisateurs

#### Visiteurs (non authentifiés)
Les visiteurs peuvent :
1. **Consulter les attractions visibles** : Voir uniquement les attractions marquées comme visibles
2. **Lire les critiques** : Consulter les critiques et notes moyennes des attractions
3. **Ajouter des critiques** : 
   - Ouvrir une popup de formulaire
   - Remplir le texte (minimum 10 caractères)
   - Donner une note de 1 à 5 étoiles
   - Optionnellement renseigner nom et prénom (sinon anonyme)
4. **Changer de langue** : Basculer entre français et anglais

#### Administrateurs (authentifiés)
Les administrateurs peuvent :
1. **Se connecter** : Via la page de login avec nom d'utilisateur et mot de passe
2. **Gérer les attractions** :
   - Voir toutes les attractions (visibles et non visibles)
   - Ajouter de nouvelles attractions
   - Modifier les attractions existantes
   - Définir la visibilité (visible/non visible pour les visiteurs)
   - Définir la difficulté (1 à 5)

### Fonctionnalités principales

#### 1. Gestion de la visibilité
- Les administrateurs peuvent marquer une attraction comme visible ou non
- Les visiteurs ne voient que les attractions visibles
- Même en accédant directement aux URLs de l'API, les visiteurs ne peuvent pas voir les attractions non visibles

#### 2. Système de critiques
- Chaque attraction peut avoir plusieurs critiques
- Les critiques contiennent :
  - Un texte (obligatoire, minimum 10 caractères)
  - Une note de 1 à 5 étoiles (obligatoire)
  - Un nom et prénom (optionnels, anonyme si non renseignés)
  - Une date de création automatique
- Affichage de la note moyenne par attraction
- Affichage des critiques avec étoiles visuelles

#### 3. Internationalisation (i18n)
- Support du français et de l'anglais
- Changement de langue via un sélecteur dans la barre de navigation
- Toutes les interfaces sont traduites

#### 4. Interface améliorée
- Design moderne avec dégradés de couleurs
- Cartes Material Design pour les attractions
- Animations au survol
- Formulaire de critique dans une popup
- Interface responsive

---

## Schéma de base de données

### Table `attraction`

| Colonne | Type | Contraintes | Description |
|---------|------|-------------|-------------|
| attraction_id | INT | PRIMARY KEY, AUTO_INCREMENT | Identifiant unique de l'attraction |
| nom | VARCHAR(255) | NOT NULL | Nom de l'attraction |
| description | VARCHAR(255) | NOT NULL | Description de l'attraction |
| difficulte | INT | NULL | Niveau de difficulté (1-5) |
| visible | BOOL | DEFAULT TRUE | Visibilité pour les visiteurs |

### Table `users`

| Colonne | Type | Contraintes | Description |
|---------|------|-------------|-------------|
| users_id | INT | PRIMARY KEY, AUTO_INCREMENT | Identifiant unique de l'utilisateur |
| name | VARCHAR(255) | NOT NULL | Nom d'utilisateur |
| password | VARCHAR(255) | NOT NULL | Mot de passe (en clair - à améliorer) |

### Table `critique`

| Colonne | Type | Contraintes | Description |
|---------|------|-------------|-------------|
| critique_id | INT | PRIMARY KEY, AUTO_INCREMENT | Identifiant unique de la critique |
| attraction_id | INT | NOT NULL, FOREIGN KEY | Référence à l'attraction |
| texte | TEXT | NOT NULL | Texte de la critique |
| note | INT | NOT NULL, CHECK (1-5) | Note de 1 à 5 étoiles |
| nom | VARCHAR(255) | NULL | Nom du critiqueur (optionnel) |
| prenom | VARCHAR(255) | NULL | Prénom du critiqueur (optionnel) |
| date_creation | DATETIME | DEFAULT CURRENT_TIMESTAMP | Date de création |

### Relations

```
attraction (1) ----< (N) critique
```

- Une attraction peut avoir plusieurs critiques
- Une critique appartient à une seule attraction
- Suppression en cascade : si une attraction est supprimée, ses critiques le sont aussi

---

## Améliorations possibles

### Améliorations techniques

#### 1. Sécurité (Priorité : Haute - 3 jours)
- **Hachage des mots de passe** : Utiliser bcrypt ou argon2 au lieu de stocker les mots de passe en clair
- **HTTPS en production** : Remplacer les certificats auto-signés par des certificats Let's Encrypt
- **Rate limiting** : Limiter le nombre de requêtes par IP pour éviter les abus
- **Validation côté serveur** : Renforcer la validation des données entrantes
- **Sanitization** : Nettoyer les entrées utilisateur pour éviter les XSS

#### 2. Performance (Priorité : Moyenne - 2 jours)
- **Cache** : Mettre en cache les attractions et critiques fréquemment consultées
- **Pagination** : Paginer les listes d'attractions et de critiques
- **Lazy loading** : Charger les critiques à la demande
- **Optimisation des requêtes SQL** : Ajouter des index sur les colonnes fréquemment utilisées

#### 3. Architecture (Priorité : Moyenne - 4 jours)
- **Tests unitaires** : Ajouter des tests pour le backend (pytest) et frontend (Jasmine/Karma)
- **Tests d'intégration** : Tests end-to-end avec Cypress ou Playwright
- **CI/CD** : Pipeline de déploiement automatique
- **Logging** : Système de logs structurés (ELK stack ou équivalent)
- **Monitoring** : Ajouter des métriques et alertes (Prometheus, Grafana)

#### 4. Base de données (Priorité : Moyenne - 2 jours)
- **Migrations** : Système de migrations de base de données (Alembic pour Python)
- **Backup automatique** : Scripts de sauvegarde régulière
- **Index** : Ajouter des index sur `attraction_id` dans `critique`, `visible` dans `attraction`

### Améliorations fonctionnelles

#### 1. Gestion des utilisateurs (Priorité : Haute - 3 jours)
- **Inscription visiteurs** : Permettre aux visiteurs de créer un compte
- **Profil utilisateur** : Page de profil pour gérer ses critiques
- **Modération** : Interface pour modérer les critiques (supprimer, approuver)
- **Rôles** : Système de rôles (admin, modérateur, visiteur)

#### 2. Fonctionnalités critiques (Priorité : Haute - 2 jours)
- **Édition de critiques** : Permettre aux utilisateurs de modifier leurs critiques
- **Suppression de critiques** : Permettre aux utilisateurs de supprimer leurs critiques
- **Signalement** : Permettre de signaler des critiques inappropriées
- **Réponses aux critiques** : Permettre aux administrateurs de répondre aux critiques

#### 3. Recherche et filtres (Priorité : Moyenne - 2 jours)
- **Recherche** : Barre de recherche pour trouver des attractions
- **Filtres** : Filtrer par difficulté, note moyenne, nombre de critiques
- **Tri** : Trier par popularité, note, difficulté, nom

#### 4. Statistiques (Priorité : Basse - 2 jours)
- **Tableau de bord admin** : Statistiques sur les attractions les plus populaires
- **Graphiques** : Visualisation des notes moyennes, nombre de critiques
- **Rapports** : Export des données en CSV/PDF

#### 5. Expérience utilisateur (Priorité : Moyenne - 3 jours)
- **Images** : Ajouter des images aux attractions
- **Vidéos** : Support de vidéos pour les attractions
- **Favoris** : Permettre aux utilisateurs de marquer des attractions en favoris
- **Notifications** : Notifications pour les nouvelles attractions
- **Partage social** : Boutons de partage sur les réseaux sociaux

#### 6. Mobile (Priorité : Moyenne - 4 jours)
- **Application mobile** : Développer une application React Native ou Flutter
- **PWA** : Transformer l'application web en Progressive Web App
- **Responsive amélioré** : Optimiser l'interface pour mobile

### Estimation totale

- **Améliorations techniques** : ~11 jours
- **Améliorations fonctionnelles** : ~16 jours
- **Total** : ~27 jours de développement

---

## Guide d'utilisation

### Pour les développeurs

#### Installation
```bash
# Cloner le projet
git clone <repository-url>
cd ParcAttraction

# Construire les images Docker
docker compose build

# Lancer les conteneurs
docker compose up -d

# Initialiser la base de données
docker compose exec api python3 init.py
```

#### Accès
- Frontend : http://localhost:4200 ou https://parcattraction/accueil
- API : http://localhost:5000 ou https://api/
- Base de données : localhost:3306

#### Comptes par défaut
- Utilisateur : `toto`
- Mot de passe : `toto`

### Pour les utilisateurs finaux

1. **Consulter les attractions** : Accéder à la page d'accueil
2. **Ajouter une critique** : Cliquer sur "Ajouter une critique" sous une attraction
3. **Changer de langue** : Utiliser le sélecteur en haut à droite
4. **Se connecter (admin)** : Aller sur /login et utiliser les identifiants

---

*Documentation générée le 2026-02-20*
