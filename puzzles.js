export const USB_CODE = "2311";
export const MATRIX_CODE = "2727";
export const MAINTENANCE_CODE = "GOV-A17-7Q4M-1941";
export const NETWORK = { ssid: "A17-CIVIL-2029", server: "10.19.41.27", key: "NOV-2029-MARIANNE-DELTA" };

const bilingual = (fr, en) => ({ fr, en });

export const archiveFiles = {
  briefing: { type: "personal", title: bilingual("NOTE_DE_REPRISE.txt", "RECOVERY_NOTE.txt"), body: bilingual("Je suis A. Morel, journaliste, en 2129. Onze mois ont été nécessaires pour reconstruire ce poste à partir d’un lot de pièces retrouvé sous Paris. La clé grise appartenait à Marianne Dumas, disparue un siècle plus tôt dans le secteur A-17. Je dois recouper chaque preuve avant de transmettre quoi que ce soit.", "I am A. Morel, a journalist in 2129. Rebuilding this machine from a parts cache beneath Paris took eleven months. The grey drive belonged to Marianne Dumas, who vanished a century ago in sector A-17. Every piece of evidence must be cross-checked before transmission.") },
  catJournal: { type: "personal", title: bilingual("journal_personnel_extrait.txt", "personal_journal_excerpt.txt"), body: bilingual("Le 23 novembre 2024, en rentrant du travail, j’ai trouvé un petit chat abandonné dans une ruelle. Depuis ce jour, je ne me sens plus vraiment seule. C’est probablement le plus beau jour de ma vie.\n\nJe l’ai appelé Pixel. Il dort contre la vieille clé grise posée près de mon lit, comme s’il montait la garde.", "On 23 November 2024, walking home from work, I found a small abandoned cat in an alley. Since that day, I no longer feel truly alone. It is probably the happiest day of my life.\n\nI named him Pixel. He sleeps against the old grey drive beside my bed, as if standing guard.") },
  testimony: { type: "police", title: bilingual("PV_TEMOIN_LEROY_2030.pdf", "WITNESS_LEROY_2030.pdf"), body: bilingual("PRÉFECTURE CIVILE DE PARIS — Dossier PX-A17-1941\nDéposition de Camille Leroy, voisin du 18 rue des Saules.\n\n« Le 18 octobre 2029, vers le début de la soirée, j’ai entendu Marianne et André se disputer. La télévision couvrait presque leurs voix. J’ai reconnu le générique de Regards Croisés : André ne ratait jamais cette émission. Un peu après, il y a eu un choc très lourd, puis plus rien. »\n\nLe témoin se souvient du programme, mais pas de l’heure exacte. Déposition signée le 20/10/2029.", "PARIS CIVIL PREFECTURE — File PX-A17-1941\nStatement by Camille Leroy, neighbour of 18 Rue des Saules.\n\n“On 18 October 2029, early in the evening, I heard Marianne and André arguing. The television nearly covered their voices. I recognised the opening music of Crossed Views: André never missed that programme. A little later there was a very heavy impact, then silence.”\n\nThe witness remembers the programme, but not the exact time. Statement signed 20 October 2029.") },
  police: { type: "police", title: bilingual("RAPPORT_DISPARITION_MD56.pdf", "MD56_MISSING_REPORT.pdf"), body: bilingual("PRÉFECTURE CIVILE DE PARIS\nRÉF. PX-A17-1941 — CONFIDENTIEL\n\nPersonne disparue : Marianne Dumas, 56 ans, aide à domicile.\nDernier rendez-vous : André Vasseur, 78 ans, 18 rue des Saules, 18/10/2029 à 19 h 15.\nAucun appel aux secours. Aucun signalement de décès. André Vasseur absent de son domicile lors de la visite du 19 octobre.\n\nLe corps de Marianne n’a pas été retrouvé. La destination d’André demeure inconnue.\n\nVisa : Cmdt. É. Mercier", "PARIS CIVIL PREFECTURE\nREF. PX-A17-1941 — CONFIDENTIAL\n\nMissing person: Marianne Dumas, 56, home-care worker.\nLast appointment: André Vasseur, 78, 18 Rue des Saules, 18 October 2029 at 19:15.\nNo emergency call. No death report. André Vasseur was absent when officers visited on 19 October.\n\nMarianne’s body has not been found. André’s destination remains unknown.\n\nSigned: Cmdr. E. Mercier") },
  identities: { type: "admin", title: bilingual("FICHES_IDENTITE_A17.pdf", "A17_IDENTITY_RECORDS.pdf"), body: bilingual("MARIANNE DUMAS — apparence 56 ans — aide à domicile — dossier créé en bloc le 04/04/2013.\nANDRÉ VASSEUR — apparence 78 ans — retraité — dossier créé en bloc le 04/04/2013.\n\nAnomalie commune : aucune naissance numérisée, aucune photographie antérieure à 2013, fréquences physiologiques d’une régularité impossible.", "MARIANNE DUMAS — apparent age 56 — home-care worker — file batch-created 4 April 2013.\nANDRÉ VASSEUR — apparent age 78 — retired — file batch-created 4 April 2013.\n\nShared anomaly: no digitised birth, no photograph before 2013, impossibly regular physiological readings.") },
  routerHistory: { type: "technical", title: bilingual("historique_routeurs_A17.csv", "A17_router_history.csv"), body: bilingual("2018-06-14 | A17-LEGACY | 10.19.18.9 | retiré\n2024-11-23 | A17-QUARANTINE | 10.23.11.4 | retiré\n2029-10-02 | A17-CIVIL-2029 | 10.19.41.27 | actif\n\nClé scellée de la configuration active : NOV-2029-MARIANNE-DELTA", "2018-06-14 | A17-LEGACY | 10.19.18.9 | retired\n2024-11-23 | A17-QUARANTINE | 10.23.11.4 | retired\n2029-10-02 | A17-CIVIL-2029 | 10.19.41.27 | active\n\nSealed key for active configuration: NOV-2029-MARIANNE-DELTA") },
  diary: { type: "personal", title: bilingual("journal_de_Marianne.txt", "Marianne_diary.txt"), body: bilingual("Il y a onze mois, je devais prendre l’avion pour le Honduras. Malheureusement, mon passeport a été refusé. J’aurais tellement aimé découvrir ce pays.\n\nDepuis quelque temps mes souvenirs se répètent. Les dossiers d’André et le mien portent la même lettre H. Je pensais à une erreur administrative, mais le technicien a laissé tomber une carte portant le même symbole que les documents interdits.", "Eleven months ago, I was supposed to fly to Honduras. Unfortunately, my passport was rejected. I would have loved to discover that country.\n\nLately my memories have been repeating. André’s file and mine carry the same H. I thought it was an administrative mistake, but the technician dropped a card bearing the same symbol as the forbidden documents.") },
  quarantine: { type: "government", title: bilingual("ARRETE_QUARANTAINE_A17.pdf", "A17_QUARANTINE_ORDER.pdf"), body: bilingual("AGENCE NATIONALE DE CONTINUITÉ CIVILE\nClassification : RESTREINT\n\nMotif public : risque sanitaire indéterminé.\nMesure : maintien du secteur A-17 en quarantaine, filtrage des communications, contrôle des déplacements.\n\nAnnexe technique : la justification sanitaire demeure adaptée à l’enveloppe sociale. Le protocole expérimental et ses objectifs finaux sont caviardés.", "NATIONAL CIVIL CONTINUITY AGENCY\nClassification: RESTRICTED\n\nPublic rationale: undetermined health risk.\nMeasure: maintain sector A-17 quarantine, filter communications, control movement.\n\nTechnical annex: the health rationale remains suitable for the social envelope. The experimental protocol and its final objectives are redacted.") },
  government: { type: "government", title: bilingual("NOTE_SURVEILLANCE_MD56.pdf", "MD56_SURVEILLANCE_NOTE.pdf"), body: bilingual("AGENCE NATIONALE DE CONTINUITÉ CIVILE — Cellule H\nSujet MD-56-H : montée d’incohérences autobiographiques. Surveillance renforcée autorisée.\nSujet AV-78-H : stabilité sociale nominale.\n\n18/10/2029 — 19:15: entrée MD-56-H au domicile AV-78-H.\n19:18: suspension manuelle du canal vidéo extérieur, ordre GOV-CAM-17.\nMotif : [CAVIARDÉ].\n\nLa suspension est intentionnelle. Sa finalité n’est pas incluse dans cette archive.", "NATIONAL CIVIL CONTINUITY AGENCY — H Unit\nSubject MD-56-H: rising autobiographical inconsistencies. Enhanced monitoring authorised.\nSubject AV-78-H: nominal social stability.\n\n18 October 2029 — 19:15: MD-56-H enters AV-78-H residence.\n19:18: manual suspension of external video channel, order GOV-CAM-17.\nReason: [REDACTED].\n\nThe suspension is intentional. Its purpose is not included in this archive.") },
  passport: { type: "government", title: bilingual("REFUS_SORTIE_MD56.pdf", "MD56_EXIT_DENIAL.pdf"), body: bilingual("AGENCE NATIONALE DE CONTINUITÉ CIVILE\nDÉCISION HN-11 / MD-56-H\n\nDemande de déplacement : Honduras.\nDécision : refus administratif définitif.\nSujet non autorisé à quitter le périmètre expérimental.\nMotif détaillé : [CAVIARDÉ].\n\nValidation : Direction du confinement civil.", "NATIONAL CIVIL CONTINUITY AGENCY\nDECISION HN-11 / MD-56-H\n\nTravel request: Honduras.\nDecision: final administrative denial.\nSubject not authorised to leave the experimental perimeter.\nDetailed reason: [REDACTED].\n\nApproved: Civil Containment Directorate.") }
};

export const magazinePages = [
  {
    "kind": "cover",
    "date": "15–21 OCTOBRE 2029",
    "title": {
      "fr": "Télé Hebdomadaire",
      "en": "Weekly Television"
    },
    "lead": {
      "fr": "Vos sept jours à l’écran",
      "en": "Seven days on screen"
    },
    "copy": {
      "fr": "Le rendez-vous des programmes, du cinéma, des jeux et de la vie quotidienne. N° 2841 · 2,90 €.",
      "en": "Your guide to entertainment, film, games and everyday life. No. 2841 · €2.90."
    },
    "art": "cat-tv"
  },
  {
    "kind": "editorial",
    "date": "ACTUALITÉS",
    "title": {
      "fr": "Une ville à hauteur d’humain",
      "en": "A city on a human scale"
    },
    "lead": {
      "fr": "Le quotidien se réinvente",
      "en": "Everyday life reinvented"
    },
    "copy": {
      "fr": "Transports, aide à domicile, commerces de proximité : rencontre avec celles et ceux qui font vivre les quartiers parisiens. Dans le secteur A-17, les livraisons et services restent disponibles dans le respect des consignes sanitaires.",
      "en": "Transport, home care and neighbourhood shops: meet those who keep Parisian districts moving. In sector A-17, deliveries and services remain available under health guidance."
    },
    "art": "city"
  },
  {
    "kind": "selection",
    "date": "NOTRE SÉLECTION",
    "title": {
      "fr": "Cette semaine à la télévision",
      "en": "This week on television"
    },
    "lead": {
      "fr": "Cinéma, jeux et découvertes",
      "en": "Films, games and discoveries"
    },
    "copy": {
      "fr": "Grand écran, feuilletons, émissions culinaires et documentaires : tous les rendez-vous de la semaine, avec nos conseils de lecture.",
      "en": "Cinema, serial dramas, cooking shows and documentaries: the week's programmes and our viewing notes."
    },
    "art": "film"
  },
  {
    "kind": "schedule",
    "date": "15/10/2029",
    "day": {
      "fr": "Lundi",
      "en": "Monday"
    },
    "title": {
      "fr": "Les programmes",
      "en": "TV listings"
    },
    "lead": {
      "fr": "La grille du jour",
      "en": "Today's TV guide"
    },
    "copy": {
      "fr": "Programmes de minuit à 23 h 59.",
      "en": "TV listings from midnight to 23:59."
    },
    "art": "tv",
    "channels": [
      {
        "name": {
          "fr": "CANAL 1",
          "en": "CHANNEL 1"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Histoires de nuit",
              "en": "Night Stories"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Écran libre",
              "en": "Open Screen"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Les routes du monde",
              "en": "Roads of the World"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "Premiers regards",
              "en": "First Glimpses"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Bonjour Paris",
              "en": "Good Morning Paris"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Les petits explorateurs",
              "en": "Little Explorers"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "La maison des idées",
              "en": "House of Ideas"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Le jeu des voisins",
              "en": "The Neighbours' Game"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Journal de midi",
              "en": "Midday News"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Un jour, une ville",
              "en": "One Day, One City"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Les cœurs d’argile",
              "en": "Hearts of Clay"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Au fil du temps",
              "en": "Through Time"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "18:00",
            "title": {
              "fr": "Journal régional",
              "en": "Regional News"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "19:00",
            "title": {
              "fr": "Regards Croisés",
              "en": "Crossed Views"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "20:30",
            "title": {
              "fr": "Le Grand Jeu",
              "en": "The Big Game"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Grand écran",
              "en": "Big Screen"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Le débat tardif",
              "en": "The Late Debate"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          }
        ]
      },
      {
        "name": {
          "fr": "CANAL 2",
          "en": "CHANNEL 2"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Musique en veille",
              "en": "Music on Standby"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Lectures à voix basse",
              "en": "Soft-Spoken Readings"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Planète discrète",
              "en": "Quiet Planet"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "L’heure bleue",
              "en": "The Blue Hour"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Matin pratique",
              "en": "Practical Mornings"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Carnets de cuisine",
              "en": "Kitchen Notebooks"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "Marchés et saisons",
              "en": "Markets and Seasons"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Le bureau des curiosités",
              "en": "Curiosity Desk"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Édition de midi",
              "en": "Midday Edition"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Les recettes d’Anna",
              "en": "Anna's Recipes"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Jardins de quartier",
              "en": "Neighbourhood Gardens"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Au quotidien",
              "en": "Everyday Life"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "18:55",
            "title": {
              "fr": "Météo Paris",
              "en": "Paris Weather"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "19:10",
            "title": {
              "fr": "Cuisine simple",
              "en": "Simple Cooking"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "19:45",
            "title": {
              "fr": "Ligne de nuit",
              "en": "Night Line"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "21:05",
            "title": {
              "fr": "Chroniques de la scène",
              "en": "Stage Chronicles"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Les heures calmes",
              "en": "Quiet Hours"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          }
        ]
      }
    ]
  },
  {
    "kind": "schedule",
    "date": "15/10/2029",
    "day": {
      "fr": "Lundi",
      "en": "Monday"
    },
    "title": {
      "fr": "La suite des programmes",
      "en": "TV listings"
    },
    "lead": {
      "fr": "La grille du jour",
      "en": "Today's TV guide"
    },
    "copy": {
      "fr": "Programmes de minuit à 23 h 59.",
      "en": "TV listings from midnight to 23:59."
    },
    "art": "tv",
    "channels": [
      {
        "name": {
          "fr": "CANAL 3",
          "en": "CHANNEL 3"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Ciné de minuit",
              "en": "Midnight Cinema"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Archives vivantes",
              "en": "Living Archives"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Voyages immobiles",
              "en": "Armchair Journeys"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "Réveil nature",
              "en": "Nature Awakens"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Forme et santé",
              "en": "Fitness and Health"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Atelier science",
              "en": "Science Workshop"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "En famille",
              "en": "Family Time"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Le grand questionnaire",
              "en": "The Great Quiz"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "La revue des sciences",
              "en": "Science Review"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Notre planète",
              "en": "Our Planet"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Ciné jeunesse",
              "en": "Youth Cinema"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Le feuilleton du port",
              "en": "The Harbour Serial"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "18:40",
            "title": {
              "fr": "Questions de santé",
              "en": "Health Questions"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "19:20",
            "title": {
              "fr": "Ciné-club",
              "en": "Film Club"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "21:05",
            "title": {
              "fr": "Actualités du monde",
              "en": "World News"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Les nuits du cinéma",
              "en": "Nights at the Movies"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Collection patrimoine",
              "en": "Heritage Collection"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          }
        ]
      },
      {
        "name": {
          "fr": "ONDES 4",
          "en": "WAVES 4"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Les ondes silencieuses",
              "en": "Silent Airwaves"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Séries d’antan",
              "en": "Series of Yesteryear"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Histoire des villes",
              "en": "History of Cities"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "La grande traversée",
              "en": "The Great Crossing"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Premières notes",
              "en": "First Notes"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Cartoons du matin",
              "en": "Morning Cartoons"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "Musique à la carte",
              "en": "Music by Request"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Dossiers ouverts",
              "en": "Open Cases"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Culture express",
              "en": "Culture Express"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Atelier des images",
              "en": "Image Workshop"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "La grande époque",
              "en": "The Grand Era"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Le salon du livre",
              "en": "Book Salon"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "18:00",
            "title": {
              "fr": "Le monde à table",
              "en": "The World at the Table"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "19:00",
            "title": {
              "fr": "À hauteur d’homme",
              "en": "At Human Height"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "20:30",
            "title": {
              "fr": "Documentaire du soir",
              "en": "Documentary Evening"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Concert intime",
              "en": "Intimate Concert"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Fréquence nocturne",
              "en": "Night Frequency"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          }
        ]
      }
    ]
  },
  {
    "kind": "schedule",
    "date": "16/10/2029",
    "day": {
      "fr": "Mardi",
      "en": "Tuesday"
    },
    "title": {
      "fr": "Les programmes",
      "en": "TV listings"
    },
    "lead": {
      "fr": "La grille du jour",
      "en": "Today's TV guide"
    },
    "copy": {
      "fr": "Programmes de minuit à 23 h 59.",
      "en": "TV listings from midnight to 23:59."
    },
    "art": "food",
    "channels": [
      {
        "name": {
          "fr": "CANAL 1",
          "en": "CHANNEL 1"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Histoires de nuit",
              "en": "Night Stories"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Écran libre",
              "en": "Open Screen"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Les routes du monde",
              "en": "Roads of the World"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "Premiers regards",
              "en": "First Glimpses"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Bonjour Paris",
              "en": "Good Morning Paris"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Les petits explorateurs",
              "en": "Little Explorers"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "La maison des idées",
              "en": "House of Ideas"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Le jeu des voisins",
              "en": "The Neighbours' Game"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Journal de midi",
              "en": "Midday News"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Un jour, une ville",
              "en": "One Day, One City"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Les cœurs d’argile",
              "en": "Hearts of Clay"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Au fil du temps",
              "en": "Through Time"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "18:00",
            "title": {
              "fr": "Journal régional",
              "en": "Regional News"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "19:00",
            "title": {
              "fr": "Regards Croisés",
              "en": "Crossed Views"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "20:30",
            "title": {
              "fr": "Le Grand Jeu",
              "en": "The Big Game"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Grand écran",
              "en": "Big Screen"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Le débat tardif",
              "en": "The Late Debate"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          }
        ]
      },
      {
        "name": {
          "fr": "CANAL 2",
          "en": "CHANNEL 2"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Musique en veille",
              "en": "Music on Standby"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Lectures à voix basse",
              "en": "Soft-Spoken Readings"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Planète discrète",
              "en": "Quiet Planet"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "L’heure bleue",
              "en": "The Blue Hour"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Matin pratique",
              "en": "Practical Mornings"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Carnets de cuisine",
              "en": "Kitchen Notebooks"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "Marchés et saisons",
              "en": "Markets and Seasons"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Le bureau des curiosités",
              "en": "Curiosity Desk"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Édition de midi",
              "en": "Midday Edition"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Les recettes d’Anna",
              "en": "Anna's Recipes"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Jardins de quartier",
              "en": "Neighbourhood Gardens"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Au quotidien",
              "en": "Everyday Life"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "18:55",
            "title": {
              "fr": "Météo Paris",
              "en": "Paris Weather"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "19:10",
            "title": {
              "fr": "Cuisine simple",
              "en": "Simple Cooking"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "19:45",
            "title": {
              "fr": "Ligne de nuit",
              "en": "Night Line"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "21:05",
            "title": {
              "fr": "Chroniques de la scène",
              "en": "Stage Chronicles"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Les heures calmes",
              "en": "Quiet Hours"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          }
        ]
      }
    ]
  },
  {
    "kind": "schedule",
    "date": "16/10/2029",
    "day": {
      "fr": "Mardi",
      "en": "Tuesday"
    },
    "title": {
      "fr": "La suite des programmes",
      "en": "TV listings"
    },
    "lead": {
      "fr": "La grille du jour",
      "en": "Today's TV guide"
    },
    "copy": {
      "fr": "Programmes de minuit à 23 h 59.",
      "en": "TV listings from midnight to 23:59."
    },
    "art": "food",
    "channels": [
      {
        "name": {
          "fr": "CANAL 3",
          "en": "CHANNEL 3"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Ciné de minuit",
              "en": "Midnight Cinema"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Archives vivantes",
              "en": "Living Archives"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Voyages immobiles",
              "en": "Armchair Journeys"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "Réveil nature",
              "en": "Nature Awakens"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Forme et santé",
              "en": "Fitness and Health"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Atelier science",
              "en": "Science Workshop"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "En famille",
              "en": "Family Time"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Le grand questionnaire",
              "en": "The Great Quiz"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "La revue des sciences",
              "en": "Science Review"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Notre planète",
              "en": "Our Planet"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Ciné jeunesse",
              "en": "Youth Cinema"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Le feuilleton du port",
              "en": "The Harbour Serial"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "18:40",
            "title": {
              "fr": "Questions de santé",
              "en": "Health Questions"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "19:20",
            "title": {
              "fr": "Ciné-club",
              "en": "Film Club"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "21:05",
            "title": {
              "fr": "Actualités du monde",
              "en": "World News"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Les nuits du cinéma",
              "en": "Nights at the Movies"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Collection patrimoine",
              "en": "Heritage Collection"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          }
        ]
      },
      {
        "name": {
          "fr": "ONDES 4",
          "en": "WAVES 4"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Les ondes silencieuses",
              "en": "Silent Airwaves"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Séries d’antan",
              "en": "Series of Yesteryear"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Histoire des villes",
              "en": "History of Cities"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "La grande traversée",
              "en": "The Great Crossing"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Premières notes",
              "en": "First Notes"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Cartoons du matin",
              "en": "Morning Cartoons"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "Musique à la carte",
              "en": "Music by Request"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Dossiers ouverts",
              "en": "Open Cases"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Culture express",
              "en": "Culture Express"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Atelier des images",
              "en": "Image Workshop"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "La grande époque",
              "en": "The Grand Era"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Le salon du livre",
              "en": "Book Salon"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "18:00",
            "title": {
              "fr": "Le monde à table",
              "en": "The World at the Table"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "19:00",
            "title": {
              "fr": "À hauteur d’homme",
              "en": "At Human Height"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "20:30",
            "title": {
              "fr": "Documentaire du soir",
              "en": "Documentary Evening"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Concert intime",
              "en": "Intimate Concert"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Fréquence nocturne",
              "en": "Night Frequency"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          }
        ]
      }
    ]
  },
  {
    "kind": "schedule",
    "date": "17/10/2029",
    "day": {
      "fr": "Mercredi",
      "en": "Wednesday"
    },
    "title": {
      "fr": "Les programmes",
      "en": "TV listings"
    },
    "lead": {
      "fr": "La grille du jour",
      "en": "Today's TV guide"
    },
    "copy": {
      "fr": "Programmes de minuit à 23 h 59.",
      "en": "TV listings from midnight to 23:59."
    },
    "art": "film",
    "channels": [
      {
        "name": {
          "fr": "CANAL 1",
          "en": "CHANNEL 1"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Histoires de nuit",
              "en": "Night Stories"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Écran libre",
              "en": "Open Screen"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Les routes du monde",
              "en": "Roads of the World"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "Premiers regards",
              "en": "First Glimpses"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Bonjour Paris",
              "en": "Good Morning Paris"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Les petits explorateurs",
              "en": "Little Explorers"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "La maison des idées",
              "en": "House of Ideas"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Le jeu des voisins",
              "en": "The Neighbours' Game"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Journal de midi",
              "en": "Midday News"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Un jour, une ville",
              "en": "One Day, One City"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Les cœurs d’argile",
              "en": "Hearts of Clay"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Au fil du temps",
              "en": "Through Time"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "18:00",
            "title": {
              "fr": "Journal régional",
              "en": "Regional News"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "19:00",
            "title": {
              "fr": "Regards Croisés",
              "en": "Crossed Views"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "20:30",
            "title": {
              "fr": "Le Grand Jeu",
              "en": "The Big Game"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Grand écran",
              "en": "Big Screen"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Le débat tardif",
              "en": "The Late Debate"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          }
        ]
      },
      {
        "name": {
          "fr": "CANAL 2",
          "en": "CHANNEL 2"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Musique en veille",
              "en": "Music on Standby"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Lectures à voix basse",
              "en": "Soft-Spoken Readings"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Planète discrète",
              "en": "Quiet Planet"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "L’heure bleue",
              "en": "The Blue Hour"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Matin pratique",
              "en": "Practical Mornings"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Carnets de cuisine",
              "en": "Kitchen Notebooks"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "Marchés et saisons",
              "en": "Markets and Seasons"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Le bureau des curiosités",
              "en": "Curiosity Desk"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Édition de midi",
              "en": "Midday Edition"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Les recettes d’Anna",
              "en": "Anna's Recipes"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Jardins de quartier",
              "en": "Neighbourhood Gardens"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Au quotidien",
              "en": "Everyday Life"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "18:55",
            "title": {
              "fr": "Météo Paris",
              "en": "Paris Weather"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "19:10",
            "title": {
              "fr": "Cuisine simple",
              "en": "Simple Cooking"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "19:45",
            "title": {
              "fr": "Ligne de nuit",
              "en": "Night Line"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "21:05",
            "title": {
              "fr": "Chroniques de la scène",
              "en": "Stage Chronicles"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Les heures calmes",
              "en": "Quiet Hours"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          }
        ]
      }
    ]
  },
  {
    "kind": "schedule",
    "date": "17/10/2029",
    "day": {
      "fr": "Mercredi",
      "en": "Wednesday"
    },
    "title": {
      "fr": "La suite des programmes",
      "en": "TV listings"
    },
    "lead": {
      "fr": "La grille du jour",
      "en": "Today's TV guide"
    },
    "copy": {
      "fr": "Programmes de minuit à 23 h 59.",
      "en": "TV listings from midnight to 23:59."
    },
    "art": "film",
    "channels": [
      {
        "name": {
          "fr": "CANAL 3",
          "en": "CHANNEL 3"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Ciné de minuit",
              "en": "Midnight Cinema"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Archives vivantes",
              "en": "Living Archives"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Voyages immobiles",
              "en": "Armchair Journeys"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "Réveil nature",
              "en": "Nature Awakens"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Forme et santé",
              "en": "Fitness and Health"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Atelier science",
              "en": "Science Workshop"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "En famille",
              "en": "Family Time"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Le grand questionnaire",
              "en": "The Great Quiz"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "La revue des sciences",
              "en": "Science Review"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Notre planète",
              "en": "Our Planet"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Ciné jeunesse",
              "en": "Youth Cinema"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Le feuilleton du port",
              "en": "The Harbour Serial"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "18:40",
            "title": {
              "fr": "Questions de santé",
              "en": "Health Questions"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "19:20",
            "title": {
              "fr": "Ciné-club",
              "en": "Film Club"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "21:05",
            "title": {
              "fr": "Actualités du monde",
              "en": "World News"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Les nuits du cinéma",
              "en": "Nights at the Movies"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Collection patrimoine",
              "en": "Heritage Collection"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          }
        ]
      },
      {
        "name": {
          "fr": "ONDES 4",
          "en": "WAVES 4"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Les ondes silencieuses",
              "en": "Silent Airwaves"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Séries d’antan",
              "en": "Series of Yesteryear"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Histoire des villes",
              "en": "History of Cities"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "La grande traversée",
              "en": "The Great Crossing"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Premières notes",
              "en": "First Notes"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Cartoons du matin",
              "en": "Morning Cartoons"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "Musique à la carte",
              "en": "Music by Request"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Dossiers ouverts",
              "en": "Open Cases"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Culture express",
              "en": "Culture Express"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Atelier des images",
              "en": "Image Workshop"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "La grande époque",
              "en": "The Grand Era"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Le salon du livre",
              "en": "Book Salon"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "18:00",
            "title": {
              "fr": "Le monde à table",
              "en": "The World at the Table"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "19:00",
            "title": {
              "fr": "À hauteur d’homme",
              "en": "At Human Height"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "20:30",
            "title": {
              "fr": "Documentaire du soir",
              "en": "Documentary Evening"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Concert intime",
              "en": "Intimate Concert"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Fréquence nocturne",
              "en": "Night Frequency"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          }
        ]
      }
    ]
  },
  {
    "kind": "schedule",
    "date": "18/10/2029",
    "day": {
      "fr": "Jeudi",
      "en": "Thursday"
    },
    "title": {
      "fr": "Les programmes",
      "en": "TV listings"
    },
    "lead": {
      "fr": "La grille du jour",
      "en": "Today's TV guide"
    },
    "copy": {
      "fr": "Programmes de minuit à 23 h 59.",
      "en": "TV listings from midnight to 23:59."
    },
    "art": "music",
    "channels": [
      {
        "name": {
          "fr": "CANAL 1",
          "en": "CHANNEL 1"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Histoires de nuit",
              "en": "Night Stories"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Écran libre",
              "en": "Open Screen"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Les routes du monde",
              "en": "Roads of the World"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "Premiers regards",
              "en": "First Glimpses"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Bonjour Paris",
              "en": "Good Morning Paris"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Les petits explorateurs",
              "en": "Little Explorers"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "La maison des idées",
              "en": "House of Ideas"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Le jeu des voisins",
              "en": "The Neighbours' Game"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Journal de midi",
              "en": "Midday News"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Un jour, une ville",
              "en": "One Day, One City"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Les cœurs d’argile",
              "en": "Hearts of Clay"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Au fil du temps",
              "en": "Through Time"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "18:00",
            "title": {
              "fr": "Journal régional",
              "en": "Regional News"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "19:00",
            "title": {
              "fr": "Regards Croisés",
              "en": "Crossed Views"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "20:30",
            "title": {
              "fr": "Le Grand Jeu",
              "en": "The Big Game"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Grand écran",
              "en": "Big Screen"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Le débat tardif",
              "en": "The Late Debate"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          }
        ]
      },
      {
        "name": {
          "fr": "CANAL 2",
          "en": "CHANNEL 2"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Musique en veille",
              "en": "Music on Standby"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Lectures à voix basse",
              "en": "Soft-Spoken Readings"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Planète discrète",
              "en": "Quiet Planet"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "L’heure bleue",
              "en": "The Blue Hour"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Matin pratique",
              "en": "Practical Mornings"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Carnets de cuisine",
              "en": "Kitchen Notebooks"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "Marchés et saisons",
              "en": "Markets and Seasons"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Le bureau des curiosités",
              "en": "Curiosity Desk"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Édition de midi",
              "en": "Midday Edition"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Les recettes d’Anna",
              "en": "Anna's Recipes"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Jardins de quartier",
              "en": "Neighbourhood Gardens"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Au quotidien",
              "en": "Everyday Life"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "18:55",
            "title": {
              "fr": "Météo Paris",
              "en": "Paris Weather"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "19:10",
            "title": {
              "fr": "Cuisine simple",
              "en": "Simple Cooking"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "19:45",
            "title": {
              "fr": "Ligne de nuit",
              "en": "Night Line"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "21:05",
            "title": {
              "fr": "Chroniques de la scène",
              "en": "Stage Chronicles"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Les heures calmes",
              "en": "Quiet Hours"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          }
        ]
      }
    ]
  },
  {
    "kind": "schedule",
    "date": "18/10/2029",
    "day": {
      "fr": "Jeudi",
      "en": "Thursday"
    },
    "title": {
      "fr": "La suite des programmes",
      "en": "TV listings"
    },
    "lead": {
      "fr": "La grille du jour",
      "en": "Today's TV guide"
    },
    "copy": {
      "fr": "Programmes de minuit à 23 h 59.",
      "en": "TV listings from midnight to 23:59."
    },
    "art": "music",
    "channels": [
      {
        "name": {
          "fr": "CANAL 3",
          "en": "CHANNEL 3"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Ciné de minuit",
              "en": "Midnight Cinema"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Archives vivantes",
              "en": "Living Archives"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Voyages immobiles",
              "en": "Armchair Journeys"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "Réveil nature",
              "en": "Nature Awakens"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Forme et santé",
              "en": "Fitness and Health"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Atelier science",
              "en": "Science Workshop"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "En famille",
              "en": "Family Time"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Le grand questionnaire",
              "en": "The Great Quiz"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "La revue des sciences",
              "en": "Science Review"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Notre planète",
              "en": "Our Planet"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Ciné jeunesse",
              "en": "Youth Cinema"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Le feuilleton du port",
              "en": "The Harbour Serial"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "18:40",
            "title": {
              "fr": "Questions de santé",
              "en": "Health Questions"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "19:20",
            "title": {
              "fr": "Ciné-club",
              "en": "Film Club"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "21:05",
            "title": {
              "fr": "Actualités du monde",
              "en": "World News"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Les nuits du cinéma",
              "en": "Nights at the Movies"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Collection patrimoine",
              "en": "Heritage Collection"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          }
        ]
      },
      {
        "name": {
          "fr": "ONDES 4",
          "en": "WAVES 4"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Les ondes silencieuses",
              "en": "Silent Airwaves"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Séries d’antan",
              "en": "Series of Yesteryear"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Histoire des villes",
              "en": "History of Cities"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "La grande traversée",
              "en": "The Great Crossing"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Premières notes",
              "en": "First Notes"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Cartoons du matin",
              "en": "Morning Cartoons"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "Musique à la carte",
              "en": "Music by Request"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Dossiers ouverts",
              "en": "Open Cases"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Culture express",
              "en": "Culture Express"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Atelier des images",
              "en": "Image Workshop"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "La grande époque",
              "en": "The Grand Era"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Le salon du livre",
              "en": "Book Salon"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "18:00",
            "title": {
              "fr": "Le monde à table",
              "en": "The World at the Table"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "19:00",
            "title": {
              "fr": "À hauteur d’homme",
              "en": "At Human Height"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "20:30",
            "title": {
              "fr": "Documentaire du soir",
              "en": "Documentary Evening"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Concert intime",
              "en": "Intimate Concert"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Fréquence nocturne",
              "en": "Night Frequency"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          }
        ]
      }
    ]
  },
  {
    "kind": "schedule",
    "date": "19/10/2029",
    "day": {
      "fr": "Vendredi",
      "en": "Friday"
    },
    "title": {
      "fr": "Les programmes",
      "en": "TV listings"
    },
    "lead": {
      "fr": "La grille du jour",
      "en": "Today's TV guide"
    },
    "copy": {
      "fr": "Programmes de minuit à 23 h 59.",
      "en": "TV listings from midnight to 23:59."
    },
    "art": "news",
    "channels": [
      {
        "name": {
          "fr": "CANAL 1",
          "en": "CHANNEL 1"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Histoires de nuit",
              "en": "Night Stories"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Écran libre",
              "en": "Open Screen"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Les routes du monde",
              "en": "Roads of the World"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "Premiers regards",
              "en": "First Glimpses"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Bonjour Paris",
              "en": "Good Morning Paris"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Les petits explorateurs",
              "en": "Little Explorers"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "La maison des idées",
              "en": "House of Ideas"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Le jeu des voisins",
              "en": "The Neighbours' Game"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Journal de midi",
              "en": "Midday News"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Un jour, une ville",
              "en": "One Day, One City"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Les cœurs d’argile",
              "en": "Hearts of Clay"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Au fil du temps",
              "en": "Through Time"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "18:00",
            "title": {
              "fr": "Journal régional",
              "en": "Regional News"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "19:00",
            "title": {
              "fr": "Regards Croisés",
              "en": "Crossed Views"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "20:30",
            "title": {
              "fr": "Le Grand Jeu",
              "en": "The Big Game"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Grand écran",
              "en": "Big Screen"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Le débat tardif",
              "en": "The Late Debate"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          }
        ]
      },
      {
        "name": {
          "fr": "CANAL 2",
          "en": "CHANNEL 2"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Musique en veille",
              "en": "Music on Standby"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Lectures à voix basse",
              "en": "Soft-Spoken Readings"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Planète discrète",
              "en": "Quiet Planet"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "L’heure bleue",
              "en": "The Blue Hour"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Matin pratique",
              "en": "Practical Mornings"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Carnets de cuisine",
              "en": "Kitchen Notebooks"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "Marchés et saisons",
              "en": "Markets and Seasons"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Le bureau des curiosités",
              "en": "Curiosity Desk"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Édition de midi",
              "en": "Midday Edition"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Les recettes d’Anna",
              "en": "Anna's Recipes"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Jardins de quartier",
              "en": "Neighbourhood Gardens"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Au quotidien",
              "en": "Everyday Life"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "18:55",
            "title": {
              "fr": "Météo Paris",
              "en": "Paris Weather"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "19:10",
            "title": {
              "fr": "Cuisine simple",
              "en": "Simple Cooking"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "19:45",
            "title": {
              "fr": "Ligne de nuit",
              "en": "Night Line"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "21:05",
            "title": {
              "fr": "Chroniques de la scène",
              "en": "Stage Chronicles"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Les heures calmes",
              "en": "Quiet Hours"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          }
        ]
      }
    ]
  },
  {
    "kind": "schedule",
    "date": "19/10/2029",
    "day": {
      "fr": "Vendredi",
      "en": "Friday"
    },
    "title": {
      "fr": "La suite des programmes",
      "en": "TV listings"
    },
    "lead": {
      "fr": "La grille du jour",
      "en": "Today's TV guide"
    },
    "copy": {
      "fr": "Programmes de minuit à 23 h 59.",
      "en": "TV listings from midnight to 23:59."
    },
    "art": "news",
    "channels": [
      {
        "name": {
          "fr": "CANAL 3",
          "en": "CHANNEL 3"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Ciné de minuit",
              "en": "Midnight Cinema"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Archives vivantes",
              "en": "Living Archives"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Voyages immobiles",
              "en": "Armchair Journeys"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "Réveil nature",
              "en": "Nature Awakens"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Forme et santé",
              "en": "Fitness and Health"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Atelier science",
              "en": "Science Workshop"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "En famille",
              "en": "Family Time"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Le grand questionnaire",
              "en": "The Great Quiz"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "La revue des sciences",
              "en": "Science Review"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Notre planète",
              "en": "Our Planet"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Ciné jeunesse",
              "en": "Youth Cinema"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Le feuilleton du port",
              "en": "The Harbour Serial"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "18:40",
            "title": {
              "fr": "Questions de santé",
              "en": "Health Questions"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "19:20",
            "title": {
              "fr": "Ciné-club",
              "en": "Film Club"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "21:05",
            "title": {
              "fr": "Actualités du monde",
              "en": "World News"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Les nuits du cinéma",
              "en": "Nights at the Movies"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Collection patrimoine",
              "en": "Heritage Collection"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          }
        ]
      },
      {
        "name": {
          "fr": "ONDES 4",
          "en": "WAVES 4"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Les ondes silencieuses",
              "en": "Silent Airwaves"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Séries d’antan",
              "en": "Series of Yesteryear"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Histoire des villes",
              "en": "History of Cities"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "La grande traversée",
              "en": "The Great Crossing"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Premières notes",
              "en": "First Notes"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Cartoons du matin",
              "en": "Morning Cartoons"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "Musique à la carte",
              "en": "Music by Request"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Dossiers ouverts",
              "en": "Open Cases"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Culture express",
              "en": "Culture Express"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Atelier des images",
              "en": "Image Workshop"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "La grande époque",
              "en": "The Grand Era"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Le salon du livre",
              "en": "Book Salon"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "18:00",
            "title": {
              "fr": "Le monde à table",
              "en": "The World at the Table"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "19:00",
            "title": {
              "fr": "À hauteur d’homme",
              "en": "At Human Height"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "20:30",
            "title": {
              "fr": "Documentaire du soir",
              "en": "Documentary Evening"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Concert intime",
              "en": "Intimate Concert"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Fréquence nocturne",
              "en": "Night Frequency"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          }
        ]
      }
    ]
  },
  {
    "kind": "schedule",
    "date": "20/10/2029",
    "day": {
      "fr": "Samedi",
      "en": "Saturday"
    },
    "title": {
      "fr": "Les programmes",
      "en": "TV listings"
    },
    "lead": {
      "fr": "L'édition du week-end",
      "en": "Weekend edition"
    },
    "copy": {
      "fr": "Programmes de minuit à 23 h 59.",
      "en": "TV listings from midnight to 23:59."
    },
    "art": "city",
    "channels": [
      {
        "name": {
          "fr": "CANAL 1",
          "en": "CHANNEL 1"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Les marées de la nuit",
              "en": "Night Tides"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Films sans frontières",
              "en": "Films Without Borders"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Histoires en images",
              "en": "Stories in Pictures"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "Samedis matin",
              "en": "Saturday Mornings"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Les dessins du kiosque",
              "en": "Cartoons from the Kiosk"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Club jeunesse",
              "en": "Youth Club"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "Escapade en France",
              "en": "Escape to France"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "La table du week-end",
              "en": "Weekend Table"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Journal du samedi",
              "en": "Saturday News"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Le grand marché",
              "en": "The Big Market"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "La course des villages",
              "en": "Village Race"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Au théâtre",
              "en": "At the Theatre"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "18:00",
            "title": {
              "fr": "Panorama sportif",
              "en": "Sports Panorama"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "19:00",
            "title": {
              "fr": "Au cœur des familles",
              "en": "At the Heart of Families"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "20:30",
            "title": {
              "fr": "Le festival des jeux",
              "en": "Games Festival"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Cinéma du samedi",
              "en": "Saturday Night Cinema"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Nuits de fête",
              "en": "Party Nights"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          }
        ]
      },
      {
        "name": {
          "fr": "CANAL 2",
          "en": "CHANNEL 2"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Jazz de nuit",
              "en": "Night Jazz"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Carnets d'ailleurs",
              "en": "Notes from Afar"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Séries en rafale",
              "en": "Series Marathon"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "Réveil gourmand",
              "en": "A Delicious Awakening"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "La cuisine du marché",
              "en": "Market Kitchen"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Le jardin des enfants",
              "en": "Children's Garden"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "La route des saveurs",
              "en": "Flavour Trail"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Le défi des chefs",
              "en": "Chefs' Challenge"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Infos week-end",
              "en": "Weekend News"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Gourmandises",
              "en": "Sweet Treats"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Art et maison",
              "en": "Art and Home"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "La visite guidée",
              "en": "Guided Tour"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "18:55",
            "title": {
              "fr": "Météo du week-end",
              "en": "Weekend Weather"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "19:10",
            "title": {
              "fr": "Les cuisines du monde",
              "en": "World Kitchens"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "19:45",
            "title": {
              "fr": "Le dîner des étoiles",
              "en": "Dinner with the Stars"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "21:05",
            "title": {
              "fr": "Concert du samedi",
              "en": "Saturday Concert"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Nuit gourmande",
              "en": "Gourmet Night"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          }
        ]
      }
    ]
  },
  {
    "kind": "schedule",
    "date": "20/10/2029",
    "day": {
      "fr": "Samedi",
      "en": "Saturday"
    },
    "title": {
      "fr": "La suite des programmes",
      "en": "TV listings"
    },
    "lead": {
      "fr": "L'édition du week-end",
      "en": "Weekend edition"
    },
    "copy": {
      "fr": "Programmes de minuit à 23 h 59.",
      "en": "TV listings from midnight to 23:59."
    },
    "art": "city",
    "channels": [
      {
        "name": {
          "fr": "CANAL 3",
          "en": "CHANNEL 3"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Nocturne cinéma",
              "en": "Cinema Nocturne"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Les années oubliées",
              "en": "Forgotten Years"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Nature sauvage",
              "en": "Wild Nature"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "Soleil levant",
              "en": "Sunrise"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Secrets d'archives",
              "en": "Archive Secrets"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Laboratoire junior",
              "en": "Junior Laboratory"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "Dessins animés",
              "en": "Cartoons"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Explorateurs",
              "en": "Explorers"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Info Monde",
              "en": "World News"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Histoires de famille",
              "en": "Family Stories"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Les grands espaces",
              "en": "Great Wide Spaces"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Lumières sur la ville",
              "en": "City Lights"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "18:40",
            "title": {
              "fr": "Santé du samedi",
              "en": "Saturday Health"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "19:20",
            "title": {
              "fr": "Films cultes",
              "en": "Cult Films"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "21:05",
            "title": {
              "fr": "Le polar du soir",
              "en": "Evening Crime Drama"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Documentaires inédits",
              "en": "New Documentaries"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Écran libre",
              "en": "Open Screen"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          }
        ]
      },
      {
        "name": {
          "fr": "ONDES 4",
          "en": "WAVES 4"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Concert de nuit",
              "en": "Night Concert"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Théâtre à la radio",
              "en": "Radio Theatre"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Les musées parlent",
              "en": "Museums Speak"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "Aube musicale",
              "en": "Musical Dawn"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Archives du rire",
              "en": "Comedy Archives"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Scène ouverte",
              "en": "Open Stage"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "Les jeunes talents",
              "en": "Young Talents"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "La grande interview",
              "en": "The Big Interview"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Culture du samedi",
              "en": "Saturday Culture"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Mélodies en liberté",
              "en": "Melodies Unbound"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Les métiers d'art",
              "en": "Craftsmanship"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Voyage en images",
              "en": "Travel in Pictures"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "18:00",
            "title": {
              "fr": "Actualités culturelles",
              "en": "Cultural News"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "19:00",
            "title": {
              "fr": "Magazine des arts",
              "en": "Arts Magazine"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "20:30",
            "title": {
              "fr": "La nuit des étoiles",
              "en": "Night of Stars"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Cabaret du soir",
              "en": "Evening Cabaret"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Dernière séance",
              "en": "Final Screening"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          }
        ]
      }
    ]
  },
  {
    "kind": "schedule",
    "date": "21/10/2029",
    "day": {
      "fr": "Dimanche",
      "en": "Sunday"
    },
    "title": {
      "fr": "Les programmes",
      "en": "TV listings"
    },
    "lead": {
      "fr": "L'édition du week-end",
      "en": "Weekend edition"
    },
    "copy": {
      "fr": "Programmes de minuit à 23 h 59.",
      "en": "TV listings from midnight to 23:59."
    },
    "art": "kids",
    "channels": [
      {
        "name": {
          "fr": "CANAL 1",
          "en": "CHANNEL 1"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Le cinéma après minuit",
              "en": "Cinema After Midnight"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "La nuit raconte",
              "en": "Nighttime Stories"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Récits du passé",
              "en": "Tales from the Past"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "Aube du dimanche",
              "en": "Sunday Dawn"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Le jardin animé",
              "en": "The Animated Garden"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Petits mondes",
              "en": "Little Worlds"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "Les chemins de France",
              "en": "Paths Across France"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "La maison du dimanche",
              "en": "Sunday Home"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Journal de midi",
              "en": "Midday News"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Portraits de quartier",
              "en": "Neighbourhood Portraits"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "La vie sauvage",
              "en": "Wild Life"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "La balade des villes",
              "en": "City Walks"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "18:00",
            "title": {
              "fr": "Édition du dimanche",
              "en": "Sunday Edition"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "19:00",
            "title": {
              "fr": "Une semaine en images",
              "en": "The Week in Pictures"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "20:30",
            "title": {
              "fr": "Le grand film familial",
              "en": "Family Feature Film"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Dimanche spectacle",
              "en": "Sunday Show"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Regards de minuit",
              "en": "Midnight Glances"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          }
        ]
      },
      {
        "name": {
          "fr": "CANAL 2",
          "en": "CHANNEL 2"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Musiques tranquilles",
              "en": "Quiet Music"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Saveurs du monde",
              "en": "World Flavours"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "À table autrefois",
              "en": "Dining in the Past"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "Premières recettes",
              "en": "First Recipes"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Dimanche gourmand",
              "en": "Sunday Gourmet"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Les chefs en herbe",
              "en": "Junior Chefs"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "Balades culinaires",
              "en": "Culinary Walks"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Le brunch des voisins",
              "en": "Neighbourhood Brunch"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Infos du dimanche",
              "en": "Sunday News"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Cuisine de famille",
              "en": "Family Cooking"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Gastronomie locale",
              "en": "Local Gastronomy"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Le marché des saveurs",
              "en": "Flavour Market"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "18:55",
            "title": {
              "fr": "Météo et jardins",
              "en": "Weather and Gardens"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "19:10",
            "title": {
              "fr": "Délices du dimanche",
              "en": "Sunday Delights"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "19:45",
            "title": {
              "fr": "Le banquet",
              "en": "The Banquet"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "21:05",
            "title": {
              "fr": "Musique & cuisine",
              "en": "Music and Food"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Le dernier service",
              "en": "Last Service"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          }
        ]
      }
    ]
  },
  {
    "kind": "schedule",
    "date": "21/10/2029",
    "day": {
      "fr": "Dimanche",
      "en": "Sunday"
    },
    "title": {
      "fr": "La suite des programmes",
      "en": "TV listings"
    },
    "lead": {
      "fr": "L'édition du week-end",
      "en": "Weekend edition"
    },
    "copy": {
      "fr": "Programmes de minuit à 23 h 59.",
      "en": "TV listings from midnight to 23:59."
    },
    "art": "kids",
    "channels": [
      {
        "name": {
          "fr": "CANAL 3",
          "en": "CHANNEL 3"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Cinéma du silence",
              "en": "Silent Cinema"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Horizons",
              "en": "Horizons"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Récits documentaires",
              "en": "Documentary Stories"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "Nature en éveil",
              "en": "Nature Awakens"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Histoires d'animaux",
              "en": "Animal Stories"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Planète enfants",
              "en": "Planet Kids"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "Le monde en couleurs",
              "en": "World in Colour"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "Voyageons ensemble",
              "en": "Let's Travel"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Édition mondiale",
              "en": "World Edition"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "La grande découverte",
              "en": "The Great Discovery"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Secrets du vivant",
              "en": "Secrets of Life"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Science du dimanche",
              "en": "Sunday Science"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "18:40",
            "title": {
              "fr": "Questions du monde",
              "en": "Questions of the World"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "19:20",
            "title": {
              "fr": "Ciné-club du dimanche",
              "en": "Sunday Film Club"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "21:05",
            "title": {
              "fr": "Le documentaire",
              "en": "The Documentary"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Le film du patrimoine",
              "en": "Heritage Film"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "Les nuits d'archives",
              "en": "Archive Nights"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          }
        ]
      },
      {
        "name": {
          "fr": "ONDES 4",
          "en": "WAVES 4"
        },
        "programs": [
          {
            "time": "00:00",
            "title": {
              "fr": "Rythmes nocturnes",
              "en": "Night Rhythms"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "01:30",
            "title": {
              "fr": "Le théâtre vivant",
              "en": "Living Theatre"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "03:00",
            "title": {
              "fr": "Chansons d'autrefois",
              "en": "Songs of the Past"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "05:00",
            "title": {
              "fr": "Matin des arts",
              "en": "Morning Arts"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "06:30",
            "title": {
              "fr": "Les livres du jour",
              "en": "Today's Books"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "08:00",
            "title": {
              "fr": "Culture en famille",
              "en": "Culture with Family"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "09:30",
            "title": {
              "fr": "Atelier du dimanche",
              "en": "Sunday Workshop"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "11:00",
            "title": {
              "fr": "La scène des jeunes",
              "en": "Young People's Stage"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          },
          {
            "time": "12:00",
            "title": {
              "fr": "Le monde culturel",
              "en": "Cultural World"
            },
            "genre": "culture",
            "desc": {
              "fr": "Rencontres, arts et curiosités de la semaine.",
              "en": "Interviews, arts and cultural discoveries."
            }
          },
          {
            "time": "13:30",
            "title": {
              "fr": "Rencontres d'artistes",
              "en": "Artist Encounters"
            },
            "genre": "documentary",
            "desc": {
              "fr": "Un voyage documentaire plein de découvertes.",
              "en": "A documentary journey of discovery."
            }
          },
          {
            "time": "15:00",
            "title": {
              "fr": "Musées imaginaires",
              "en": "Imaginary Museums"
            },
            "genre": "cinema",
            "desc": {
              "fr": "Une sélection de fiction et de grand cinéma.",
              "en": "A selection of fiction and classic cinema."
            }
          },
          {
            "time": "16:30",
            "title": {
              "fr": "Atelier de musique",
              "en": "Music Workshop"
            },
            "genre": "news",
            "desc": {
              "fr": "Informations locales et regards sur le quotidien.",
              "en": "Local news and everyday perspectives."
            }
          },
          {
            "time": "18:00",
            "title": {
              "fr": "Le grand entretien",
              "en": "The Big Conversation"
            },
            "genre": "series",
            "desc": {
              "fr": "Un nouvel épisode d’une fiction populaire.",
              "en": "Another episode of a popular drama."
            }
          },
          {
            "time": "19:00",
            "title": {
              "fr": "Les voix de Paris",
              "en": "Voices of Paris"
            },
            "genre": "kids",
            "desc": {
              "fr": "Un rendez-vous animé pour les plus jeunes.",
              "en": "Animated stories for young audiences."
            }
          },
          {
            "time": "20:30",
            "title": {
              "fr": "Concert symphonique",
              "en": "Symphony Concert"
            },
            "genre": "food",
            "desc": {
              "fr": "Recettes, savoir-faire et rencontres à table.",
              "en": "Food, cooking tips and shared stories."
            }
          },
          {
            "time": "22:30",
            "title": {
              "fr": "Contes et légendes",
              "en": "Tales and Legends"
            },
            "genre": "games",
            "desc": {
              "fr": "Des candidats, des questions et des surprises.",
              "en": "Contestants, challenges and surprises."
            }
          },
          {
            "time": "23:30",
            "title": {
              "fr": "La nuit des poètes",
              "en": "Night of the Poets"
            },
            "genre": "music",
            "desc": {
              "fr": "Musique, artistes et moments de scène.",
              "en": "Music, performers and live moments."
            }
          }
        ]
      }
    ]
  },
  {
    "kind": "back",
    "date": "15–21 OCTOBRE 2029",
    "title": {
      "fr": "Le courrier des lecteurs",
      "en": "Readers’ letters"
    },
    "lead": {
      "fr": "Merci à nos lecteurs fidèles",
      "en": "Thank you to our loyal readers"
    },
    "copy": {
      "fr": "MINITELLE 30 — Toute votre maison, simplement. Image nette, veille intelligente. Disponible chez Électro-Saules.\n\nPARIS-NORD FIBRE — Installation gratuite jusqu’au 31 octobre. Techniciens agréés et carte officielle de maintenance.\n\nCe numéro a été archivé par Marianne Dumas pour M. André Vasseur, bénéficiaire du service d’aide à domicile A-17.",
      "en": "MINITELLE 30 — Your whole home, made simple. Crisp picture and intelligent standby. Available at Electro-Saules.\n\nPARIS-NORTH FIBRE — Free installation until 31 October. Approved technicians and official maintenance card.\n\nThis issue was archived by Marianne Dumas for Mr André Vasseur, beneficiary of A-17 home-care services."
    },
    "art": "cat-tv"
  }
];

export const emblemTarget = ["branch", "star", "tower", "wave", "eye", "hex"];

export const videoArchive = [
  { id:"street-1815", date:"18/10/2029", start:"18:54", label:bilingual("Rue des Saules — avant l’arrivée","Rue des Saules — before arrival"), relevant:false },
  { id:"andre-1912", date:"18/10/2029", start:"19:12", label:bilingual("Maison Vasseur — entrée","Vasseur residence — entrance"), relevant:true },
  { id:"street-2030", date:"18/10/2029", start:"20:30", label:bilingual("Rue des Saules — flux incomplet","Rue des Saules — incomplete feed"), relevant:false }
];

export const reportFacts = [
  { id:"marianne-ai", weight:8, terms:["marianne est une ia","marianne est artificielle","marianne est un robot","marianne is an ai","marianne is artificial","marianne is a robot"] },
  { id:"andre-ai", weight:7, terms:["andre est une ia","andre est artificiel","andre est un robot","andre is an ai","andre is artificial","andre is a robot"] },
  { id:"andre-killed", weight:12, terms:["andre a tue marianne","tuee par andre","andre est responsable de la mort","andre killed marianne","killed by andre","andre caused her death"] },
  { id:"time", weight:8, terms:["19:41","19h41","19 h 41"] },
  { id:"motive", weight:8, terms:["revelation de leur nature","refuse la verite","peur de la verite","revealed their nature","rejected the truth","fear of the truth"] },
  { id:"population", weight:9, terms:["population artificielle","habitants sont des ia","quartier peuple d ia","artificial population","residents are ai","district populated by ai"] },
  { id:"experiment", weight:9, terms:["experience gouvernementale","experimentation gouvernementale","quartier experimental","government experiment","experimental district"] },
  { id:"isolation", weight:7, terms:["quarantaine","isolement","communications controlees","quarantine","isolation","communications controlled"] },
  { id:"camera", weight:8, terms:["coupure volontaire","cameras volontairement coupees","gouvernement a coupe les cameras","intentional camera cut","government cut the cameras"] },
  { id:"no-report", weight:6, terms:["aucun signalement","pas appele les autorites","deces non signale","no report","did not call authorities","death unreported","death was unreported"] },
  { id:"body", weight:6, terms:["corps dissimule","cache le corps","corps non retrouve","hid the body","body was hidden","body not found"] },
  { id:"flight", weight:6, terms:["andre a fui","andre prend la fuite","andre est en fuite","andre fled","andre escaped"] },
  { id:"uncertainty", weight:6, terms:["lieu inconnu","raison inconnue","non revele","unknown location","reason unknown","reason is unknown","not revealed"] }
];
