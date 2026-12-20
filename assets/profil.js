/* ------------------------------------------------------------------
   PROFIL : la seule source d'informations du site.
   Accueil, interface, terminal, livre et dashboard lisent ce fichier.
   Pour mettre à jour le site, modifiez une information ici, une fois.
   ------------------------------------------------------------------ */
window.PROFIL = {
  nom: "Aristide TCHETCHE",
  poste: "Alternant data analyst",
  entreprise: "Orange Wholesale France",
  ville: "Lyon",
  accroche: "J'explique les chiffres à ceux qui décident.",
  resume:
    "Je récupère les données, je construis l'outil, puis j'explique d'où vient chaque chiffre. Alternant data analyst chez Orange Wholesale France, je prépare un BUT Science des données à l'IUT Lumière Lyon 2.",
  email: "aristidetchetche6@gmail.com",
  telephone: "07 53 00 01 96",
  linkedin: "https://www.linkedin.com/in/aristide-tchetche",
  github: "https://github.com/Tcharis",
  cv: "TCHETCHE_Aristide_CV.pdf",
  langues: ["Français (C2)", "Anglais (B1)", "Adja"],

  /* Passez à true quand vous voudrez afficher votre recherche. */
  rechercheVisible: false,
  recherche:
    "Je cherche une alternance en data science pour la rentrée de septembre 2027, en master ou en école d'ingénieur. Mobile dans toute la France, en priorité à Paris, Lille et Nantes.",

  experiences: [
    {
      id: "orange", debut: "2025-09", fin: "2027-08", dates: "sept. 2025 – août 2027", actuel: true,
      poste: "Alternant data analyst", lieu: "Orange Wholesale France, Lyon",
      resume: "Je travaille pour les pôles Réclamation-Recouvrement et Certification : je conçois leurs outils de pilotage et j'automatise leur reporting.",
      faits: [
        "Tableau de bord Power BI pour la certification des factures : une vue globale pour la responsable, une vue détaillée pour chaque pilote, pour agir avant les échéances.",
        "Fichier Excel automatisé qui repère les créances proches du délai de prescription de 5 ans et aide à prioriser les relances.",
        "Onglet dédié aux factures impayées dans le tableau de bord de recouvrement.",
        "Définition des indicateurs avec l'équipe métier : ce que chaque chiffre mesure, et ce qu'il ne mesure pas."
      ],
      outils: ["Power BI", "Power Query", "DAX", "Excel", "Business Objects", "Python"]
    },
    {
      id: "descours", debut: "2025-04", fin: "2025-05", dates: "avr. – mai 2025",
      poste: "Assistant chargé d'études marketing", lieu: "Descours & Cabaud, Lyon (stage)",
      resume: "Stage au service marketing, sur la connaissance client et la fidélisation. Soutenance notée 18/20.",
      faits: [
        "Script VBA qui ramène un fichier de 5 596 lignes et 495 colonnes à 1 800 lignes et 7 colonnes.",
        "Tableau de bord des fiches métiers sur plus de 1,3 million de lignes, avec Power Query et Power Pivot.",
        "Questionnaires clients conçus, diffusés et analysés sous Sphinx."
      ],
      outils: ["Excel", "VBA", "Power Query", "Power Pivot", "Sphinx"]
    },
    {
      id: "hotel", debut: "2023-02", fin: "2025-07", dates: "févr. 2023 – juil. 2025",
      poste: "Réceptionniste", lieu: "Hôtel de la Croix-Rousse, Lyon (temps partiel)",
      resume: "Accueil des clients, réservations et encaissements, en parallèle de mes études.",
      faits: [], outils: []
    },
    {
      id: "ambassadeur", debut: "2022-09", fin: "2023-06", dates: "sept. 2022 – juin 2023",
      poste: "Étudiant ambassadeur", lieu: "Université Claude Bernard Lyon 1",
      resume: "Présentation de l'université aux lycéens, sur les salons et pendant les journées portes ouvertes.",
      faits: [], outils: []
    },
    {
      id: "enseignant", debut: "2019-09", fin: "2022-06", dates: "2019 – 2022",
      poste: "Enseignant de physique-chimie", lieu: "CEG Akpakpa-Centre, Cotonou (Bénin)",
      resume: "Trois ans à expliquer des notions abstraites à des collégiens. C'est le même exercice que j'applique aujourd'hui aux données.",
      faits: [], outils: []
    }
  ],

  formations: [
    {
      id: "but", debut: "2024-09", fin: "2027-08", dates: "2024 – 2027",
      diplome: "BUT Science des données", ecole: "IUT Lumière Lyon 2",
      detail: "Parcours exploration et modélisation statistique, en alternance depuis la 2e année. Félicitations du jury au semestre 4.",
      marque: "16,87/20", marqueLib: "moyenne du semestre 4"
    },
    {
      id: "l1", debut: "2023-09", fin: "2024-06", dates: "2023 – 2024",
      diplome: "L1 Mathématiques et informatique", ecole: "Université Claude Bernard Lyon 1",
      detail: "Moyenne de 15,40/20. J'ai ensuite choisi le BUT pour me spécialiser dans les données.",
      marque: "11e / 254", marqueLib: "classement de promotion"
    },
    {
      id: "chimie", debut: "2013-09", fin: "2017-05", dates: "2013 – 2017",
      diplome: "Licence de chimie", ecole: "Université d'Abomey-Calavi (Bénin)",
      detail: "Ma première formation scientifique : l'habitude de mesurer, et de douter de la mesure.",
      marque: "2e / 59", marqueLib: "classement de promotion"
    }
  ],

  projets: [
    {
      id: "piles", titre: "Application RH pour le réseau PILES", chiffre: "397", unite: "salariés interrogés",
      question: "Combien gagnent les salariés de la logistique, selon leur métier, leur âge et leur ancienneté ?",
      faits: [
        "Application R Shiny de 7 onglets, réalisée en groupe à partir d'un sondage dans 8 entreprises.",
        "Intervalles de confiance à 95 % et tests de Wilcoxon pour situer chaque entreprise face au panel.",
        "Le commanditaire importe ses propres fichiers Excel et réutilise l'application sans nous."
      ],
      outils: ["R", "R Shiny", "Excel"]
    },
    {
      id: "electricite", titre: "Prévoir la consommation d'électricité", chiffre: "0,784", unite: "de R² ajusté",
      question: "Peut-on prévoir la consommation française de juin 2025 à partir de la météo ?",
      faits: [
        "Fusion et nettoyage des données RTE et Météo-France, interpolation des températures manquantes.",
        "Régressions simple puis multiple : le meilleur modèle combine température, heure et effet week-end."
      ],
      outils: ["Python", "R"]
    },
    {
      id: "football", titre: "ACP sur 75 footballeurs", chiffre: "63 %", unite: "de l'information sur un seul axe",
      question: "Les statistiques d'un joueur suffisent-elles à deviner son poste ?",
      faits: [
        "Analyse en composantes principales menée en binôme, sur 14 variables et 5 championnats.",
        "Le premier axe sépare presque parfaitement défenseurs, milieux et attaquants.",
        "Résultats restitués en 4 pages pour des lecteurs non statisticiens."
      ],
      outils: ["R"]
    },
    {
      id: "tennis", titre: "Entrepôt de données du tennis ATP", chiffre: "11 055", unite: "matchs analysés",
      question: "Que disent quatre saisons du circuit ATP, de 2006 à 2009 ?",
      faits: [
        "Chaîne complète réalisée à trois : 8 transformations Pentaho, puis un entrepôt PostgreSQL en étoile.",
        "Rapport Power BI avec 17 mesures DAX.",
        "Un résultat : l'outsider gagne 28 % des matchs."
      ],
      outils: ["SQL", "PostgreSQL", "Pentaho", "Power BI", "DAX"]
    },
    {
      id: "passoires", titre: "Carte des passoires thermiques", chiffre: "13,6 M", unite: "de diagnostics agrégés",
      question: "Où se trouvent les logements classés F ou G ?",
      faits: [
        "Diagnostics de l'ADEME agrégés dans R pour 35 250 communes, puis cartographiés dans QGIS.",
        "12,6 % de passoires thermiques au niveau national, surtout dans les zones rurales au bâti ancien."
      ],
      outils: ["R", "QGIS"]
    },
    {
      id: "dpe", titre: "Performance énergétique en Nouvelle-Aquitaine", chiffre: "4", unite: "pages de rapport interactif",
      question: "Quel est l'état énergétique des logements de la région ?",
      faits: [
        "Tableau de bord réalisé à trois : indicateurs clés, passoires thermiques, départements et carte.",
        "Données ADEME, nettoyage dans Power Query, modèle de données et mesures DAX."
      ],
      outils: ["Power BI", "Power Query", "DAX"]
    },
    {
      id: "oullins", titre: "Enquête pour la mairie d'Oullins-Pierre-Bénite", chiffre: "439", unite: "réponses recueillies",
      question: "Un an après la fusion des deux communes, qu'en pensent les habitants ?",
      faits: [
        "Questionnaire construit avec la mairie, puis réponses recueillies dans les lieux publics.",
        "362 réponses retenues après nettoyage.",
        "Résultats et recommandations présentés aux élus."
      ],
      outils: ["Excel"]
    },
    {
      id: "zik", titre: "Base de données pour ZiK'Occitanie", chiffre: "MCD", unite: "puis MLD, puis MySQL",
      question: "Comment suivre les groupes, les concerts et les candidatures d'une association ?",
      faits: [
        "Base relationnelle conçue du recueil des besoins jusqu'aux tests.",
        "Requêtes SQL pour suivre les candidatures et l'accompagnement des groupes retenus."
      ],
      outils: ["SQL", "MySQL"]
    },
    {
      id: "sondage", titre: "Estimer une région avec 100 communes", chiffre: "95 %", unite: "de niveau de confiance",
      question: "Que vaut une estimation quand Toulouse tombe dans l'échantillon ?",
      faits: [
        "Population et superficie moyennes estimées à partir d'un échantillon aléatoire de 100 communes.",
        "Une seule valeur extrême suffit à faire s'envoler le résultat : une leçon concrète de sondage."
      ],
      outils: ["R"]
    }
  ],

  competences: {
    "Analyser": ["R", "Python", "SQL", "Régression", "ACP", "Classification", "Tests statistiques"],
    "Piloter": ["Power BI", "DAX", "Power Query", "Business Objects", "R Shiny", "Tableau", "Looker Studio"],
    "Automatiser": ["Excel", "VBA", "Power Pivot", "Git"],
    "Enquêter et cartographier": ["Sphinx", "Sondage", "QGIS"]
  },

  semestres: [
    { nom: "Semestre 2", note: 15.88 },
    { nom: "Semestre 3", note: 14.49 },
    { nom: "Semestre 4", note: 16.87 }
  ],
  notes: [
    { nom: "Prédire une variable quantitative", cadre: "Projet, BUT semestre 4", note: 19.5 },
    { nom: "Algèbre linéaire", cadre: "BUT semestre 3", note: 19 },
    { nom: "Analyse 1", cadre: "L1, Lyon 1", note: 19 },
    { nom: "Programmation statistique", cadre: "BUT semestre 3", note: 18.65 },
    { nom: "Modèle linéaire", cadre: "BUT semestre 4", note: 18.5 },
    { nom: "Soutenance de stage", cadre: "Descours & Cabaud", note: 18 },
    { nom: "Classification automatique", cadre: "BUT semestre 4", note: 17.75 },
    { nom: "Évaluation en alternance", cadre: "BUT semestre 4", note: 17 }
  ]
};
