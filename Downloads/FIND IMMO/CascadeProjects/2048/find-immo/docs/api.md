# FIND Immo API Documentation

## Overview

L'API FIND Immo est une RESTful API qui permet aux développeurs d'intégrer les fonctionnalités de la plateforme immobilière dans leurs applications.

**Base URL:** `https://api.findimmo.ga/v1`

**Authentication:** Bearer Token (JWT)

## Authentication

### Obtenir un token d'accès

```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "user_123",
      "email": "user@example.com",
      "role": "LOCATAIRE",
      "prenom": "Jean",
      "nom": "Dupont"
    },
    "expiresIn": 86400
  }
}
```

### Utiliser le token

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Endpoints

### Biens Immobiliers

#### Lister les biens

```http
GET /properties?page=1&limit=20&transaction=louer&type=appartement&ville=Libreville
```

**Query Parameters:**
- `page` (integer): Numéro de page (default: 1)
- `limit` (integer): Nombre de résultats par page (default: 20, max: 100)
- `transaction` (string): Type de transaction (`louer`|`vendre`)
- `type` (string): Type de bien (`appartement`|`maison`|`villa`|`studio`|`terrain`)
- `ville` (string): Ville
- `quartier` (string): Quartier
- `prixMin` (integer): Prix minimum
- `prixMax` (integer): Prix maximum
- `surfaceMin` (integer): Surface minimum
- `surfaceMax` (integer): Surface maximum
- `sortBy` (string): Tri (`recents`|`prix_asc`|`prix_desc`|`surface`)

**Response:**
```json
{
  "success": true,
  "data": {
    "properties": [
      {
        "id": "prop_123",
        "titre": "Bel appartement F4 à Angondjé",
        "type": "appartement",
        "transaction": "louer",
        "prix": 500000,
        "surface": 120,
        "chambres": 4,
        "sallesDeBain": 2,
        "etat": "meuble",
        "quartier": "Angondjé",
        "ville": "Libreville",
        "photos": ["https://cdn.findimmo.ga/properties/prop_123/1.jpg"],
        "description": "Magnifique appartement...",
        "bailleurId": "user_456",
        "bailleurNom": "Marie Ondo",
        "createdAt": "2024-01-15T10:30:00Z",
        "updatedAt": "2024-01-15T10:30:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150,
      "totalPages": 8
    }
  }
}
```

#### Détails d'un bien

```http
GET /properties/{id}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "prop_123",
    "titre": "Bel appartement F4 à Angondjé",
    "type": "appartement",
    "transaction": "louer",
    "prix": 500000,
    "surface": 120,
    "chambres": 4,
    "sallesDeBain": 2,
    "etat": "meuble",
    "quartier": "Angondjé",
    "ville": "Libreville",
    "adresse": "Rue des Palmiers, Angondjé",
    "photos": [
      "https://cdn.findimmo.ga/properties/prop_123/1.jpg",
      "https://cdn.findimmo.ga/properties/prop_123/2.jpg"
    ],
    "description": "Magnifique appartement...",
    "equipements": ["climatisation", "parking", "gardien"],
    "bailleurId": "user_456",
    "bailleurNom": "Marie Ondo",
    "bailleurTelephone": "+241066112233",
    "bailleurEmail": "marie.ondo@example.com",
    "vues": 1234,
    "isNew": true,
    "isPremium": false,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

#### Créer une annonce (Bailleur uniquement)

```http
POST /properties
Authorization: Bearer {token}
Content-Type: application/json

{
  "titre": "Bel appartement F4 à Angondjé",
  "type": "appartement",
  "transaction": "louer",
  "prix": 500000,
  "surface": 120,
  "chambres": 4,
  "sallesDeBain": 2,
  "etat": "meuble",
  "quartier": "Angondjé",
  "ville": "Libreville",
  "adresse": "Rue des Palmiers, Angondjé",
  "description": "Magnifique appartement...",
  "equipements": ["climatisation", "parking"],
  "photos": ["base64_image_data_or_url"]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "prop_456",
    "message": "Annonce créée avec succès"
  }
}
```

#### Mettre à jour une annonce

```http
PUT /properties/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "prix": 450000,
  "description": "Description mise à jour..."
}
```

#### Supprimer une annonce

```http
DELETE /properties/{id}
Authorization: Bearer {token}
```

### Utilisateurs

#### Profil utilisateur

```http
GET /users/me
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "user_123",
    "email": "user@example.com",
    "prenom": "Jean",
    "nom": "Dupont",
    "role": "LOCATAIRE",
    "telephone": "+241066112233",
    "isActive": true,
    "hasVisitPass": true,
    "visitPassExpiry": "2024-12-31T23:59:59Z",
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

#### Mettre à jour le profil

```http
PUT /users/me
Authorization: Bearer {token}
Content-Type: application/json

{
  "prenom": "Jean",
  "nom": "Dupont",
  "telephone": "+241066112233"
}
```

### Visites

#### Demander une visite

```http
POST /visits
Authorization: Bearer {token}
Content-Type: application/json

{
  "bienId": "prop_123",
  "dateSouhaitee": "2024-01-25",
  "heureSouhaitee": "14:00",
  "message": "Je souhaiterais visiter cet appartement"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "visit_789",
    "statut": "en_attente",
    "message": "Demande de visite envoyée"
  }
}
```

#### Lister les demandes de visite (Bailleur)

```http
GET /visits?statut=en_attente
Authorization: Bearer {token}
```

#### Répondre à une demande de visite

```http
PUT /visits/{id}/status
Authorization: Bearer {token}
Content-Type: application/json

{
  "statut": "confirme",
  "motifRefus": null
}
```

### Messages

#### Envoyer un message

```http
POST /messages
Authorization: Bearer {token}
Content-Type: application/json

{
  "recipientId": "user_456",
  "bienId": "prop_123",
  "content": "Bonjour, je suis intéressé par votre bien"
}
```

#### Lister les conversations

```http
GET /messages
Authorization: Bearer {token}
```

#### Messages d'une conversation

```http
GET /messages/{conversationId}
Authorization: Bearer {token}
```

### Favoris

#### Ajouter aux favoris

```http
POST /favorites
Authorization: Bearer {token}
Content-Type: application/json

{
  "bienId": "prop_123"
}
```

#### Lister les favoris

```http
GET /favorites
Authorization: Bearer {token}
```

#### Supprimer des favoris

```http
DELETE /favorites/{bienId}
Authorization: Bearer {token}
```

### Paiements

#### Créer un paiement

```http
POST /payments
Authorization: Bearer {token}
Content-Type: application/json

{
  "type": "forfait_visite",
  "method": "stripe",
  "amount": 10000,
  "currency": "XAF"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "paymentId": "pay_123",
    "clientSecret": "pi_123_secret",
    "amount": 10000,
    "currency": "XAF"
  }
}
```

#### Confirmer un paiement (Webhook)

```http
POST /payments/webhook
```

### Alertes

#### Créer une alerte

```http
POST /alerts
Authorization: Bearer {token}
Content-Type: application/json

{
  "filters": {
    "transaction": "louer",
    "type": "appartement",
    "ville": "Libreville",
    "prixMax": 500000
  },
  "frequence": "quotidien"
}
```

#### Lister les alertes

```http
GET /alerts
Authorization: Bearer {token}
```

### Recherche Avancée

```http
POST /search
Content-Type: application/json

{
  "filters": {
    "transaction": "louer",
    "type": "appartement",
    "ville": "Libreville",
    "quartier": "Angondjé",
    "prixMin": 300000,
    "prixMax": 600000,
    "surfaceMin": 80,
    "chambresMin": 3
  },
  "sortBy": "prix_asc",
  "page": 1,
  "limit": 20
}
```

## Erreurs

L'API utilise les codes d'erreur HTTP standards :

- `200` - Succès
- `201` - Créé
- `400` - Requête invalide
- `401` - Non authentifié
- `403` - Accès refusé
- `404` - Non trouvé
- `429` - Trop de requêtes
- `500` - Erreur serveur

**Format d'erreur:**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Données invalides",
    "details": {
      "prix": "Le prix doit être supérieur à 0"
    }
  }
}
```

## Limites de Rate Limiting

- **Authentification:** 10 requêtes/minute
- **Recherche:** 100 requêtes/minute
- **Création:** 5 requêtes/minute
- **Upload:** 2 requêtes/minute

## Webhooks

### Paiement confirmé

```http
POST {webhook_url}
Content-Type: application/json
X-FindImmo-Signature: sha256=hash

{
  "event": "payment.confirmed",
  "data": {
    "paymentId": "pay_123",
    "userId": "user_456",
    "type": "forfait_visite",
    "amount": 10000,
    "currency": "XAF",
    "status": "confirmed"
  }
}
```

### Nouveau message

```http
POST {webhook_url}
Content-Type: application/json
X-FindImmo-Signature: sha256=hash

{
  "event": "message.new",
  "data": {
    "messageId": "msg_123",
    "senderId": "user_456",
    "recipientId": "user_789",
    "bienId": "prop_123",
    "content": "Bonjour..."
  }
}
```

## SDK

### JavaScript/TypeScript

```bash
npm install @findimmo/sdk
```

```javascript
import { FindImmoAPI } from '@findimmo/sdk'

const api = new FindImmoAPI({
  baseURL: 'https://api.findimmo.ga/v1',
  token: 'your-jwt-token'
})

// Rechercher des biens
const properties = await api.properties.list({
  transaction: 'louer',
  ville: 'Libreville'
})

// Créer une annonce
const property = await api.properties.create({
  titre: 'Bel appartement...',
  type: 'appartement',
  // ...
})
```

### Python

```bash
pip install findimmo-python
```

```python
from findimmo import FindImmoAPI

api = FindImmoAPI(
    base_url='https://api.findimmo.ga/v1',
    token='your-jwt-token'
)

# Rechercher des biens
properties = api.properties.list(
    transaction='louer',
    ville='Libreville'
)
```

## Support

- **Documentation:** https://docs.findimmo.ga
- **Email:** api-support@findimmo.ga
- **WhatsApp:** +241 07 44 00 00
- **Status Page:** https://status.findimmo.ga

## Changelog

### v1.2.0 (2024-01-15)
- Ajout des alertes immobilières
- Amélioration de la recherche avancée
- Nouveaux webhooks

### v1.1.0 (2024-01-01)
- Ajout du système de messagerie
- Support des comparaisons de biens
- Optimisation des performances

### v1.0.0 (2023-12-01)
- Version initiale
- Authentification JWT
- CRUD biens immobiliers
- Système de visites
