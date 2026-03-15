// Internationalization configuration for FIND Immo

export type Locale = 'fr' | 'en'

export interface Translation {
  common: {
    loading: string
    error: string
    success: string
    cancel: string
    save: string
    delete: string
    edit: string
    search: string
    filter: string
    sort: string
    back: string
    next: string
    previous: string
    submit: string
    confirm: string
    yes: string
    no: string
    or: string
    and: string
    from: string
    to: string
    at: string
    in: string
    on: string
    of: string
    for: string
    with: string
    by: string
    per: string
    about: string
    contact: string
    help: string
    settings: string
    profile: string
    logout: string
    login: string
    register: string
    dashboard: string
    home: string
    all: string
    none: string
    other: string
    more: string
    less: string
    show: string
    hide: string
    view: string
    details: string
    actions: string
    status: string
    date: string
    time: string
    price: string
    location: string
    phone: string
    email: string
    website: string
    address: string
    city: string
    country: string
    language: string
    currency: string
    year: string
    month: string
    day: string
    hour: string
    minute: string
    second: string
  }
  navigation: {
    home: string
    search: string
    favorites: string
    messages: string
    dashboard: string
    profile: string
    logout: string
    login: string
    register: string
    publish: string
    visits: string
    alerts: string
    comparison: string
    help: string
  }
  property: {
    title: string
    description: string
    type: string
    transaction: string
    price: string
    surface: string
    bedrooms: string
    bathrooms: string
    rooms: string
    floor: string
    condition: string
    furnished: string
    unfurnished: string
    new: string
    available: string
    sold: string
    rented: string
    reserved: string
    featured: string
    popular: string
    recent: string
    photos: string
    video: string
    plan: string
    amenities: string
    neighborhood: string
    district: string
    address: string
    coordinates: string
    yearBuilt: string
    parking: string
    garage: string
    garden: string
    balcony: string
    terrace: string
    pool: string
    airConditioning: string
    heating: string
    elevator: string
    security: string
    concierge: string
    view: string
    exposure: string
    charges: string
    fees: string
    taxes: string
    deposit: string
    guarantee: string
    availability: string
    visits: string
    contact: string
    owner: string
    agency: string
    reference: string
    createdAt: string
    updatedAt: string
  }
  search: {
    title: string
    subtitle: string
    placeholder: string
    filters: string
    results: string
    noResults: string
    advanced: string
    save: string
    saved: string
    alerts: string
    sortBy: string
    sortOptions: {
      relevance: string
      priceAsc: string
      priceDesc: string
      surfaceAsc: string
      surfaceDesc: string
      dateAsc: string
      dateDesc: string
      roomsAsc: string
      roomsDesc: string
    }
    filterOptions: {
      type: string
      transaction: string
      price: string
      surface: string
      rooms: string
      city: string
      district: string
      amenities: string
      condition: string
      availability: string
    }
  }
  auth: {
    login: string
    register: string
    logout: string
    forgot: string
    reset: string
    email: string
    password: string
    confirmPassword: string
    firstName: string
    lastName: string
    phone: string
    role: string
    tenant: string
    landlord: string
    admin: string
    acceptTerms: string
    privacyPolicy: string
    alreadyHaveAccount: string
    dontHaveAccount: string
    loginSuccess: string
    registerSuccess: string
    loginError: string
    registerError: string
    validation: {
      emailRequired: string
      emailInvalid: string
      passwordRequired: string
      passwordMinLength: string
      passwordMismatch: string
      firstNameRequired: string
      lastNameRequired: string
      phoneRequired: string
      phoneInvalid: string
      roleRequired: string
      termsRequired: string
    }
  }
  dashboard: {
    welcome: string
    overview: string
    statistics: string
    properties: string
    visits: string
    messages: string
    favorites: string
    alerts: string
    payments: string
    settings: string
    profile: string
    quickActions: string
    recentActivity: string
    charts: string
    reports: string
    export: string
    notifications: string
    help: string
    support: string
  }
  messages: {
    title: string
    subtitle: string
    compose: string
    send: string
    reply: string
    forward: string
    delete: string
    archive: string
    spam: string
    trash: string
    inbox: string
    sent: string
    drafts: string
    starred: string
    important: string
    search: string
    filter: string
    sort: string
    noMessages: string
    newMessage: string
    replyTo: string
    subject: string
    content: string
    attachments: string
    sendSuccess: string
    sendError: string
  }
  visits: {
    title: string
    subtitle: string
    request: string
    schedule: string
    confirm: string
    cancel: string
    reschedule: string
    decline: string
    pending: string
    confirmed: string
    completed: string
    cancelled: string
    date: string
    time: string
    duration: string
    notes: string
    contact: string
    directions: string
    reminder: string
    feedback: string
    rating: string
    comment: string
    success: string
    error: string
  }
  payments: {
    title: string
    subtitle: string
    methods: string
    card: string
    paypal: string
    mobile: string
    transfer: string
    amount: string
    currency: string
    status: string
    pending: string
    processing: string
    completed: string
    failed: string
    cancelled: string
    refunded: string
    receipt: string
    invoice: string
    history: string
    download: string
    email: string
    success: string
    error: string
  }
  alerts: {
    title: string
    subtitle: string
    create: string
    edit: string
    delete: string
    activate: string
    deactivate: string
    frequency: string
    instant: string
    daily: string
    weekly: string
    monthly: string
    filters: string
    criteria: string
    notifications: string
    email: string
    sms: string
    push: string
    newProperties: string
    priceChange: string
    statusChange: string
    visitRequest: string
    message: string
    success: string
    error: string
  }
  comparison: {
    title: string
    subtitle: string
    add: string
    remove: string
    clear: string
    maxProperties: string
    noProperties: string
    selectProperties: string
    compare: string
    features: string
    advantages: string
    disadvantages: string
    recommendation: string
    bestPrice: string
    bestLocation: string
    bestSize: string
    bestCondition: string
    export: string
    share: string
    print: string
  }
  favorites: {
    title: string
    subtitle: string
    add: string
    remove: string
    clear: string
    noFavorites: string
    empty: string
    search: string
    filter: string
    sort: string
    share: string
    export: string
    success: string
    error: string
  }
  publish: {
    title: string
    subtitle: string
    steps: string
    type: string
    information: string
    photos: string
    confirmation: string
    success: string
    error: string
    validation: {
      titleRequired: string
      titleMinLength: string
      typeRequired: string
      transactionRequired: string
      priceRequired: string
      priceMin: string
      surfaceRequired: string
      surfaceMin: string
      cityRequired: string
      districtRequired: string
      descriptionRequired: string
      descriptionMinLength: string
      photosRequired: string
      photosMin: string
      photosMax: string
    }
  }
  errors: {
    notFound: string
    unauthorized: string
    forbidden: string
    serverError: string
    networkError: string
    validationError: string
    uploadError: string
    paymentError: string
    unknownError: string
  }
  success: {
    saved: string
    updated: string
    deleted: string
    uploaded: string
    sent: string
    paid: string
    booked: string
    contacted: string
    subscribed: string
    registered: string
    loggedIn: string
    loggedOut: string
  }
  footer: {
    about: string
    services: string
    contact: string
    legal: string
    privacy: string
    terms: string
    sitemap: string
    help: string
    faq: string
    blog: string
    social: string
    newsletter: string
    copyright: string
    allRightsReserved: string
  }
}

// French translations
export const fr: Translation = {
  common: {
    loading: 'Chargement...',
    error: 'Erreur',
    success: 'Succès',
    cancel: 'Annuler',
    save: 'Enregistrer',
    delete: 'Supprimer',
    edit: 'Modifier',
    search: 'Rechercher',
    filter: 'Filtrer',
    sort: 'Trier',
    back: 'Retour',
    next: 'Suivant',
    previous: 'Précédent',
    submit: 'Envoyer',
    confirm: 'Confirmer',
    yes: 'Oui',
    no: 'Non',
    or: 'ou',
    and: 'et',
    from: 'de',
    to: 'à',
    at: 'à',
    in: 'dans',
    on: 'sur',
    of: 'de',
    for: 'pour',
    with: 'avec',
    by: 'par',
    per: 'par',
    about: 'à propos de',
    contact: 'Contact',
    help: 'Aide',
    settings: 'Paramètres',
    profile: 'Profil',
    logout: 'Déconnexion',
    login: 'Connexion',
    register: 'Inscription',
    dashboard: 'Tableau de bord',
    home: 'Accueil',
    all: 'Tous',
    none: 'Aucun',
    other: 'Autre',
    more: 'Plus',
    less: 'Moins',
    show: 'Afficher',
    hide: 'Masquer',
    view: 'Voir',
    details: 'Détails',
    actions: 'Actions',
    status: 'Statut',
    date: 'Date',
    time: 'Heure',
    price: 'Prix',
    location: 'Localisation',
    phone: 'Téléphone',
    email: 'Email',
    website: 'Site web',
    address: 'Adresse',
    city: 'Ville',
    country: 'Pays',
    language: 'Langue',
    currency: 'Devise',
    year: 'Année',
    month: 'Mois',
    day: 'Jour',
    hour: 'Heure',
    minute: 'Minute',
    second: 'Seconde'
  },
  navigation: {
    home: 'Accueil',
    search: 'Recherche',
    favorites: 'Favoris',
    messages: 'Messages',
    dashboard: 'Dashboard',
    profile: 'Profil',
    logout: 'Déconnexion',
    login: 'Connexion',
    register: 'Inscription',
    publish: 'Publier',
    visits: 'Visites',
    alerts: 'Alertes',
    comparison: 'Comparaison',
    help: 'Aide'
  },
  property: {
    title: 'Titre',
    description: 'Description',
    type: 'Type',
    transaction: 'Transaction',
    price: 'Prix',
    surface: 'Surface',
    bedrooms: 'Chambres',
    bathrooms: 'Salles de bain',
    rooms: 'Pièces',
    floor: 'Étage',
    condition: 'État',
    furnished: 'Meublé',
    unfurnished: 'Non meublé',
    new: 'Neuf',
    available: 'Disponible',
    sold: 'Vendu',
    rented: 'Loué',
    reserved: 'Réservé',
    featured: 'Mis en avant',
    popular: 'Populaire',
    recent: 'Récent',
    photos: 'Photos',
    video: 'Vidéo',
    plan: 'Plan',
    amenities: 'Équipements',
    neighborhood: 'Quartier',
    district: 'District',
    address: 'Adresse',
    coordinates: 'Coordonnées',
    yearBuilt: 'Année de construction',
    parking: 'Parking',
    garage: 'Garage',
    garden: 'Jardin',
    balcony: 'Balcon',
    terrace: 'Terrasse',
    pool: 'Piscine',
    airConditioning: 'Climatisation',
    heating: 'Chauffage',
    elevator: 'Ascenseur',
    security: 'Sécurité',
    concierge: 'Gardien',
    view: 'Vue',
    exposure: 'Exposition',
    charges: 'Charges',
    fees: 'Frais',
    taxes: 'Taxes',
    deposit: 'Caution',
    guarantee: 'Garantie',
    availability: 'Disponibilité',
    visits: 'Visites',
    contact: 'Contact',
    owner: 'Propriétaire',
    agency: 'Agence',
    reference: 'Référence',
    createdAt: 'Créé le',
    updatedAt: 'Mis à jour le'
  },
  search: {
    title: 'Recherche de biens',
    subtitle: 'Trouvez votre futur logement',
    placeholder: 'Rechercher un bien...',
    filters: 'Filtres',
    results: 'résultats',
    noResults: 'Aucun résultat',
    advanced: 'Recherche avancée',
    save: 'Sauvegarder',
    saved: 'Sauvegardé',
    alerts: 'Alertes',
    sortBy: 'Trier par',
    sortOptions: {
      relevance: 'Pertinence',
      priceAsc: 'Prix croissant',
      priceDesc: 'Prix décroissant',
      surfaceAsc: 'Surface croissante',
      surfaceDesc: 'Surface décroissante',
      dateAsc: 'Date croissante',
      dateDesc: 'Date décroissante',
      roomsAsc: 'Pièces croissantes',
      roomsDesc: 'Pièces décroissantes'
    },
    filterOptions: {
      type: 'Type de bien',
      transaction: 'Type de transaction',
      price: 'Prix',
      surface: 'Surface',
      rooms: 'Pièces',
      city: 'Ville',
      district: 'Quartier',
      amenities: 'Équipements',
      condition: 'État',
      availability: 'Disponibilité'
    }
  },
  auth: {
    login: 'Connexion',
    register: 'Inscription',
    logout: 'Déconnexion',
    forgot: 'Mot de passe oublié',
    reset: 'Réinitialiser',
    email: 'Email',
    password: 'Mot de passe',
    confirmPassword: 'Confirmer le mot de passe',
    firstName: 'Prénom',
    lastName: 'Nom',
    phone: 'Téléphone',
    role: 'Rôle',
    tenant: 'Locataire',
    landlord: 'Bailleur',
    admin: 'Administrateur',
    acceptTerms: "J'accepte les conditions d'utilisation",
    privacyPolicy: 'Politique de confidentialité',
    alreadyHaveAccount: 'Vous avez déjà un compte ?',
    dontHaveAccount: "Vous n'avez pas de compte ?",
    loginSuccess: 'Connexion réussie',
    registerSuccess: 'Inscription réussie',
    loginError: 'Erreur de connexion',
    registerError: "Erreur d'inscription",
    validation: {
      emailRequired: 'L\'email est requis',
      emailInvalid: 'Email invalide',
      passwordRequired: 'Le mot de passe est requis',
      passwordMinLength: 'Le mot de passe doit contenir au moins 6 caractères',
      passwordMismatch: 'Les mots de passe ne correspondent pas',
      firstNameRequired: 'Le prénom est requis',
      lastNameRequired: 'Le nom est requis',
      phoneRequired: 'Le téléphone est requis',
      phoneInvalid: 'Téléphone invalide',
      roleRequired: 'Le rôle est requis',
      termsRequired: 'Vous devez accepter les conditions'
    }
  },
  dashboard: {
    welcome: 'Bienvenue',
    overview: 'Aperçu',
    statistics: 'Statistiques',
    properties: 'Biens',
    visits: 'Visites',
    messages: 'Messages',
    favorites: 'Favoris',
    alerts: 'Alertes',
    payments: 'Paiements',
    settings: 'Paramètres',
    profile: 'Profil',
    quickActions: 'Actions rapides',
    recentActivity: 'Activité récente',
    charts: 'Graphiques',
    reports: 'Rapports',
    export: 'Exporter',
    notifications: 'Notifications',
    help: 'Aide',
    support: 'Support'
  },
  messages: {
    title: 'Messages',
    subtitle: 'Communications avec les propriétaires',
    compose: 'Composer',
    send: 'Envoyer',
    reply: 'Répondre',
    forward: 'Transférer',
    delete: 'Supprimer',
    archive: 'Archiver',
    spam: 'Spam',
    trash: 'Corbeille',
    inbox: 'Boîte de réception',
    sent: 'Envoyés',
    drafts: 'Brouillons',
    starred: 'Importants',
    important: 'Importants',
    search: 'Rechercher',
    filter: 'Filtrer',
    sort: 'Trier',
    noMessages: 'Aucun message',
    newMessage: 'Nouveau message',
    replyTo: 'Répondre à',
    subject: 'Sujet',
    content: 'Contenu',
    attachments: 'Pièces jointes',
    sendSuccess: 'Message envoyé',
    sendError: 'Erreur lors de l\'envoi'
  },
  visits: {
    title: 'Visites',
    subtitle: 'Gestion des demandes de visite',
    request: 'Demander une visite',
    schedule: 'Planifier',
    confirm: 'Confirmer',
    cancel: 'Annuler',
    reschedule: 'Reporter',
    decline: 'Refuser',
    pending: 'En attente',
    confirmed: 'Confirmée',
    completed: 'Terminée',
    cancelled: 'Annulée',
    date: 'Date',
    time: 'Heure',
    duration: 'Durée',
    notes: 'Notes',
    contact: 'Contact',
    directions: 'Itinéraire',
    reminder: 'Rappel',
    feedback: 'Avis',
    rating: 'Note',
    comment: 'Commentaire',
    success: 'Visite enregistrée',
    error: 'Erreur lors de l\'enregistrement'
  },
  payments: {
    title: 'Paiements',
    subtitle: 'Historique et gestion des paiements',
    methods: 'Méthodes de paiement',
    card: 'Carte bancaire',
    paypal: 'PayPal',
    mobile: 'Mobile Money',
    transfer: 'Virement',
    amount: 'Montant',
    currency: 'Devise',
    status: 'Statut',
    pending: 'En attente',
    processing: 'En cours',
    completed: 'Terminé',
    failed: 'Échoué',
    cancelled: 'Annulé',
    refunded: 'Remboursé',
    receipt: 'Reçu',
    invoice: 'Facture',
    history: 'Historique',
    download: 'Télécharger',
    email: 'Email',
    success: 'Paiement réussi',
    error: 'Erreur de paiement'
  },
  alerts: {
    title: 'Alertes',
    subtitle: 'Soyez notifié des nouvelles annonces',
    create: 'Créer une alerte',
    edit: 'Modifier',
    delete: 'Supprimer',
    activate: 'Activer',
    deactivate: 'Désactiver',
    frequency: 'Fréquence',
    instant: 'Instantané',
    daily: 'Quotidien',
    weekly: 'Hebdomadaire',
    monthly: 'Mensuel',
    filters: 'Filtres',
    criteria: 'Critères',
    notifications: 'Notifications',
    email: 'Email',
    sms: 'SMS',
    push: 'Push',
    newProperties: 'Nouveaux biens',
    priceChange: 'Changement de prix',
    statusChange: 'Changement de statut',
    visitRequest: 'Demande de visite',
    message: 'Message',
    success: 'Alerte créée',
    error: 'Erreur lors de la création'
  },
  comparison: {
    title: 'Comparaison',
    subtitle: 'Comparez jusqu\'à 3 biens',
    add: 'Ajouter',
    remove: 'Supprimer',
    clear: 'Vider',
    maxProperties: 'Maximum 3 biens',
    noProperties: 'Aucun bien à comparer',
    selectProperties: 'Sélectionnez des biens',
    compare: 'Comparer',
    features: 'Caractéristiques',
    advantages: 'Avantages',
    disadvantages: 'Inconvénients',
    recommendation: 'Recommandation',
    bestPrice: 'Meilleur prix',
    bestLocation: 'Meilleure localisation',
    bestSize: 'Plus grande surface',
    bestCondition: 'Meilleur état',
    export: 'Exporter',
    share: 'Partager',
    print: 'Imprimer'
  },
  favorites: {
    title: 'Favoris',
    subtitle: 'Vos biens préférés',
    add: 'Ajouter aux favoris',
    remove: 'Retirer des favoris',
    clear: 'Vider',
    noFavorites: 'Aucun favori',
    empty: 'Commencez à ajouter des biens à vos favoris',
    search: 'Rechercher',
    filter: 'Filtrer',
    sort: 'Trier',
    share: 'Partager',
    export: 'Exporter',
    success: 'Ajouté aux favoris',
    error: 'Erreur lors de l\'ajout'
  },
  publish: {
    title: 'Publier une annonce',
    subtitle: 'Mettez votre bien en ligne',
    steps: 'Étapes',
    type: 'Type de bien',
    information: 'Informations',
    photos: 'Photos',
    confirmation: 'Confirmation',
    success: 'Annonce publiée',
    error: 'Erreur lors de la publication',
    validation: {
      titleRequired: 'Le titre est requis',
      titleMinLength: 'Le titre doit contenir au moins 10 caractères',
      typeRequired: 'Le type de bien est requis',
      transactionRequired: 'Le type de transaction est requis',
      priceRequired: 'Le prix est requis',
      priceMin: 'Le prix doit être d\'au moins 10.000 FCFA',
      surfaceRequired: 'La surface est requise',
      surfaceMin: 'La surface doit être supérieure à 0',
      cityRequired: 'La ville est requise',
      districtRequired: 'Le quartier est requis',
      descriptionRequired: 'La description est requise',
      descriptionMinLength: 'La description doit contenir au moins 50 caractères',
      photosRequired: 'Les photos sont requises',
      photosMin: 'Au moins une photo est requise',
      photosMax: 'Maximum 6 photos autorisées'
    }
  },
  errors: {
    notFound: 'Page non trouvée',
    unauthorized: 'Non autorisé',
    forbidden: 'Accès refusé',
    serverError: 'Erreur serveur',
    networkError: 'Erreur réseau',
    validationError: 'Erreur de validation',
    uploadError: 'Erreur lors de l\'upload',
    paymentError: 'Erreur de paiement',
    unknownError: 'Erreur inconnue'
  },
  success: {
    saved: 'Enregistré',
    updated: 'Mis à jour',
    deleted: 'Supprimé',
    uploaded: 'Uploadé',
    sent: 'Envoyé',
    paid: 'Payé',
    booked: 'Réservé',
    contacted: 'Contacté',
    subscribed: 'Inscrit',
    registered: 'Inscrit',
    loggedIn: 'Connecté',
    loggedOut: 'Déconnecté'
  },
  footer: {
    about: 'À propos',
    services: 'Services',
    contact: 'Contact',
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
    terms: 'Conditions',
    sitemap: 'Plan du site',
    help: 'Aide',
    faq: 'FAQ',
    blog: 'Blog',
    social: 'Réseaux sociaux',
    newsletter: 'Newsletter',
    copyright: 'Copyright',
    allRightsReserved: 'Tous droits réservés'
  }
}

// English translations
export const en: Translation = {
  common: {
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    search: 'Search',
    filter: 'Filter',
    sort: 'Sort',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    submit: 'Submit',
    confirm: 'Confirm',
    yes: 'Yes',
    no: 'No',
    or: 'or',
    and: 'and',
    from: 'from',
    to: 'to',
    at: 'at',
    in: 'in',
    on: 'on',
    of: 'of',
    for: 'for',
    with: 'with',
    by: 'by',
    per: 'per',
    about: 'about',
    contact: 'Contact',
    help: 'Help',
    settings: 'Settings',
    profile: 'Profile',
    logout: 'Logout',
    login: 'Login',
    register: 'Register',
    dashboard: 'Dashboard',
    home: 'Home',
    all: 'All',
    none: 'None',
    other: 'Other',
    more: 'More',
    less: 'Less',
    show: 'Show',
    hide: 'Hide',
    view: 'View',
    details: 'Details',
    actions: 'Actions',
    status: 'Status',
    date: 'Date',
    time: 'Time',
    price: 'Price',
    location: 'Location',
    phone: 'Phone',
    email: 'Email',
    website: 'Website',
    address: 'Address',
    city: 'City',
    country: 'Country',
    language: 'Language',
    currency: 'Currency',
    year: 'Year',
    month: 'Month',
    day: 'Day',
    hour: 'Hour',
    minute: 'Minute',
    second: 'Second'
  },
  navigation: {
    home: 'Home',
    search: 'Search',
    favorites: 'Favorites',
    messages: 'Messages',
    dashboard: 'Dashboard',
    profile: 'Profile',
    logout: 'Logout',
    login: 'Login',
    register: 'Register',
    publish: 'Publish',
    visits: 'Visits',
    alerts: 'Alerts',
    comparison: 'Comparison',
    help: 'Help'
  },
  // ... (add all English translations)
  property: {
    title: 'Title',
    description: 'Description',
    type: 'Type',
    transaction: 'Transaction',
    price: 'Price',
    surface: 'Surface',
    bedrooms: 'Bedrooms',
    bathrooms: 'Bathrooms',
    rooms: 'Rooms',
    floor: 'Floor',
    condition: 'Condition',
    furnished: 'Furnished',
    unfurnished: 'Unfurnished',
    new: 'New',
    available: 'Available',
    sold: 'Sold',
    rented: 'Rented',
    reserved: 'Reserved',
    featured: 'Featured',
    popular: 'Popular',
    recent: 'Recent',
    photos: 'Photos',
    video: 'Video',
    plan: 'Plan',
    amenities: 'Amenities',
    neighborhood: 'Neighborhood',
    district: 'District',
    address: 'Address',
    coordinates: 'Coordinates',
    yearBuilt: 'Year Built',
    parking: 'Parking',
    garage: 'Garage',
    garden: 'Garden',
    balcony: 'Balcony',
    terrace: 'Terrace',
    pool: 'Pool',
    airConditioning: 'Air Conditioning',
    heating: 'Heating',
    elevator: 'Elevator',
    security: 'Security',
    concierge: 'Concierge',
    view: 'View',
    exposure: 'Exposure',
    charges: 'Charges',
    fees: 'Fees',
    taxes: 'Taxes',
    deposit: 'Deposit',
    guarantee: 'Guarantee',
    availability: 'Availability',
    visits: 'Visits',
    contact: 'Contact',
    owner: 'Owner',
    agency: 'Agency',
    reference: 'Reference',
    createdAt: 'Created',
    updatedAt: 'Updated'
  },
  // ... (add remaining English translations)
  search: {
    title: 'Property Search',
    subtitle: 'Find your next home',
    placeholder: 'Search properties...',
    filters: 'Filters',
    results: 'results',
    noResults: 'No results',
    advanced: 'Advanced Search',
    save: 'Save',
    saved: 'Saved',
    alerts: 'Alerts',
    sortBy: 'Sort by',
    sortOptions: {
      relevance: 'Relevance',
      priceAsc: 'Price Asc',
      priceDesc: 'Price Desc',
      surfaceAsc: 'Surface Asc',
      surfaceDesc: 'Surface Desc',
      dateAsc: 'Date Asc',
      dateDesc: 'Date Desc',
      roomsAsc: 'Rooms Asc',
      roomsDesc: 'Rooms Desc'
    },
    filterOptions: {
      type: 'Property Type',
      transaction: 'Transaction Type',
      price: 'Price',
      surface: 'Surface',
      rooms: 'Rooms',
      city: 'City',
      district: 'District',
      amenities: 'Amenities',
      condition: 'Condition',
      availability: 'Availability'
    }
  },
  // ... (add all remaining English translations)
  auth: {
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    forgot: 'Forgot Password',
    reset: 'Reset',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    firstName: 'First Name',
    lastName: 'Last Name',
    phone: 'Phone',
    role: 'Role',
    tenant: 'Tenant',
    landlord: 'Landlord',
    admin: 'Admin',
    acceptTerms: 'I accept the terms and conditions',
    privacyPolicy: 'Privacy Policy',
    alreadyHaveAccount: 'Already have an account?',
    dontHaveAccount: "Don't have an account?",
    loginSuccess: 'Login successful',
    registerSuccess: 'Registration successful',
    loginError: 'Login error',
    registerError: 'Registration error',
    validation: {
      emailRequired: 'Email is required',
      emailInvalid: 'Invalid email',
      passwordRequired: 'Password is required',
      passwordMinLength: 'Password must be at least 6 characters',
      passwordMismatch: 'Passwords do not match',
      firstNameRequired: 'First name is required',
      lastNameRequired: 'Last name is required',
      phoneRequired: 'Phone is required',
      phoneInvalid: 'Invalid phone',
      roleRequired: 'Role is required',
      termsRequired: 'You must accept the terms'
    }
  },
  // ... (add remaining English translations)
  dashboard: {
    welcome: 'Welcome',
    overview: 'Overview',
    statistics: 'Statistics',
    properties: 'Properties',
    visits: 'Visits',
    messages: 'Messages',
    favorites: 'Favorites',
    alerts: 'Alerts',
    payments: 'Payments',
    settings: 'Settings',
    profile: 'Profile',
    quickActions: 'Quick Actions',
    recentActivity: 'Recent Activity',
    charts: 'Charts',
    reports: 'Reports',
    export: 'Export',
    notifications: 'Notifications',
    help: 'Help',
    support: 'Support'
  },
  // ... (add remaining English translations)
  messages: {
    title: 'Messages',
    subtitle: 'Communications with property owners',
    compose: 'Compose',
    send: 'Send',
    reply: 'Reply',
    forward: 'Forward',
    delete: 'Delete',
    archive: 'Archive',
    spam: 'Spam',
    trash: 'Trash',
    inbox: 'Inbox',
    sent: 'Sent',
    drafts: 'Drafts',
    starred: 'Starred',
    important: 'Important',
    search: 'Search',
    filter: 'Filter',
    sort: 'Sort',
    noMessages: 'No messages',
    newMessage: 'New Message',
    replyTo: 'Reply to',
    subject: 'Subject',
    content: 'Content',
    attachments: 'Attachments',
    sendSuccess: 'Message sent',
    sendError: 'Send error'
  },
  // ... (add remaining English translations)
  visits: {
    title: 'Visits',
    subtitle: 'Visit request management',
    request: 'Request Visit',
    schedule: 'Schedule',
    confirm: 'Confirm',
    cancel: 'Cancel',
    reschedule: 'Reschedule',
    decline: 'Decline',
    pending: 'Pending',
    confirmed: 'Confirmed',
    completed: 'Completed',
    cancelled: 'Cancelled',
    date: 'Date',
    time: 'Time',
    duration: 'Duration',
    notes: 'Notes',
    contact: 'Contact',
    directions: 'Directions',
    reminder: 'Reminder',
    feedback: 'Feedback',
    rating: 'Rating',
    comment: 'Comment',
    success: 'Visit scheduled',
    error: 'Scheduling error'
  },
  // ... (add remaining English translations)
  payments: {
    title: 'Payments',
    subtitle: 'Payment history and management',
    methods: 'Payment Methods',
    card: 'Credit Card',
    paypal: 'PayPal',
    mobile: 'Mobile Money',
    transfer: 'Bank Transfer',
    amount: 'Amount',
    currency: 'Currency',
    status: 'Status',
    pending: 'Pending',
    processing: 'Processing',
    completed: 'Completed',
    failed: 'Failed',
    cancelled: 'Cancelled',
    refunded: 'Refunded',
    receipt: 'Receipt',
    invoice: 'Invoice',
    history: 'History',
    download: 'Download',
    email: 'Email',
    success: 'Payment successful',
    error: 'Payment error'
  },
  // ... (add remaining English translations)
  alerts: {
    title: 'Alerts',
    subtitle: 'Get notified about new listings',
    create: 'Create Alert',
    edit: 'Edit',
    delete: 'Delete',
    activate: 'Activate',
    deactivate: 'Deactivate',
    frequency: 'Frequency',
    instant: 'Instant',
    daily: 'Daily',
    weekly: 'Weekly',
    monthly: 'Monthly',
    filters: 'Filters',
    criteria: 'Criteria',
    notifications: 'Notifications',
    email: 'Email',
    sms: 'SMS',
    push: 'Push',
    newProperties: 'New Properties',
    priceChange: 'Price Change',
    statusChange: 'Status Change',
    visitRequest: 'Visit Request',
    message: 'Message',
    success: 'Alert created',
    error: 'Creation error'
  },
  // ... (add remaining English translations)
  comparison: {
    title: 'Comparison',
    subtitle: 'Compare up to 3 properties',
    add: 'Add',
    remove: 'Remove',
    clear: 'Clear',
    maxProperties: 'Maximum 3 properties',
    noProperties: 'No properties to compare',
    selectProperties: 'Select properties',
    compare: 'Compare',
    features: 'Features',
    advantages: 'Advantages',
    disadvantages: 'Disadvantages',
    recommendation: 'Recommendation',
    bestPrice: 'Best Price',
    bestLocation: 'Best Location',
    bestSize: 'Largest Size',
    bestCondition: 'Best Condition',
    export: 'Export',
    share: 'Share',
    print: 'Print'
  },
  // ... (add remaining English translations)
  favorites: {
    title: 'Favorites',
    subtitle: 'Your favorite properties',
    add: 'Add to favorites',
    remove: 'Remove from favorites',
    clear: 'Clear',
    noFavorites: 'No favorites',
    empty: 'Start adding properties to your favorites',
    search: 'Search',
    filter: 'Filter',
    sort: 'Sort',
    share: 'Share',
    export: 'Export',
    success: 'Added to favorites',
    error: 'Add error'
  },
  // ... (add remaining English translations)
  publish: {
    title: 'Publish Listing',
    subtitle: 'Put your property online',
    steps: 'Steps',
    type: 'Property Type',
    information: 'Information',
    photos: 'Photos',
    confirmation: 'Confirmation',
    success: 'Listing published',
    error: 'Publish error',
    validation: {
      titleRequired: 'Title is required',
      titleMinLength: 'Title must be at least 10 characters',
      typeRequired: 'Property type is required',
      transactionRequired: 'Transaction type is required',
      priceRequired: 'Price is required',
      priceMin: 'Price must be at least 10,000 XAF',
      surfaceRequired: 'Surface is required',
      surfaceMin: 'Surface must be greater than 0',
      cityRequired: 'City is required',
      districtRequired: 'District is required',
      descriptionRequired: 'Description is required',
      descriptionMinLength: 'Description must be at least 50 characters',
      photosRequired: 'Photos are required',
      photosMin: 'At least one photo is required',
      photosMax: 'Maximum 6 photos allowed'
    }
  },
  // ... (add remaining English translations)
  errors: {
    notFound: 'Page not found',
    unauthorized: 'Unauthorized',
    forbidden: 'Forbidden',
    serverError: 'Server error',
    networkError: 'Network error',
    validationError: 'Validation error',
    uploadError: 'Upload error',
    paymentError: 'Payment error',
    unknownError: 'Unknown error'
  },
  // ... (add remaining English translations)
  success: {
    saved: 'Saved',
    updated: 'Updated',
    deleted: 'Deleted',
    uploaded: 'Uploaded',
    sent: 'Sent',
    paid: 'Paid',
    booked: 'Booked',
    contacted: 'Contacted',
    subscribed: 'Subscribed',
    registered: 'Registered',
    loggedIn: 'Logged in',
    loggedOut: 'Logged out'
  },
  // ... (add remaining English translations)
  footer: {
    about: 'About',
    services: 'Services',
    contact: 'Contact',
    legal: 'Legal',
    privacy: 'Privacy',
    terms: 'Terms',
    sitemap: 'Sitemap',
    help: 'Help',
    faq: 'FAQ',
    blog: 'Blog',
    social: 'Social',
    newsletter: 'Newsletter',
    copyright: 'Copyright',
    allRightsReserved: 'All rights reserved'
  }
}

// Translation dictionary
export const translations = {
  fr,
  en
}

// Default locale
export const defaultLocale: Locale = 'fr'

// Get translation function
export function t(key: string, locale: Locale = defaultLocale): string {
  const keys = key.split('.')
  let value: any = translations[locale]
  
  for (const k of keys) {
    value = value?.[k]
  }
  
  return value || key
}

// Hook for using translations
export function useTranslations(locale: Locale = defaultLocale) {
  return {
    t: (key: string) => t(key, locale),
    locale,
    setLocale: (newLocale: Locale) => {
      // In a real app, this would update the app locale
      console.log('Setting locale to:', newLocale)
    }
  }
}
