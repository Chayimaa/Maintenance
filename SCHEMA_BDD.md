# Schéma de Base de Données - Parc d'Attraction

## Diagramme Entité-Relation

```
┌─────────────────┐         ┌─────────────────┐
│    attraction   │         │      users      │
├─────────────────┤         ├─────────────────┤
│ attraction_id PK│         │ users_id PK     │
│ nom             │         │ name            │
│ description     │         │ password        │
│ difficulte      │         └─────────────────┘
│ visible         │
└────────┬────────┘
         │
         │ 1
         │
         │ N
         │
┌────────▼────────┐
│    critique    │
├────────────────┤
│ critique_id PK │
│ attraction_id FK│
│ texte          │
│ note           │
│ nom            │
│ prenom         │
│ date_creation  │
└────────────────┘
```

## Description détaillée des tables

### Table `attraction`

**Description** : Stocke les informations sur les attractions du parc.

| Colonne | Type | NULL | Défaut | Contraintes | Description |
|---------|------|------|--------|-------------|-------------|
| attraction_id | INT | NO | AUTO_INCREMENT | PRIMARY KEY | Identifiant unique |
| nom | VARCHAR(255) | NO | - | - | Nom de l'attraction |
| description | VARCHAR(255) | NO | - | - | Description de l'attraction |
| difficulte | INT | YES | NULL | - | Niveau de difficulté (1-5) |
| visible | BOOL | NO | TRUE | - | Visible pour les visiteurs |

**Index** :
- PRIMARY KEY sur `attraction_id`

**Exemple de données** :
```sql
INSERT INTO attraction (nom, description, difficulte, visible) 
VALUES ('Silver Star', 'Montagne russe', 3, 1);
```

### Table `users`

**Description** : Stocke les comptes administrateurs.

| Colonne | Type | NULL | Défaut | Contraintes | Description |
|---------|------|------|--------|-------------|-------------|
| users_id | INT | NO | AUTO_INCREMENT | PRIMARY KEY | Identifiant unique |
| name | VARCHAR(255) | NO | - | UNIQUE (recommandé) | Nom d'utilisateur |
| password | VARCHAR(255) | NO | - | - | Mot de passe |

**Index** :
- PRIMARY KEY sur `users_id`
- Recommandation : INDEX UNIQUE sur `name`

**Exemple de données** :
```sql
INSERT INTO users (name, password) 
VALUES ('toto', 'toto');
```

### Table `critique`

**Description** : Stocke les critiques laissées par les visiteurs sur les attractions.

| Colonne | Type | NULL | Défaut | Contraintes | Description |
|---------|------|------|--------|-------------|-------------|
| critique_id | INT | NO | AUTO_INCREMENT | PRIMARY KEY | Identifiant unique |
| attraction_id | INT | NO | - | FOREIGN KEY, ON DELETE CASCADE | Référence à l'attraction |
| texte | TEXT | NO | - | - | Texte de la critique |
| note | INT | NO | - | CHECK (note >= 1 AND note <= 5) | Note de 1 à 5 |
| nom | VARCHAR(255) | YES | NULL | - | Nom du critiqueur (optionnel) |
| prenom | VARCHAR(255) | YES | NULL | - | Prénom du critiqueur (optionnel) |
| date_creation | DATETIME | NO | CURRENT_TIMESTAMP | - | Date de création |

**Index** :
- PRIMARY KEY sur `critique_id`
- FOREIGN KEY sur `attraction_id` référençant `attraction(attraction_id)`
- Recommandation : INDEX sur `attraction_id` pour améliorer les performances

**Contraintes** :
- `note` doit être entre 1 et 5
- Suppression en cascade : si une attraction est supprimée, toutes ses critiques sont supprimées

**Exemple de données** :
```sql
INSERT INTO critique (attraction_id, texte, note, nom, prenom) 
VALUES (1, 'Super attraction, très impressionnante!', 5, 'Dupont', 'Jean');
```

## Relations

### Relation `attraction` → `critique`
- **Type** : One-to-Many (1:N)
- **Cardinalité** : Une attraction peut avoir plusieurs critiques
- **Contrainte** : ON DELETE CASCADE
- **Description** : Chaque critique est associée à une seule attraction. Si une attraction est supprimée, toutes ses critiques sont automatiquement supprimées.

## Requêtes SQL utiles

### Récupérer les attractions visibles avec leur note moyenne
```sql
SELECT 
    a.attraction_id,
    a.nom,
    a.description,
    a.difficulte,
    COALESCE(AVG(c.note), 0) as note_moyenne,
    COUNT(c.critique_id) as nombre_critiques
FROM attraction a
LEFT JOIN critique c ON a.attraction_id = c.attraction_id
WHERE a.visible = 1
GROUP BY a.attraction_id, a.nom, a.description, a.difficulte
ORDER BY note_moyenne DESC;
```

### Récupérer les critiques d'une attraction avec informations
```sql
SELECT 
    c.critique_id,
    c.texte,
    c.note,
    COALESCE(CONCAT(c.prenom, ' ', c.nom), 'Anonyme') as auteur,
    c.date_creation
FROM critique c
WHERE c.attraction_id = ?
ORDER BY c.date_creation DESC;
```

### Statistiques par attraction
```sql
SELECT 
    a.nom,
    COUNT(c.critique_id) as total_critiques,
    AVG(c.note) as note_moyenne,
    MIN(c.note) as note_min,
    MAX(c.note) as note_max
FROM attraction a
LEFT JOIN critique c ON a.attraction_id = c.attraction_id
GROUP BY a.attraction_id, a.nom;
```

## Recommandations d'amélioration

### Index à ajouter
```sql
-- Index sur attraction_id dans critique pour améliorer les jointures
CREATE INDEX idx_critique_attraction_id ON critique(attraction_id);

-- Index sur visible dans attraction pour améliorer les filtres
CREATE INDEX idx_attraction_visible ON attraction(visible);

-- Index sur date_creation dans critique pour améliorer les tris
CREATE INDEX idx_critique_date ON critique(date_creation DESC);
```

### Contraintes à ajouter
```sql
-- Contrainte unique sur le nom d'utilisateur
ALTER TABLE users ADD CONSTRAINT uk_users_name UNIQUE (name);

-- Contrainte de longueur minimale pour le texte de critique
-- (à gérer au niveau application car MySQL ne supporte pas CHECK sur TEXT)
```

### Colonnes à ajouter (futures améliorations)
```sql
-- Table attraction
ALTER TABLE attraction ADD COLUMN image_url VARCHAR(500);
ALTER TABLE attraction ADD COLUMN duree INT COMMENT 'Durée en minutes';
ALTER TABLE attraction ADD COLUMN age_minimum INT;
ALTER TABLE attraction ADD COLUMN date_creation DATETIME DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE attraction ADD COLUMN date_modification DATETIME ON UPDATE CURRENT_TIMESTAMP;

-- Table critique
ALTER TABLE critique ADD COLUMN approuve BOOL DEFAULT FALSE;
ALTER TABLE critique ADD COLUMN signale BOOL DEFAULT FALSE;
ALTER TABLE critique ADD COLUMN users_id INT COMMENT 'Si l\'utilisateur est connecté';

-- Table users
ALTER TABLE users ADD COLUMN email VARCHAR(255);
ALTER TABLE users ADD COLUMN role VARCHAR(50) DEFAULT 'admin';
ALTER TABLE users ADD COLUMN date_creation DATETIME DEFAULT CURRENT_TIMESTAMP;
```

---

*Schéma généré le 2026-02-20*
