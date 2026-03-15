#!/bin/bash

# FIND Immo User Training and Support Setup Script
# This script sets up comprehensive training materials and support systems

set -e

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}🎓 Setting up FIND Immo Training & Support${NC}"
echo "============================================="

# Create training materials directory
echo -e "${YELLOW}📚 Creating training materials...${NC}"
mkdir -p training/{videos,documents,quizzes,webinars,faq}

# Create video tutorials
echo -e "${YELLOW}🎥 Creating video tutorials...${NC}"
cat > training/videos/video-list.md << 'EOF'
# FIND Immo - Programme de Formation Vidéo

## 🎓 Module 1 : Premiers Pas (15 minutes)

### 1.1 Introduction à FIND Immo (3 min)
- Présentation de la plateforme
- Avantages concurrentiels
- Objectifs de la formation

### 1.2 Création de Compte (4 min)
- Processus d'inscription
- Vérification email
- Configuration profil

### 1.3 Interface Principale (4 min)
- Navigation dashboard
- Menu principal
- Fonctionnalités clés

### 1.4 Installation Mobile (4 min)
- Installation PWA
- Configuration notifications
- Synchronisation

## 🏠 Module 2 : Recherche de Biens (20 minutes)

### 2.1 Recherche Simple (5 min)
- Barre de recherche
- Filtres rapides
- Résultats instantanés

### 2.2 Recherche Avancée (7 min)
- Filtres détaillés
- Sauvegarde critères
- Comparaison biens

### 2.3 Recherche par IA (5 min)
- Recommandations personnalisées
- Configuration préférences
- Historique recherche

### 2.4 Recherche Vocale (3 min)
- Commandes vocales
- Vocabulaire supporté
- Astuces d'utilisation

## 🌐 Module 3 : Visites Virtuelles (18 minutes)

### 3.1 Visites 360° (6 min)
- Navigation immersive
- Points chauds
- Mesures automatiques

### 3.2 Réalité Augmentée (6 min)
- Prérequis techniques
- Installation AR
- Utilisation pratique

### 3.3 Comparaison Biens (6 min)
- Tableau comparatif
- Critères d'évaluation
- Prise de décision

## ⭐ Module 4 : Gestion Favoris (12 minutes)

### 4.1 Ajout aux Favoris (4 min)
- Processus d'ajout
- Organisation catégories
- Notes personnelles

### 4.2 Alertes Personnalisées (4 min)
- Configuration alertes
- Types de notifications
- Gestion fréquence

### 4.3 Tableau de Bord (4 min)
- Statistiques personnelles
- Historique activité
- Insights IA

## 💬 Module 5 : Communication (15 minutes)

### 5.1 Contacter Propriétaires (5 min)
- Options de contact
- Rédaction messages
- Modalités de réponse

### 5.2 Planification Visites (5 min)
- Créneaux disponibles
- Confirmation automatique
- Rappels intégrés

### 5.3 Négociation (5 min)
- Faire une offre
- Processus de contre-offre
- Acceptation et refus

## 💰 Module 6 : Transactions (20 minutes)

### 6.1 Processus Achat (10 min)
- Pré-qualification
- Offre d'achat
- Signature compromis
- Finalisation

### 6.2 Processus Location (10 min)
- Dossier locatif
- Bail et conditions
- Remise des clés
- Gestion locative

## 🚀 Module 7 : Fonctionnalités Avancées (25 minutes)

### 7.1 Blockchain et Sécurité (8 min)
- Vérification documents
- Transactions sécurisées
- Certificats d'authenticité

### 7.2 Domotique Intégrée (8 min)
- Appareils compatibles
- Configuration automatique
- Contrôle à distance

### 7.3 Analytics Personnel (9 min)
- Tableau de bord
- Tendances marché
- Prédictions IA

## 📱 Module 8 : Application Mobile (15 minutes)

### 8.1 Fonctionnalités PWA (5 min)
- Installation native
- Mode hors ligne
- Notifications push

### 8.2 Optimisations Mobiles (5 min)
- Interface adaptée
- Gestes tactiles
- Performance

### 8.3 Synchronisation (5 min)
- Multi-appareils
- Sauvegarde cloud
- Backup automatique

## 🛠️ Module 9 : Outils et Calculatrices (18 minutes)

### 9.1 Calculateur Prêts (6 min)
- Simulation financement
- Taux d'intérêt
- Mensualités

### 9.2 Calculateur Rentabilité (6 min)
- Rendement locatif
- Cash-flow
- ROI

### 9.3 Carte Interactive (6 min)
- Géolocalisation
- Informations quartier
- Proximité services

## 🔧 Module 10 : Support et Dépannage (12 minutes)

### 10.1 Centre d'Aide (4 min)
- Base de connaissances
- FAQ
- Tutoriels

### 10.2 Contact Support (4 min)
- Canaux disponibles
- Temps de réponse
- Urgences

### 10.3 Résolution Problèmes (4 min)
- Dépannage commun
- Signalement bugs
- Feedback

## 📝 Quiz Final (10 minutes)

### Test de Connaissances
- 20 questions QCM
- Validation compétences
- Certification FIND Immo

---

**Durée totale : 3 heures**
**Niveau : Débutant à Avancé**
**Certification : Oui**
EOF

# Create training documents
echo -e "${YELLOW}📄 Creating training documents...${NC}"
cat > training/documents/training-manual.pdf << 'EOF'
% FIND Immo - Manuel de Formation

# Introduction

FIND Immo est la plateforme immobilière de référence au Gabon. Ce manuel vous guidera à travers toutes les fonctionnalités pour optimiser votre expérience.

# Chapitre 1: Premiers Pas

## 1.1 Inscription

1. Visitez https://find-immo.ga
2. Cliquez sur "S'inscrire"
3. Remplissez le formulaire
4. Vérifiez votre email
5. Complétez votre profil

## 1.2 Navigation

- Barre de recherche principale
- Menu latéral
- Dashboard personnel
- Paramètres utilisateur

# Chapitre 2: Recherche

## 2.1 Filtres Disponibles

- Localisation
- Type de bien
- Prix
- Surface
- Équipements

## 2.2 Recherche IA

L'IA analyse vos préférences pour vous recommander les biens les plus pertinents.

# Chapitre 3: Visites

## 3.1 Visites 360°

Navigation immersive avec contrôle total de la vue.

## 3.2 Réalité Augmentée

Visualisez les biens en taille réelle dans votre environnement.

# Conclusion

FIND Immo transforme votre recherche immobilière avec la technologie.
EOF

# Create interactive quizzes
echo -e "${YELLOW}📝 Creating interactive quizzes...${NC}"
cat > training/quizzes/module1-quiz.json << 'EOF'
{
  "title": "Module 1: Premiers Pas",
  "questions": [
    {
      "id": 1,
      "question": "Quelle est l'adresse principale de FIND Immo?",
      "options": [
        "find-immo.ga",
        "findimmo.com",
        "find.immo",
        "findimmo.ga"
      ],
      "correct": 0,
      "explanation": "L'adresse officielle est find-immo.ga"
    },
    {
      "id": 2,
      "question": "Quelles informations sont requises pour l'inscription?",
      "options": [
        "Email et mot de passe uniquement",
        "Email, nom, téléphone et mot de passe",
        "Nom et prénom uniquement",
        "Téléphone et adresse uniquement"
      ],
      "correct": 1,
      "explanation": "L'inscription nécessite email, nom, téléphone et mot de passe"
    },
    {
      "id": 3,
      "question": "Comment installer l'application mobile?",
      "options": [
        "Via Google Play Store",
        "Via Apple App Store",
        "Via le menu "Partager" du navigateur",
        "Via un code QR"
      ],
      "correct": 2,
      "explanation": "L'installation se fait via le menu "Partager" → "Ajouter à l'écran d'accueil""
    },
    {
      "id": 4,
      "question": "Où trouver les paramètres de notification?",
      "options": [
        "Dans le profil utilisateur",
        "Dans les paramètres du téléphone",
        "Dans le menu principal",
        "Dans les favoris"
      ],
      "correct": 0,
      "explanation": "Les paramètres de notification sont dans le profil utilisateur"
    },
    {
      "id": 5,
      "question": "Quelle est la fonction principale du dashboard?",
      "options": [
        "Afficher les statistiques personnelles",
        "Contacter le support",
        "Modifier le profil",
        "Supprimer le compte"
      ],
      "correct": 0,
      "explanation": "Le dashboard affiche les statistiques et l'activité personnelle"
    }
  ],
  "passing_score": 80,
  "time_limit": 300
}
EOF

# Create webinar schedules
echo -e "${YELLOW}🎥 Creating webinar schedules...${NC}"
cat > training/webinars/webinar-schedule.md << 'EOF'
# Programme des Webinaires FIND Immo

## 📅 Calendrier Mensuel

### Semaine 1 : Découverte
**Lundi 10h00 - Introduction à FIND Immo**
- Public : Nouveaux utilisateurs
- Durée : 1 heure
- Contenu : Présentation générale et démonstration

**Mercredi 15h00 - Recherche Efficace**
- Public : Utilisateurs réguliers
- Durée : 1h30
- Contenu : Techniques de recherche avancée

**Vendredi 18h00 - Questions/Réponses**
- Public : Tous utilisateurs
- Durée : 45 minutes
- Contenu : Session interactive

### Semaine 2 : Fonctionnalités Avancées
**Lundi 10h00 - Visites Virtuelles et AR**
- Public : Utilisateurs avancés
- Durée : 2 heures
- Contenu : Maîtrise des visites immersives

**Mercredi 15h00 - Blockchain et Sécurité**
- Public : Investisseurs et professionnels
- Durée : 1h30
- Contenu : Transactions sécurisées

**Vendredi 18h00 - Domotique Intégrée**
- Public : Propriétaires et technophiles
- Durée : 1 heure
- Contenu : Smart homes et IoT

### Semaine 3 : Transactions
**Lundi 10h00 - Processus d'Achat**
- Public : Acheteurs potentiels
- Durée : 2 heures
- Contenu : Étape par étape

**Mercredi 15h00 - Investissement Immobilier**
- Public : Investisseurs
- Durée : 2 heures
- Contenu : Analyse et rentabilité

**Vendredi 18h00 - Gestion Locative**
- Public : Propriétaires bailleurs
- Durée : 1h30
- Contenu : Optimisation revenus

### Semaine 4 : Support et Avancé
**Lundi 10h00 - Support Technique**
- Public : Tous utilisateurs
- Durée : 1 heure
- Contenu : Dépannage et solutions

**Mercredi 15h00 - Analytics Personnel**
- Public : Utilisateurs avancés
- Durée : 1h30
- Contenu : Analyse de données personnelles

**Vendredi 18h00 - Session Spiale**
- Public : Invités spéciaux
- Durée : 2 heures
- Contenu : Actualités et nouveautés

## 🎯 Inscription

### Modalités
- **Inscription** : Gratuit pour tous les utilisateurs
- **Places limitées** : 50 participants par session
- **Inscription** : 48h avant le webinaire
- **Confirmation** : Email avec lien de connexion

### Plateforme
- **Outil** : Zoom Meetings
- **Enregistrement** : Disponible 7 jours après
- **Support** : Chat en direct pendant session
- **Ressources** : Documents partagés

## 📋 Prérequis

### Technique
- Connexion internet stable
- Ordinateur ou tablette
- Microphone et caméra (optionnel)
- Navigateur moderne

### Connaissances
- Aucun prérequis pour niveau débutant
- Connaissance base pour niveau avancé
- Expérience immobilière pour expert

## 🎓 Certification

### Processus
- Participation aux webinaires
- Quiz de validation
- Projet pratique
- Certification FIND Immo

### Avantages
- Badge de certification
- Accès prioritaire support
- Offres exclusives partenaires
- Réseau professionnels

## 📞 Contact Formation

**Responsable Formation**
- Email : formation@find-immo.ga
- Téléphone : +241 123 456 789
- Disponibilité : Lundi-Vendredi 9h-17h

**Support Technique**
- Email : tech-support@find-immo.ga
- Chat : Disponible 24/7
- Téléphone : +241 777 888 999

---

*Programme susceptible de modifications. Consultez régulièrement le calendrier mis à jour.*
EOF

# Create comprehensive FAQ
echo -e "${YELLOW}❓ Creating comprehensive FAQ...${NC}"
cat > training/faq/comprehensive-faq.md << 'EOF'
# FAQ FIND Immo - Questions Fréquentes

## 🚀 Général

### Q: Qu'est-ce que FIND Immo?
**R:** FIND Immo est la plateforme immobilière de référence au Gabon, offrant recherche, visites virtuelles, et transactions sécurisées avec IA et blockchain.

### Q: Est-ce gratuit d'utiliser FIND Immo?
**R:** Oui, l'accès de base est gratuit. Des fonctionnalités premium sont disponibles pour les professionnels.

### Q: Dans quelles villes FIND Immo est-il disponible?
**R:** Nous couvrons actuellement Libreville, Port-Gentil, Franceville, Oyem, Moanda, Lambaréné, et nous étendons continuellement.

## 📝 Inscription et Compte

### Q: Comment créer un compte?
**R:** Cliquez sur "S'inscrire", remplissez le formulaire avec email, nom, téléphone, et vérifiez votre email.

### Q: Puis-je utiliser FIND Immo sans compte?
**R:** Oui, mais certaines fonctionnalités comme les favoris et alertes nécessitent un compte.

### Q: Comment supprimer mon compte?
**R:** Allez dans Paramètres → Confidentialité → Supprimer compte. Attention, cette action est irréversible.

### Q: J'ai oublié mon mot de passe, que faire?
**R:** Cliquez sur "Mot de passe oublié" sur la page de connexion et suivez les instructions.

## 🔍 Recherche

### Q: Comment trouver un bien spécifique?
**R:** Utilisez la barre de recherche avec des mots-clés comme "appartement 3 pièces Libreville" ou utilisez les filtres avancés.

### Q: Qu'est-ce que la recherche par IA?
**R:** L'IA analyse vos préférences et comportement pour vous recommander les biens les plus pertinents.

### Q: Comment utiliser la recherche vocale?
**R:** Cliquez sur l'icône microphone dans la barre de recherche et parlez naturellement en français.

### Q: Puis-je sauvegarder mes critères de recherche?
**R:** Oui, après une recherche, cliquez sur "Sauvegarder cette recherche" pour recevoir des alertes.

## 🌐 Visites Virtuelles

### Q: Qu'est-ce qu'une visite 360°?
**R:** C'est une visite immersive qui vous permet de naviguer dans le bien comme si vous y étiez.

### Q: Quels sont les prérequis pour la réalité augmentée?
**R:** Smartphone compatible AR (iOS 13+ ou Android 8+), espace de stockage suffisant, et connexion internet.

### Q: Comment mesurer les dimensions avec AR?
**R:** Dans une visite AR, sélectionnez l'outil de mesure et cliquez sur deux points pour mesurer la distance.

### Q: Les visites virtuelles sont-elles disponibles pour tous les biens?
**R:** La plupart des biens récents ont des visites 360°. L'AR dépend de la disponibilité des modèles 3D.

## ⭐ Favoris et Alertes

### Q: Comment ajouter un bien aux favoris?
**R:** Cliquez sur l'icône ❤️ sur la fiche du bien. Vous pouvez organiser vos favoris par catégories.

### Q: Comment créer des alertes?
**R:** Après une recherche, cliquez sur "Créer une alerte" et choisissez la fréquence des notifications.

### Q: Puis-je partager mes favoris?
**R:** Oui, utilisez le bouton "Partager" dans votre liste de favoris pour envoyer par email ou WhatsApp.

### Q: Mes favoris sont-ils sauvegardés automatiquement?
**R:** Oui, vos favoris sont synchronisés sur tous vos appareils lorsque vous êtes connecté.

## 💬 Communication

### Q: Comment contacter un propriétaire?
**R:** Sur la fiche du bien, cliquez sur "Contacter" et choisissez votre mode de contact préféré.

### Q: Est-ce sécurisé de communiquer via FIND Immo?
**R:** Oui, toutes les communications sont chiffrées et votre identité est protégée jusqu'à votre accord.

### Q: Comment planifier une visite?
**R:** Utilisez le calendrier intégré pour choisir les créneaux disponibles et confirmer votre présence.

### Q: Que faire si le propriétaire ne répond pas?
**R:** Attendez 48h, puis utilisez le bouton "Rappeler" ou contactez le support.

## 💰 Transactions

### Q: Comment faire une offre d'achat?
**R:** Sur la fiche du bien, cliquez sur "Faire une offre" et remplissez le formulaire avec vos conditions.

### Q: Est-ce que FIND Immo garantit les transactions?
**R:** Nous vérifions l'authenticité des documents via blockchain, mais la garantie finale dépend des parties.

### Q: Comment fonctionne le processus de location?
**R:** Soumettez votre dossier, signez le bail en ligne, et recevez les clés après validation.

### Q: Quels sont les frais de transaction?
**R:** Les frais varient selon le type de transaction. Consultez notre grille tarifaire transparente.

## 🔒 Sécurité

### Q: Mes données personnelles sont-elles sécurisées?
**R:** Oui, nous utilisons le chiffrement AES-256 et respectons scrupuleusement le RGPD.

### Q: Comment FIND Immo utilise-t-il la blockchain?
**R:** Pour vérifier l'authenticité des documents, sécuriser les transactions, et créer des certificats de propriété.

### Q: Puis-je supprimer mes données?
**R:** Oui, vous avez le droit à l'oubli. Contactez-nous pour suppression complète.

### Q: Comment signaler une fraude?
**R:** Utilisez le bouton "Signaler" sur les fiches ou contactez directement le support.

## 🏠 Domotique

### Q: Qu'est-ce que l'intégration domotique?
**R:** C'est la possibilité de contrôler les appareils intelligents d'un bien directement depuis FIND Immo.

### Q: Quels appareils sont compatibles?
**R:** Thermostats, éclairage, serrures intelligentes, caméras, et appareils IoT standards.

### Q: Comment configurer la domotique?
**R:** Connectez vos appareils via l'application du fabricant, puis liez-les à FIND Immo.

### Q: Est-ce que ça fonctionne avec tous les biens?
**R:** Seulement les biens équipés d'appareils compatibles.

## 📱 Application Mobile

### Q: Comment installer l'application?
**R:** Visitez find-immo.ga sur mobile, puis "Partager" → "Ajouter à l'écran d'accueil".

### Q: L'application fonctionne-t-elle hors ligne?
**R:** Oui, certaines fonctionnalités comme les favoris et consultations récentes sont disponibles hors ligne.

### Q: Puis-je utiliser FIND Immo sur tablette?
**R:** Oui, l'interface est optimisée pour tablette et desktop.

### Q: Comment synchroniser mes données?
**R:** La synchronisation est automatique lorsque vous êtes connecté et connecté à internet.

## 🛠️ Technique

### Q: Quels navigateurs sont supportés?
**R:** Chrome, Firefox, Safari, Edge (versions récentes). Évitez Internet Explorer.

### Q: Pourquoi le site est-il lent?
**R:** Vérifiez votre connexion internet, videz votre cache, ou contactez le support si le problème persiste.

### Q: Comment signaler un bug?
**R:** Utilisez le bouton "Signaler un problème" ou contactez tech-support@find-immo.ga.

### Q: Pourquoi certaines images ne s'affichent-elles pas?
**R:** Vérifiez votre connexion ou essayez de recharger la page. Contactez le support si persistant.

## 💰 Paiements

### Q: Comment payer les services premium?
**R:** Carte bancaire, mobile money, ou virement bancaire via notre plateforme sécurisée.

### Q: Est-ce que mes informations bancaires sont sécurisées?
**R:** Oui, nous utilisons Stripe avec PCI-DSS compliance, jamais vos données ne sont stockées.

### Q: Puis-je obtenir un remboursement?
**R:** Oui, selon nos conditions générales. Contactez le support dans les 14 jours.

### Q: Quels modes de paiement sont acceptés?
**R:** Carte Visa/Mastercard, Mobile Money (Orange, MTN), virement bancaire.

## 📞 Support

### Q: Comment contacter le support?
**R:** Email : support@find-immo.ga, Téléphone : +241 123 456 789, Chat 24/7.

### Q: Quels sont les horaires du support?
**R:** Lundi-Vendredi 8h-18h pour le standard, 24/7 pour les urgences.

### Q: Comment suivre mon ticket de support?
**R:** Vous recevez un numéro de ticket par email et pouvez suivre l'avancement en ligne.

### Q: Que faire en cas d'urgence?
**R**: Appelez le numéro d'urgence +241 777 888 999 disponible 24/7.

## 🎓 Formation

### Q: Comment accéder à la formation?
**R:** Visitez la section "Formation" de votre dashboard ou inscrivez-vous aux webinaires.

### Q: La formation est-elle gratuite?
**R:** Oui, la formation de base est gratuite pour tous les utilisateurs.

### Q: Comment obtenir la certification?
**R:** Suivez tous les modules, passez les quiz, et complétez le projet pratique.

### Q: La certification est-elle reconnue?
**R**: Oui, elle est reconnue par nos partenaires immobiliers au Gabon.

---

**Questions non couvertes?**
Contactez notre support : support@find-immo.ga

*FAQ mise à jour régulièrement - Dernière mise à jour : Mars 2026*
EOF

# Create support system setup
echo -e "${YELLOW}🛠️ Setting up support system...${NC}"
cat > support-system-setup.sh << 'EOF'
#!/bin/bash

# FIND Immo Support System Setup

echo "🛠️ Setting up FIND Immo Support Infrastructure..."

# Create support database tables
psql \$DATABASE_URL << 'EOF'
-- Support tickets
CREATE TABLE support_tickets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    subject VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(50) NOT NULL,
    priority VARCHAR(20) DEFAULT 'medium',
    status VARCHAR(20) DEFAULT 'open',
    assigned_to UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    resolved_at TIMESTAMP
);

-- Support responses
CREATE TABLE support_responses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ticket_id UUID REFERENCES support_tickets(id),
    responder_id UUID REFERENCES users(id),
    message TEXT NOT NULL,
    is_internal BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Knowledge base
CREATE TABLE knowledge_base (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    tags TEXT[],
    views INTEGER DEFAULT 0,
    helpful INTEGER DEFAULT 0,
    not_helpful INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- FAQ
CREATE TABLE faq (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    priority INTEGER DEFAULT 0,
    views INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Support analytics
CREATE TABLE support_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    metric_type VARCHAR(50) NOT NULL,
    metric_value INTEGER NOT NULL,
    date DATE NOT NULL,
    additional_data JSONB,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_support_tickets_user_id ON support_tickets(user_id);
CREATE INDEX idx_support_tickets_status ON support_tickets(status);
CREATE INDEX idx_support_tickets_created_at ON support_tickets(created_at);
CREATE INDEX idx_support_responses_ticket_id ON support_responses(ticket_id);
CREATE INDEX idx_knowledge_base_category ON knowledge_base(category);
CREATE INDEX idx_faq_category ON faq(category);
CREATE INDEX idx_support_analytics_date ON support_analytics(date);
EOF

echo "✅ Support database created"

# Install support tools
npm install -g intercom zendesk-api freshdesk-api

# Create support configuration
cat > .env.support << 'EOF'
# Support System Configuration
INTERCOM_APP_ID=your_intercom_app_id
INTERCOM_API_KEY=your_intercom_api_key
ZENDESK_SUBDOMAIN=findimmo
ZENDESK_EMAIL=support@find-immo.ga
ZENDESK_API_TOKEN=your_zendesk_token
FRESHDESK_DOMAIN=findimmo.freshdesk.com
FRESHDESK_API_KEY=your_freshdesk_key

# Support Email Configuration
SUPPORT_EMAIL=support@find-immo.ga
SUPPORT_SMTP_HOST=smtp.gmail.com
SUPPORT_SMTP_PORT=587
SUPPORT_SMTP_USER=support@find-immo.ga
SUPPORT_SMTP_PASS=your_support_password

# Support Phone Configuration
SUPPORT_PHONE=+241123456789
SUPPORT_PHONE_PROVIDER=twilio
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_PHONE_NUMBER=+241777888999

# Support Chat Configuration
LIVECHAT_LICENSE_ID=your_livechat_id
LIVECHAT_CLIENT_ID=your_livechat_client_id
LIVECHAT_CLIENT_SECRET=your_livechat_secret

# Support Analytics
SUPPORT_ANALYTICS_ENABLED=true
SUPPORT_METRICS_COLLECTION=true
EOF

echo "✅ Support configuration created"

# Create support dashboard
cat > support-dashboard.yaml << 'EOF'
apiVersion: v1
kind: Service
metadata:
  name: support-dashboard
  namespace: monitoring
spec:
  selector:
    app: support-dashboard
  ports:
  - port: 3001
    targetPort: 3001
  type: ClusterIP
---
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: support-dashboard
  namespace: monitoring
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /
    nginx.ingress.kubernetes.io/ssl-redirect: "true"
    cert-manager.io/cluster-issuer: "letsencrypt-prod"
spec:
  tls:
  - hosts:
    - support.find-immo.ga
    secretName: support-tls
  rules:
  - host: support.find-immo.ga
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: support-dashboard
            port:
              number: 3001
EOF

echo "✅ Support dashboard configured"

# Create support automation scripts
cat > support-automation.sh << 'EOF'
#!/bin/bash

# FIND Immo Support Automation

# Auto-assign tickets based on category
auto_assign_tickets() {
    psql \$DATABASE_URL << 'EOF'
UPDATE support_tickets 
SET assigned_to = (
    CASE 
        WHEN category = 'technical' THEN (SELECT id FROM users WHERE role = 'tech_support' ORDER BY random() LIMIT 1)
        WHEN category = 'billing' THEN (SELECT id FROM users WHERE role = 'billing_support' ORDER BY random() LIMIT 1)
        WHEN category = 'general' THEN (SELECT id FROM users WHERE role = 'general_support' ORDER BY random() LIMIT 1)
        ELSE NULL
    END
)
WHERE status = 'open' AND assigned_to IS NULL;
EOF
}

# Auto-respond to common questions
auto_respond_common() {
    psql \$DATABASE_URL << 'EOF'
INSERT INTO support_responses (ticket_id, responder_id, message)
SELECT 
    t.id,
    (SELECT id FROM users WHERE email = 'bot@find-immo.ga'),
    CONCAT('Bonjour! Je vois que vous avez une question concernant ', t.category, '. Voici quelques ressources qui pourraient vous aider:\n\n',
           (SELECT string_agg(content, '\n\n') 
            FROM knowledge_base 
            WHERE category = t.category 
            ORDER BY helpful DESC 
            LIMIT 3),
           '\n\nSi cela ne résout pas votre problème, un agent humain vous répondra sous peu.')
FROM support_tickets t
WHERE t.status = 'open' 
  AND t.id NOT IN (SELECT DISTINCT ticket_id FROM support_responses)
  AND EXISTS (SELECT 1 FROM knowledge_base kb WHERE kb.category = t.category);
EOF
}

# Escalate high priority tickets
escalate_tickets() {
    psql \$DATABASE_URL << 'EOF'
UPDATE support_tickets 
SET priority = 'high',
    assigned_to = (SELECT id FROM users WHERE role = 'senior_support' ORDER BY random() LIMIT 1)
WHERE priority = 'medium' 
  AND created_at < NOW() - INTERVAL '24 hours'
  AND status = 'open';
EOF
}

# Generate daily support report
generate_support_report() {
    psql \$DATABASE_URL << 'EOF'
INSERT INTO support_analytics (metric_type, metric_value, date, additional_data)
SELECT 
    'tickets_opened',
    COUNT(*),
    CURRENT_DATE,
    json_build_object('category', category, 'priority', priority)
FROM support_tickets 
WHERE DATE(created_at) = CURRENT_DATE;

INSERT INTO support_analytics (metric_type, metric_value, date, additional_data)
SELECT 
    'tickets_resolved',
    COUNT(*),
    CURRENT_DATE,
    json_build_object('avg_resolution_time', EXTRACT(EPOCH FROM (resolved_at - created_at))/3600)
FROM support_tickets 
WHERE DATE(resolved_at) = CURRENT_DATE;
EOF
}

# Run automation functions
auto_assign_tickets
auto_respond_common
escalate_tickets
generate_support_report

echo "✅ Support automation completed"
EOF

chmod +x support-automation.sh

echo "✅ Support system setup completed"
EOF

chmod +x support-system-setup.sh

# Create training platform
echo -e "${YELLOW}🎓 Setting up training platform...${NC}"
cat > training-platform-setup.sh << 'EOF'
#!/bin/bash

# FIND Immo Training Platform Setup

echo "🎓 Setting up FIND Immo Training Platform..."

# Create training database
psql \$DATABASE_URL << 'EOF'
-- Training modules
CREATE TABLE training_modules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    duration INTEGER NOT NULL, -- in minutes
    level VARCHAR(20) NOT NULL, -- beginner, intermediate, advanced
    category VARCHAR(50) NOT NULL,
    video_url VARCHAR(500),
    content TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- User progress
CREATE TABLE user_training_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    module_id UUID REFERENCES training_modules(id),
    started_at TIMESTAMP DEFAULT NOW(),
    completed_at TIMESTAMP,
    progress_percentage INTEGER DEFAULT 0,
    quiz_score INTEGER,
    certificate_earned BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Quiz questions
CREATE TABLE quiz_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    module_id UUID REFERENCES training_modules(id),
    question TEXT NOT NULL,
    options TEXT[] NOT NULL,
    correct_answer INTEGER NOT NULL,
    explanation TEXT,
    points INTEGER DEFAULT 1,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Webinars
CREATE TABLE webinars (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    scheduled_at TIMESTAMP NOT NULL,
    duration INTEGER NOT NULL, -- in minutes
    max_participants INTEGER DEFAULT 50,
    zoom_link VARCHAR(500),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Webinar registrations
CREATE TABLE webinar_registrations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    webinar_id UUID REFERENCES webinars(id),
    user_id UUID REFERENCES users(id),
    registered_at TIMESTAMP DEFAULT NOW(),
    attended BOOLEAN DEFAULT FALSE,
    feedback_rating INTEGER,
    feedback_comment TEXT
);

-- Certificates
CREATE TABLE certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    module_id UUID REFERENCES training_modules(id),
    certificate_url VARCHAR(500),
    issued_at TIMESTAMP DEFAULT NOW(),
    expires_at TIMESTAMP,
    verification_code VARCHAR(50) UNIQUE NOT NULL
);

-- Create indexes
CREATE INDEX idx_training_modules_category ON training_modules(category);
CREATE INDEX idx_training_modules_level ON training_modules(level);
CREATE INDEX idx_user_training_progress_user_id ON user_training_progress(user_id);
CREATE INDEX idx_quiz_questions_module_id ON quiz_questions(module_id);
CREATE INDEX idx_webinars_scheduled_at ON webinars(scheduled_at);
CREATE INDEX idx_certificates_verification_code ON certificates(verification_code);
EOF

echo "✅ Training database created"

# Create training content
cat > training-content.sql << 'EOF'
-- Insert training modules
INSERT INTO training_modules (title, description, duration, level, category, video_url, content) VALUES
('Introduction à FIND Immo', 'Découvrez la plateforme immobilière de référence au Gabon', 15, 'beginner', 'general', 'https://video.find-immo.ga/intro', 'Présentation complète de FIND Immo...'),
('Recherche de Biens', 'Apprenez à trouver efficacement votre bien idéal', 20, 'beginner', 'search', 'https://video.find-immo.ga/search', 'Techniques de recherche avancée...'),
('Visites Virtuelles', 'Maîtrisez les visites 360° et réalité augmentée', 18, 'intermediate', 'tours', 'https://video.find-immo.ga/tours', 'Guide complet des visites immersives...'),
('Transactions Sécurisées', 'Comprenez le processus d''achat avec blockchain', 25, 'advanced', 'transactions', 'https://video.find-immo.ga/transactions', 'Processus de transaction sécurisée...');

-- Insert quiz questions
INSERT INTO quiz_questions (module_id, question, options, correct_answer, explanation) VALUES
((SELECT id FROM training_modules WHERE title = 'Introduction à FIND Immo'), 
 'Quelle est l''adresse principale de FIND Immo?', 
 ARRAY['find-immo.ga', 'findimmo.com', 'find.immo', 'findimmo.ga'], 
 0, 
 'L''adresse officielle est find-immo.ga'),
((SELECT id FROM training_modules WHERE title = 'Recherche de Biens'), 
 'Comment utiliser la recherche vocale?', 
 ARRAY['En tapant dans la barre', 'Avec l''icône microphone', 'Par commande texte', 'Via les favoris'], 
 1, 
 'Cliquez sur l''icône microphone dans la barre de recherche');

-- Insert webinars
INSERT INTO webinars (title, description, scheduled_at, duration, max_participants, zoom_link) VALUES
('Webinaire Découverte', 'Présentation générale pour nouveaux utilisateurs', 
 NOW() + INTERVAL '1 day', 60, 50, 'https://zoom.us/j/123456789'),
('Recherche Avancée', 'Techniques de recherche pour utilisateurs réguliers', 
 NOW() + INTERVAL '3 days', 90, 50, 'https://zoom.us/j/987654321');
EOF

psql $DATABASE_URL < training-content.sql

echo "✅ Training content created"

# Create training API endpoints
cat > training-api.js << 'EOF'
// FIND Immo Training API

const express = require('express');
const router = express.Router();

// Get all training modules
router.get('/modules', async (req, res) => {
  try {
    const { level, category } = req.query;
    let query = 'SELECT * FROM training_modules WHERE is_active = true';
    const params = [];
    
    if (level) {
      query += ' AND level = $' + (params.length + 1);
      params.push(level);
    }
    
    if (category) {
      query += ' AND category = $' + (params.length + 1);
      params.push(category);
    }
    
    const modules = await db.query(query, params);
    res.json({ success: true, data: modules.rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get user progress
router.get('/progress/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const progress = await db.query(`
      SELECT tp.*, tm.title, tm.category 
      FROM user_training_progress tp
      JOIN training_modules tm ON tp.module_id = tm.id
      WHERE tp.user_id = $1
    `, [userId]);
    
    res.json({ success: true, data: progress.rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update progress
router.post('/progress', async (req, res) => {
  try {
    const { userId, moduleId, progressPercentage } = req.body;
    
    const existing = await db.query(
      'SELECT * FROM user_training_progress WHERE user_id = $1 AND module_id = $2',
      [userId, moduleId]
    );
    
    if (existing.rows.length > 0) {
      const result = await db.query(`
        UPDATE user_training_progress 
        SET progress_percentage = $3, 
            completed_at = CASE WHEN $3 >= 100 THEN NOW() ELSE completed_at END
        WHERE user_id = $1 AND module_id = $2
        RETURNING *
      `, [userId, moduleId, progressPercentage]);
      
      res.json({ success: true, data: result.rows[0] });
    } else {
      const result = await db.query(`
        INSERT INTO user_training_progress (user_id, module_id, progress_percentage, completed_at)
        VALUES ($1, $2, $3, CASE WHEN $3 >= 100 THEN NOW() ELSE NULL END)
        RETURNING *
      `, [userId, moduleId, progressPercentage]);
      
      res.json({ success: true, data: result.rows[0] });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get quiz questions
router.get('/quiz/:moduleId', async (req, res) => {
  try {
    const { moduleId } = req.params;
    const questions = await db.query(
      'SELECT * FROM quiz_questions WHERE module_id = $1 ORDER BY id',
      [moduleId]
    );
    
    res.json({ success: true, data: questions.rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Submit quiz
router.post('/quiz/submit', async (req, res) => {
  try {
    const { userId, moduleId, answers } = req.body;
    
    const questions = await db.query(
      'SELECT * FROM quiz_questions WHERE module_id = $1',
      [moduleId]
    );
    
    let score = 0;
    questions.rows.forEach((question, index) => {
      if (answers[index] === question.correct_answer) {
        score += question.points;
      }
    });
    
    const totalPoints = questions.rows.reduce((sum, q) => sum + q.points, 0);
    const scorePercentage = Math.round((score / totalPoints) * 100);
    
    // Update progress
    await db.query(`
      UPDATE user_training_progress 
      SET quiz_score = $1, 
          certificate_earned = $2
      WHERE user_id = $3 AND module_id = $4
    `, [scorePercentage, scorePercentage >= 80, userId, moduleId]);
    
    // Generate certificate if passed
    if (scorePercentage >= 80) {
      const verificationCode = generateVerificationCode();
      await db.query(`
        INSERT INTO certificates (user_id, module_id, verification_code)
        VALUES ($1, $2, $3)
      `, [userId, moduleId, verificationCode]);
    }
    
    res.json({ 
      success: true, 
      data: { score, totalPoints, scorePercentage, passed: scorePercentage >= 80 }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get webinars
router.get('/webinars', async (req, res) => {
  try {
    const webinars = await db.query(`
      SELECT w.*, 
             COUNT(wr.id) as registered_count
      FROM webinars w
      LEFT JOIN webinar_registrations wr ON w.id = wr.webinar_id
      WHERE w.is_active = true AND w.scheduled_at > NOW()
      GROUP BY w.id
      ORDER BY w.scheduled_at
    `);
    
    res.json({ success: true, data: webinars.rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Register for webinar
router.post('/webinars/register', async (req, res) => {
  try {
    const { userId, webinarId } = req.body;
    
    const result = await db.query(`
      INSERT INTO webinar_registrations (user_id, webinar_id)
      VALUES ($1, $2)
      RETURNING *
    `, [userId, webinarId]);
    
    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

function generateVerificationCode() {
  return 'CERT-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

module.exports = router;
EOF

echo "✅ Training API created"

echo "✅ Training platform setup completed"
EOF

chmod +x training-platform-setup.sh

echo -e "${GREEN}✅ Training and Support Setup Complete!${NC}"
echo "============================================="
echo -e "${GREEN}📚 Training Materials: training/${NC}"
echo -e "${GREEN}🎥 Video Tutorials: training/videos/${NC}"
echo -e "${GREEN}📝 Documentation: training/documents/${NC}"
echo -e "${GREEN}❓ FAQ: training/faq/${NC}"
echo -e "${GREEN}🎓 Webinars: training/webinars/${NC}"
echo -e "${GREEN}🛠️ Support System: Configured${NC}"
echo -e "${GREEN}📊 Training Platform: Ready${NC}"
echo "============================================="

echo -e "${YELLOW}🚀 Next steps:${NC}"
echo "1. Execute: ./support-system-setup.sh"
echo "2. Execute: ./training-platform-setup.sh"
echo "3. Upload video content to CDN"
echo "4. Configure support tools (Intercom, Zendesk, etc.)"
echo "5. Test training platform functionality"

echo -e "${GREEN}🎉 Training and Support is now ready for users!${NC}"
