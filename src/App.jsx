import { useEffect, useRef, useState } from 'react'
import gta3Img from './assets/gta3.jpg'
import viceCityImg from './assets/vicecity.jpg'
import sanAndreasImg from './assets/sanandreas.jpg'

// Drapeaux SVG inline (garantit un rendu identique sur Windows, macOS et Linux)
const FlagFR = ({ className = 'w-5 h-3.5' }) => (
  <svg viewBox="0 0 3 2" className={`${className} rounded-[2px] shrink-0 shadow-sm ring-1 ring-black/10`} aria-hidden="true">
    <rect width="1" height="2" x="0" fill="#002395" />
    <rect width="1" height="2" x="1" fill="#FFFFFF" />
    <rect width="1" height="2" x="2" fill="#ED2939" />
  </svg>
)

const FlagGB = ({ className = 'w-5 h-3.5' }) => (
  <svg viewBox="0 0 60 30" className={`${className} rounded-[2px] shrink-0 shadow-sm ring-1 ring-black/10`} aria-hidden="true">
    <rect width="60" height="30" fill="#012169" />
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#FFFFFF" strokeWidth="6" />
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="3" />
    <path d="M30,0 V30 M0,15 H60" stroke="#FFFFFF" strokeWidth="10" />
    <path d="M30,0 V30 M0,15 H60" stroke="#C8102E" strokeWidth="6" />
  </svg>
)

const FlagES = ({ className = 'w-5 h-3.5' }) => (
  <svg viewBox="0 0 3 2" className={`${className} rounded-[2px] shrink-0 shadow-sm ring-1 ring-black/10`} aria-hidden="true">
    <rect width="3" height="2" fill="#AA151B" />
    <rect width="3" height="1" y="0.5" fill="#F1BF00" />
    <rect width="0.22" height="0.34" x="0.72" y="0.83" rx="0.06" fill="#AA151B" />
    <rect width="0.12" height="0.14" x="0.77" y="0.93" fill="#F1BF00" />
  </svg>
)

const languages = [
  { code: 'fr', label: 'Français', Flag: FlagFR },
  { code: 'en', label: 'English', Flag: FlagGB },
  { code: 'es', label: 'Español', Flag: FlagES },
]

// Conversion exacte 1:1 des touches PS2 vers Xbox Original et Xbox 360 (portage HD)
const ps2ToXboxOriginal = {
  L1: 'LT',
  L2: 'Blanc',
  R1: 'RT',
  R2: 'Noir',
  '✕': 'A',
  '○': 'B',
  '□': 'X',
  '△': 'Y',
}

const ps2ToXbox360 = {
  L1: 'LT',
  L2: 'LB',
  R1: 'RT',
  R2: 'RB',
  '✕': 'A',
  '○': 'B',
  '□': 'X',
  '△': 'Y',
}

const buttonTranslations = {
  en: {
    Blanc: 'White',
    Noir: 'Black',
  },
  es: {
    Blanc: 'Blanco',
    Noir: 'Negro',
  },
}

const translateButton = (btn, lang) => buttonTranslations[lang]?.[btn] ?? btn

const mapCombo = (combo, map) => combo.map((btn) => map[btn] ?? btn)

const buildPlatformCheats = (categories, map) =>
  categories.map((cat) => ({
    ...cat,
    cheats: cat.cheats.map((cheat) => ({
      ...cheat,
      combo: map ? mapCombo(cheat.combo, map) : cheat.combo,
    })),
  }))

const countCheats = (categories) =>
  categories.reduce((total, cat) => total + cat.cheats.length, 0)

const uiText = {
  fr: {
    home: 'Accueil',
    heroTitle: 'Explorez les Codes Secrets',
    heroSubtitle:
      'Combinaisons de touches exactes pour PlayStation 2, Xbox Original et Xbox 360',
    platformsLabel: 'plateformes',
    codesLabel: 'codes',
    essentialCodes: 'codes essentiels',
    backToGames: 'Retour aux jeux',
    controllerLabel: 'Manette :',
    copy: 'Copier',
    copied: 'Copié !',
    tipTitle: 'Astuce :',
    tipBodyBefore: 'Entrez les combinaisons ',
    tipBodyHighlight: 'directement en cours de partie',
    tipBodyAfter:
      ' (sans mettre en pause) avec la croix directionnelle. Évitez de sauvegarder avec des codes de piétons/émeutes actifs car certains effets deviennent permanents.',
    xbox360NoteBefore:
      "Sur Xbox 360 en rétrocompatibilité du disque Xbox Original, utilisez les codes de l'onglet ",
    xbox360NoteTab: 'Xbox Original',
    xbox360NoteAfter: ' (Blanc = LB, Noir = RB).',
    footerTitle: '🕹️ GTA Cheats Codes — Édition PlayStation 2 & Xbox',
    footerHint: 'Cliquez sur un code pour copier la combinaison',
    languageLabel: 'Langue',
    switchToLight: 'Passer en mode clair',
    switchToDark: 'Passer en mode sombre',
  },
  en: {
    home: 'Home',
    heroTitle: 'Explore Secret Cheat Codes',
    heroSubtitle:
      'Exact button combinations for PlayStation 2, Original Xbox, and Xbox 360',
    platformsLabel: 'platforms',
    codesLabel: 'codes',
    essentialCodes: 'essential codes',
    backToGames: 'Back to games',
    controllerLabel: 'Controller:',
    copy: 'Copy',
    copied: 'Copied!',
    tipTitle: 'Tip:',
    tipBodyBefore: 'Enter button combos ',
    tipBodyHighlight: 'directly during gameplay',
    tipBodyAfter:
      ' (without pausing) using the D-pad. Avoid saving your game with pedestrian/riot cheats active, as some effects become permanent.',
    xbox360NoteBefore:
      'When playing the Original Xbox disc on Xbox 360 via backward compatibility, use the ',
    xbox360NoteTab: 'Original Xbox',
    xbox360NoteAfter: ' tab codes (White = LB, Black = RB).',
    footerTitle: '🕹️ GTA Cheats Codes — PlayStation 2 & Xbox Edition',
    footerHint: 'Click any code card to copy the button combination',
    languageLabel: 'Language',
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
  },
  es: {
    home: 'Inicio',
    heroTitle: 'Explora los Códigos Secretos',
    heroSubtitle:
      'Combinaciones de botones exactas para PlayStation 2, Xbox Original y Xbox 360',
    platformsLabel: 'plataformas',
    codesLabel: 'trucos',
    essentialCodes: 'trucos esenciales',
    backToGames: 'Volver a los juegos',
    controllerLabel: 'Mando:',
    copy: 'Copiar',
    copied: '¡Copiado!',
    tipTitle: 'Consejo:',
    tipBodyBefore: 'Introduce las combinaciones ',
    tipBodyHighlight: 'directamente durante la partida',
    tipBodyAfter:
      ' (sin pausar) usando la cruceta direccional. Evita guardar la partida con trucos de peatones/disturbios activos, ya que algunos efectos son permanentes.',
    xbox360NoteBefore:
      'Al jugar al disco de Xbox Original en Xbox 360 mediante retrocompatibilidad, usa los trucos de la pestaña ',
    xbox360NoteTab: 'Xbox Original',
    xbox360NoteAfter: ' (Blanco = LB, Negro = RB).',
    footerTitle: '🕹️ GTA Cheats Codes — Edición PlayStation 2 & Xbox',
    footerHint: 'Haz clic en un truco para copiar la combinación',
    languageLabel: 'Idioma',
    switchToLight: 'Cambiar a modo claro',
    switchToDark: 'Cambiar a modo oscuro',
  },
}

// Codes sources PS2 vérifiés (mappés vers Xbox Original et Xbox 360)
const gta3Categories = [
  {
    name: { fr: 'Joueur & Armes', en: 'Player & Weapons', es: 'Jugador y Armas' },
    cheats: [
      {
        effect: {
          fr: 'Santé max (+ répare le véhicule)',
          en: 'Full Health (+ repair vehicle)',
          es: 'Salud al máximo (+ repara el vehículo)',
        },
        combo: ['R2', 'R2', 'L1', 'R1', '←', '↓', '→', '↑', '←', '↓', '→', '↑'],
      },
      {
        effect: { fr: 'Armure max', en: 'Full Armor', es: 'Armadura al máximo' },
        combo: ['R2', 'R2', 'L1', 'L2', '←', '↓', '→', '↑', '←', '↓', '→', '↑'],
      },
      {
        effect: { fr: 'Toutes les armes', en: 'All Weapons', es: 'Todas las armas' },
        combo: ['R2', 'R2', 'L1', 'R2', '←', '↓', '→', '↑', '←', '↓', '→', '↑'],
      },
      {
        effect: { fr: 'Obtenir 250 000 $', en: 'Get $250,000', es: 'Conseguir 250.000 $' },
        combo: ['R2', 'R2', 'L1', 'L1', '←', '↓', '→', '↑', '←', '↓', '→', '↑'],
      },
    ],
  },
  {
    name: { fr: 'Police', en: 'Wanted Level', es: 'Nivel de búsqueda' },
    cheats: [
      {
        effect: {
          fr: "Annuler l'indice de recherche",
          en: 'Lower / Clear Wanted Level',
          es: 'Eliminar nivel de búsqueda',
        },
        combo: ['R2', 'R2', 'L1', 'R2', '↑', '↓', '↑', '↓', '↑', '↓'],
      },
      {
        effect: {
          fr: "Augmenter l'indice de recherche (+2★)",
          en: 'Raise Wanted Level (+2★)',
          es: 'Aumentar nivel de búsqueda (+2★)',
        },
        combo: ['R2', 'R2', 'L1', 'R2', '←', '→', '←', '→', '←', '→'],
      },
    ],
  },
  {
    name: { fr: 'Véhicules', en: 'Vehicles', es: 'Vehículos' },
    cheats: [
      {
        effect: {
          fr: 'Faire apparaître un Tank (Rhino)',
          en: 'Spawn Rhino Tank',
          es: 'Generar tanque (Rhino)',
        },
        combo: ['○', '○', '○', '○', '○', '○', 'R1', 'L2', 'L1', '△', '○', '△'],
      },
      {
        effect: {
          fr: 'Détruire toutes les voitures',
          en: 'Destroy All Cars',
          es: 'Destruir todos los coches',
        },
        combo: ['L2', 'R2', 'L1', 'R1', 'L2', 'R2', '△', '□', '○', '△', 'L2', 'L1'],
      },
      {
        effect: { fr: 'Voitures volantes', en: 'Flying Cars', es: 'Coches voladores' },
        combo: ['→', 'R2', '○', 'R1', 'L2', '↓', 'L1', 'R1'],
      },
      {
        effect: {
          fr: 'Conduite parfaite (saut avec klaxon)',
          en: 'Improved Handling (hop with horn)',
          es: 'Conducción perfecta (saltar con claxon)',
        },
        combo: ['R1', 'L1', 'R2', 'L1', '←', 'R1', 'R1', '△'],
      },
      {
        effect: { fr: 'Voitures invisibles', en: 'Invisible Cars', es: 'Coches invisibles' },
        combo: ['L1', 'L1', '□', 'R2', '△', 'L1', '△'],
      },
    ],
  },
  {
    name: {
      fr: 'Piétons & Gameplay',
      en: 'Pedestrians & Gameplay',
      es: 'Peatones y jugabilidad',
    },
    cheats: [
      {
        effect: {
          fr: 'Émeute des piétons (irréversible si sauvegardé)',
          en: 'Pedestrians Riot (permanent if saved)',
          es: 'Disturbios de peatones (permanente si guardas)',
        },
        combo: ['↓', '↑', '←', '↑', '✕', 'R1', 'R2', 'L2', 'L1'],
      },
      {
        effect: {
          fr: 'Piétons hostiles (irréversible si sauvegardé)',
          en: 'Pedestrians Attack You (permanent if saved)',
          es: 'Peatones hostiles (permanente si guardas)',
        },
        combo: ['↓', '↑', '←', '↑', '✕', 'R1', 'R2', 'L1', 'L2'],
      },
      {
        effect: { fr: 'Piétons armés', en: 'Pedestrians Have Weapons', es: 'Peatones armados' },
        combo: ['R2', 'R1', '△', '✕', 'L2', 'L1', '↑', '↓'],
      },
      {
        effect: { fr: 'Jeu accéléré', en: 'Fast Gameplay', es: 'Juego rápido' },
        combo: ['△', '↑', '→', '↓', '□', 'L1', 'L2'],
      },
      {
        effect: { fr: 'Jeu au ralenti', en: 'Slow Motion', es: 'Cámara lenta' },
        combo: ['△', '↑', '→', '↓', '□', 'R1', 'R2'],
      },
    ],
  },
  {
    name: { fr: 'Météo', en: 'Weather', es: 'Clima' },
    cheats: [
      {
        effect: { fr: 'Temps ensoleillé', en: 'Clear / Sunny Weather', es: 'Clima soleado' },
        combo: ['L1', 'L2', 'R1', 'R2', 'R2', 'R1', 'L2', '△'],
      },
      {
        effect: { fr: 'Temps nuageux', en: 'Cloudy Weather', es: 'Clima nublado' },
        combo: ['L1', 'L2', 'R1', 'R2', 'R2', 'R1', 'L2', '□'],
      },
      {
        effect: { fr: 'Pluie', en: 'Rainy Weather', es: 'Lluvia' },
        combo: ['L1', 'L2', 'R1', 'R2', 'R2', 'R1', 'L2', '○'],
      },
      {
        effect: { fr: 'Brouillard', en: 'Foggy Weather', es: 'Niebla' },
        combo: ['L1', 'L2', 'R1', 'R2', 'R2', 'R1', 'L2', '✕'],
      },
    ],
  },
]

const viceCityCategories = [
  {
    name: { fr: 'Joueur & Armes', en: 'Player & Weapons', es: 'Jugador y Armas' },
    cheats: [
      {
        effect: { fr: 'Santé max', en: 'Full Health', es: 'Salud al máximo' },
        combo: ['R1', 'R2', 'L1', '○', '←', '↓', '→', '↑', '←', '↓', '→', '↑'],
      },
      {
        effect: { fr: 'Armure max', en: 'Full Armor', es: 'Armadura al máximo' },
        combo: ['R1', 'R2', 'L1', '✕', '←', '↓', '→', '↑', '←', '↓', '→', '↑'],
      },
      {
        effect: {
          fr: "Pack d'armes 1 (armes légères)",
          en: "Weapon Set 1 (Thug's Tools)",
          es: 'Pack de armas 1 (armas ligeras)',
        },
        combo: ['R1', 'R2', 'L1', 'R2', '←', '↓', '→', '↑', '←', '↓', '→', '↑'],
      },
      {
        effect: {
          fr: "Pack d'armes 2 (armes professionnelles)",
          en: 'Weapon Set 2 (Professional Tools)',
          es: 'Pack de armas 2 (armas profesionales)',
        },
        combo: ['R1', 'R2', 'L1', 'R2', '←', '↓', '→', '↑', '←', '↓', '↓', '←'],
      },
      {
        effect: {
          fr: "Pack d'armes 3 (armes lourdes)",
          en: "Weapon Set 3 (Nutter's Tools)",
          es: 'Pack de armas 3 (armas pesadas)',
        },
        combo: ['R1', 'R2', 'L1', 'R2', '←', '↓', '→', '↑', '←', '↓', '↓', '↓'],
      },
      {
        effect: { fr: 'Se suicider', en: 'Commit Suicide', es: 'Suicidarse' },
        combo: ['→', 'L2', '↓', 'R1', '←', '←', 'R1', 'L1', 'L2', 'L1'],
      },
    ],
  },
  {
    name: { fr: 'Police', en: 'Wanted Level', es: 'Nivel de búsqueda' },
    cheats: [
      {
        effect: {
          fr: "Baisser l'indice de recherche",
          en: 'Lower Wanted Level',
          es: 'Reducir nivel de búsqueda',
        },
        combo: ['R1', 'R1', '○', 'R2', '↑', '↓', '↑', '↓', '↑', '↓'],
      },
      {
        effect: {
          fr: "Augmenter l'indice de recherche (+2★)",
          en: 'Raise Wanted Level (+2★)',
          es: 'Aumentar nivel de búsqueda (+2★)',
        },
        combo: ['R1', 'R1', '○', 'R2', '←', '→', '←', '→', '←', '→'],
      },
    ],
  },
  {
    name: { fr: 'Véhicules', en: 'Vehicles', es: 'Vehículos' },
    cheats: [
      {
        effect: { fr: 'Tank Rhino', en: 'Spawn Rhino Tank', es: 'Tanque Rhino' },
        combo: ['○', '○', 'L1', '○', '○', '○', 'L1', 'L2', 'R1', '△', '○', '△'],
      },
      {
        effect: { fr: 'Hotring Racer 1', en: 'Spawn Hotring Racer 1', es: 'Generar Hotring Racer 1' },
        combo: ['R1', '○', 'R2', '→', 'L1', 'L2', '✕', '✕', '□', 'R1'],
      },
      {
        effect: { fr: 'Hotring Racer 2', en: 'Spawn Hotring Racer 2', es: 'Generar Hotring Racer 2' },
        combo: ['R2', 'L1', '○', '→', 'L1', 'R1', '→', '↑', '○', 'R2'],
      },
      {
        effect: { fr: 'Bloodring Banger', en: 'Spawn Bloodring Banger', es: 'Generar Bloodring Banger' },
        combo: ['↑', '→', '→', 'L1', '→', '↑', '□', 'L2'],
      },
      {
        effect: { fr: 'Sabre Turbo', en: 'Spawn Sabre Turbo', es: 'Generar Sabre Turbo' },
        combo: ['→', 'L2', '↓', 'L2', 'L2', '✕', 'R1', 'L1', '○', '←'],
      },
      {
        effect: { fr: 'Limousine Love Fist', en: 'Spawn Love Fist Limo', es: 'Limusina Love Fist' },
        combo: ['R2', '↑', 'L2', '←', '←', 'R1', 'L1', '○', '→'],
      },
      {
        effect: {
          fr: 'Trashmaster (camion poubelle)',
          en: 'Spawn Trashmaster',
          es: 'Trashmaster (camión de basura)',
        },
        combo: ['○', 'R1', '○', 'R1', '←', '←', 'R1', 'L1', '○', '→'],
      },
      {
        effect: {
          fr: 'Caddie (voiturette de golf)',
          en: 'Spawn Caddy (Golf Cart)',
          es: 'Caddy (carrito de golf)',
        },
        combo: ['○', 'L1', '↑', 'R1', 'L2', '✕', 'R1', 'L1', '○', '✕'],
      },
      {
        effect: { fr: 'Détruire toutes les voitures', en: 'Destroy All Cars', es: 'Destruir todos los coches' },
        combo: ['R2', 'L2', 'R1', 'L1', 'L2', 'R2', '□', '△', '○', '△', 'L2', 'L1'],
      },
      {
        effect: { fr: 'Voitures volantes', en: 'Flying Cars', es: 'Coches voladores' },
        combo: ['→', 'R2', '○', 'R1', 'L2', '↓', 'L1', 'R1'],
      },
      {
        effect: { fr: "Conduire sur l'eau", en: 'Drive on Water', es: 'Conducir sobre el agua' },
        combo: ['→', 'R2', '○', 'R1', 'L2', '□', 'R1', 'R2'],
      },
      {
        effect: { fr: 'Conducteurs agressifs', en: 'Aggressive Drivers', es: 'Conductores agresivos' },
        combo: ['R2', '○', 'R1', 'L2', '←', 'R1', 'L1', 'R2', 'L2'],
      },
      {
        effect: { fr: 'Trafic noir', en: 'Black Traffic', es: 'Tráfico negro' },
        combo: ['○', 'L2', '↑', 'R1', '←', '✕', 'R1', 'L1', '←', '○'],
      },
      {
        effect: { fr: 'Trafic rose', en: 'Pink Traffic', es: 'Tráfico rosa' },
        combo: ['○', 'L1', '↓', 'L2', '←', '✕', 'R1', 'L1', '→', '○'],
      },
    ],
  },
  {
    name: { fr: 'Monde & Météo', en: 'World & Weather', es: 'Mundo y Clima' },
    cheats: [
      {
        effect: { fr: 'Jeu accéléré', en: 'Fast Gameplay', es: 'Juego rápido' },
        combo: ['△', '↑', '→', '↓', 'L2', 'L1', '□'],
      },
      {
        effect: { fr: 'Jeu au ralenti', en: 'Slow Motion', es: 'Cámara lenta' },
        combo: ['△', '↑', '→', '↓', '□', 'R2', 'R1'],
      },
      {
        effect: { fr: 'Horloge accélérée', en: 'Speed Up Clock', es: 'Reloj acelerado' },
        combo: ['○', '○', 'L1', '□', 'L1', '□', '□', '□', 'L1', '△', '○', '△'],
      },
      {
        effect: { fr: 'Temps ensoleillé', en: 'Sunny Weather', es: 'Clima soleado' },
        combo: ['R2', '✕', 'L1', 'L1', 'L2', 'L2', 'L2', '↓'],
      },
    ],
  },
]

const sanAndreasCategories = [
  {
    name: { fr: 'Joueur & Armes', en: 'Player & Weapons', es: 'Jugador y Armas' },
    cheats: [
      {
        effect: {
          fr: 'Santé max, armure max & 250 000 $',
          en: 'Health, Armor & $250,000',
          es: 'Salud, armadura y 250.000 $',
        },
        combo: ['R1', 'R2', 'L1', '✕', '←', '↓', '→', '↑', '←', '↓', '→', '↑'],
      },
      {
        effect: {
          fr: 'Santé infinie (balles et feu)',
          en: 'Infinite Health (bullets & fire)',
          es: 'Salud infinita (balas y fuego)',
        },
        combo: ['↓', '✕', '→', '←', '→', 'R1', '→', '↓', '↑', '△'],
      },
      {
        effect: { fr: 'Munitions infinies', en: 'Infinite Ammo', es: 'Munición infinita' },
        combo: ['L1', 'R1', '□', 'R1', '←', 'R2', 'R1', '←', '□', '↓', 'L1', 'L1'],
      },
      {
        effect: {
          fr: "Pack d'armes 1 (voyou)",
          en: "Weapon Set 1 (Thug's Tools)",
          es: 'Pack de armas 1 (matón)',
        },
        combo: ['R1', 'R2', 'L1', 'R2', '←', '↓', '→', '↑', '←', '↓', '→', '↑'],
      },
      {
        effect: {
          fr: "Pack d'armes 2 (professionnel)",
          en: 'Weapon Set 2 (Professional Tools)',
          es: 'Pack de armas 2 (profesional)',
        },
        combo: ['R1', 'R2', 'L1', 'R2', '←', '↓', '→', '↑', '←', '↓', '↓', '←'],
      },
      {
        effect: {
          fr: "Pack d'armes 3 (armes lourdes)",
          en: "Weapon Set 3 (Nutter's Tools)",
          es: 'Pack de armas 3 (armas pesadas)',
        },
        combo: ['R1', 'R2', 'L1', 'R2', '←', '↓', '→', '↑', '←', '↓', '↓', '↓'],
      },
      {
        effect: { fr: 'Muscles au maximum', en: 'Max Muscle', es: 'Músculos al máximo' },
        combo: ['△', '↑', '↑', '←', '→', '□', '○', '←'],
      },
      {
        effect: { fr: 'Respect au maximum', en: 'Max Respect', es: 'Respeto al máximo' },
        combo: ['L1', 'R1', '△', '↓', 'R2', '✕', 'L1', '↑', 'L2', 'L2', 'L1', 'L1'],
      },
      {
        effect: { fr: 'Ne jamais avoir faim', en: 'Never Get Hungry', es: 'Nunca tener hambre' },
        combo: ['□', 'L2', 'R1', '△', '↑', '□', 'L2', '↑', '✕'],
      },
    ],
  },
  {
    name: { fr: 'Police', en: 'Wanted Level', es: 'Nivel de búsqueda' },
    cheats: [
      {
        effect: {
          fr: "Annuler l'indice de recherche",
          en: 'Clear Wanted Level',
          es: 'Eliminar nivel de búsqueda',
        },
        combo: ['R1', 'R1', '○', 'R2', '↑', '↓', '↑', '↓', '↑', '↓'],
      },
      {
        effect: {
          fr: "Augmenter l'indice de recherche (+2★)",
          en: 'Raise Wanted Level (+2★)',
          es: 'Aumentar nivel de búsqueda (+2★)',
        },
        combo: ['R1', 'R1', '○', 'R2', '←', '→', '←', '→', '←', '→'],
      },
    ],
  },
  {
    name: { fr: 'Véhicules & Équipements', en: 'Vehicles & Gear', es: 'Vehículos y equipo' },
    cheats: [
      {
        effect: { fr: 'Jetpack', en: 'Spawn Jetpack', es: 'Conseguir Jetpack' },
        combo: ['L1', 'L2', 'R1', 'R2', '↑', '↓', '←', '→', 'L1', 'L2', 'R1', 'R2', '↑', '↓', '←', '→'],
      },
      {
        effect: { fr: 'Parachute', en: 'Spawn Parachute', es: 'Conseguir paracaídas' },
        combo: ['←', '→', 'L1', 'L2', 'R1', 'R2', 'R2', '↑', '↓', '→', 'L1'],
      },
      {
        effect: { fr: 'Tank Rhino', en: 'Spawn Rhino Tank', es: 'Tanque Rhino' },
        combo: ['○', '○', 'L1', '○', '○', '○', 'L1', 'L2', 'R1', '△', '○', '△'],
      },
      {
        effect: {
          fr: 'Hydra (avion de chasse)',
          en: 'Spawn Hydra (Fighter Jet)',
          es: 'Hydra (caza de combate)',
        },
        combo: ['△', '△', '□', '○', '✕', 'L1', 'L1', '↓', '↑'],
      },
      {
        effect: {
          fr: "Hunter (hélico d'attaque)",
          en: 'Spawn Hunter (Attack Helicopter)',
          es: 'Hunter (helicóptero de ataque)',
        },
        combo: ['○', '✕', 'L1', '○', '○', 'L1', '○', 'R1', 'R2', 'L2', 'L1', 'L1'],
      },
      {
        effect: { fr: 'Avion de voltige', en: 'Spawn Stunt Plane', es: 'Avión de acrobacias' },
        combo: ['○', '↑', 'L1', 'L2', '↓', 'R1', 'L1', 'L1', '←', '←', '✕', '△'],
      },
      {
        effect: { fr: 'Monster Truck', en: 'Spawn Monster Truck', es: 'Monster Truck' },
        combo: ['→', '↑', 'R1', 'R1', 'R1', '↓', '△', '△', '✕', '○', 'L1', 'L1'],
      },
      {
        effect: { fr: 'Voitures volantes', en: 'Flying Cars', es: 'Coches voladores' },
        combo: ['□', '↓', 'L2', '↑', 'L1', '○', '↑', '✕', '←'],
      },
      {
        effect: { fr: "Conduire sur l'eau", en: 'Drive on Water', es: 'Conducir sobre el agua' },
        combo: ['→', 'R2', '○', 'R1', 'L2', '□', 'R1', 'R2'],
      },
      {
        effect: {
          fr: 'Nitro sur toutes les voitures',
          en: 'All Cars Have Nitro',
          es: 'Nitro en todos los coches',
        },
        combo: ['←', '△', 'R1', 'L1', '↑', '□', '△', '↓', '○', 'L2', 'L1', 'L1'],
      },
    ],
  },
  {
    name: { fr: 'Monde, Chaos & Météo', en: 'World, Chaos & Weather', es: 'Mundo, Caos y Clima' },
    cheats: [
      {
        effect: { fr: 'Mode Chaos / Émeute', en: 'Chaos / Riot Mode', es: 'Modo caos / disturbios' },
        combo: ['L2', '→', 'L1', '△', '→', '→', 'R1', 'L1', '→', 'L1', 'L1', 'L1'],
      },
      {
        effect: { fr: 'Conducteurs agressifs', en: 'Aggressive Drivers', es: 'Conductores agresivos' },
        combo: ['R2', '○', 'R1', 'L2', '←', 'R1', 'L1', 'R2', 'L2'],
      },
      {
        effect: { fr: 'Trafic noir', en: 'Black Traffic', es: 'Tráfico negro' },
        combo: ['○', 'L2', '↑', 'R1', '←', '✕', 'R1', 'L1', '←', '○'],
      },
      {
        effect: { fr: 'Trafic rose', en: 'Pink Traffic', es: 'Tráfico rosa' },
        combo: ['○', 'L1', '↓', 'L2', '←', '✕', 'R1', 'L1', '→', '○'],
      },
      {
        effect: { fr: 'Tempête / Orage', en: 'Stormy Weather', es: 'Tormenta' },
        combo: ['R2', '✕', 'L1', 'L1', 'L2', 'L2', 'L2', '○'],
      },
      {
        effect: { fr: 'Tempête de sable', en: 'Sandstorm', es: 'Tormenta de arena' },
        combo: ['↑', '↓', 'L1', 'L1', 'L2', 'L2', 'L1', 'L2', 'R1', 'R2'],
      },
    ],
  },
]

const ps2Hint = {
  fr: 'En jeu • L1/L2/R1/R2 + ✕ ○ □ △ + croix directionnelle',
  en: 'In-game • L1/L2/R1/R2 + ✕ ○ □ △ + D-pad',
  es: 'En partida • L1/L2/R1/R2 + ✕ ○ □ △ + cruceta direccional',
}

const xboxOrigHint = {
  fr: 'En jeu • LT/RT/Blanc/Noir + A B X Y + croix directionnelle',
  en: 'In-game • LT/RT/White/Black + A B X Y + D-pad',
  es: 'En partida • LT/RT/Blanco/Negro + A B X Y + cruceta direccional',
}

const xbox360Hint = {
  fr: 'En jeu • LT/LB/RT/RB + A B X Y + croix directionnelle',
  en: 'In-game • LT/LB/RT/RB + A B X Y + D-pad',
  es: 'En partida • LT/LB/RT/RB + A B X Y + cruceta direccional',
}

const gameData = {
  gta3: {
    name: 'Grand Theft Auto III',
    image: gta3Img,
    platforms: [
      {
        id: 'ps2',
        name: { fr: 'PlayStation 2', en: 'PlayStation 2', es: 'PlayStation 2' },
        year: '2001',
        type: 'ps',
        controllerHint: ps2Hint,
        categories: buildPlatformCheats(gta3Categories, null),
      },
      {
        id: 'xbox',
        name: { fr: 'Xbox Original', en: 'Original Xbox', es: 'Xbox Original' },
        year: '2003',
        type: 'xbox',
        controllerHint: xboxOrigHint,
        categories: buildPlatformCheats(gta3Categories, ps2ToXboxOriginal),
      },
    ],
  },
  vicecity: {
    name: 'Grand Theft Auto: Vice City',
    image: viceCityImg,
    platforms: [
      {
        id: 'ps2',
        name: { fr: 'PlayStation 2', en: 'PlayStation 2', es: 'PlayStation 2' },
        year: '2002',
        type: 'ps',
        controllerHint: ps2Hint,
        categories: buildPlatformCheats(viceCityCategories, null),
      },
      {
        id: 'xbox',
        name: { fr: 'Xbox Original', en: 'Original Xbox', es: 'Xbox Original' },
        year: '2003',
        type: 'xbox',
        controllerHint: xboxOrigHint,
        categories: buildPlatformCheats(viceCityCategories, ps2ToXboxOriginal),
      },
    ],
  },
  sanandreas: {
    name: 'Grand Theft Auto: San Andreas',
    image: sanAndreasImg,
    platforms: [
      {
        id: 'ps2',
        name: { fr: 'PlayStation 2', en: 'PlayStation 2', es: 'PlayStation 2' },
        year: '2004',
        type: 'ps',
        controllerHint: ps2Hint,
        categories: buildPlatformCheats(sanAndreasCategories, null),
      },
      {
        id: 'xbox',
        name: { fr: 'Xbox Original', en: 'Original Xbox', es: 'Xbox Original' },
        year: '2005',
        type: 'xbox',
        controllerHint: xboxOrigHint,
        categories: buildPlatformCheats(sanAndreasCategories, ps2ToXboxOriginal),
      },
      {
        id: 'xbox360',
        name: {
          fr: 'Xbox 360 (Portage HD)',
          en: 'Xbox 360 (HD Port)',
          es: 'Xbox 360 (Port HD)',
        },
        year: '2014',
        type: 'xbox',
        controllerHint: xbox360Hint,
        categories: buildPlatformCheats(sanAndreasCategories, ps2ToXbox360),
      },
    ],
  },
}

const getButtonBadgeClass = (btn, platformType) => {
  if (['↑', '↓', '←', '→'].includes(btn)) {
    return 'bg-slate-200 text-slate-800 border-slate-300 dark:bg-slate-700 dark:text-slate-100 dark:border-slate-500'
  }
  if (platformType === 'ps') {
    switch (btn) {
      case '✕':
        return 'bg-blue-50 text-blue-700 border-blue-300 dark:bg-blue-500/20 dark:text-blue-300 dark:border-blue-400/50'
      case '○':
        return 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-500/20 dark:text-rose-300 dark:border-rose-400/50'
      case '□':
        return 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-300 dark:bg-fuchsia-500/20 dark:text-fuchsia-300 dark:border-fuchsia-400/50'
      case '△':
        return 'bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-400/50'
      default:
        return 'bg-orange-50 text-orange-800 border-orange-300 dark:bg-slate-600/60 dark:text-orange-200 dark:border-slate-400/50'
    }
  }
  switch (btn) {
    case 'A':
      return 'bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-400/50'
    case 'B':
      return 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-500/20 dark:text-rose-300 dark:border-rose-400/50'
    case 'X':
      return 'bg-blue-50 text-blue-700 border-blue-300 dark:bg-blue-500/20 dark:text-blue-300 dark:border-blue-400/50'
    case 'Y':
      return 'bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-500/20 dark:text-amber-300 dark:border-amber-400/50'
    case 'Noir':
      return 'bg-neutral-900 text-neutral-100 border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:border-neutral-500'
    case 'Blanc':
      return 'bg-white text-slate-900 border-slate-400 dark:bg-slate-100 dark:text-slate-900 dark:border-white'
    default:
      return 'bg-orange-50 text-orange-800 border-orange-300 dark:bg-slate-600/60 dark:text-orange-200 dark:border-slate-400/50'
  }
}

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem('gta-cheats-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Ignore storage errors
  }
  return 'dark'
}

const getInitialLang = () => {
  try {
    const saved = localStorage.getItem('gta-cheats-lang')
    if (saved === 'fr' || saved === 'en' || saved === 'es') return saved
  } catch {
    // Ignore storage errors
  }
  return 'fr'
}

function App() {
  const [selectedGame, setSelectedGame] = useState(null)
  const [selectedPlatformIdx, setSelectedPlatformIdx] = useState(0)
  const [copiedKey, setCopiedKey] = useState(null)
  const [theme, setTheme] = useState(getInitialTheme)
  const [lang, setLang] = useState(getInitialLang)
  const [langMenuOpen, setLangMenuOpen] = useState(false)
  const langMenuRef = useRef(null)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem('gta-cheats-theme', theme)
    } catch {
      // Ignore storage errors
    }
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('gta-cheats-lang', lang)
    } catch {
      // Ignore storage errors
    }
  }, [lang])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
        setLangMenuOpen(false)
      }
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const t = uiText[lang] ?? uiText.fr
  const currentLang = languages.find((l) => l.code === lang) ?? languages[0]
  const CurrentFlag = currentLang.Flag
  const games = ['gta3', 'vicecity', 'sanandreas']

  const handleSelectGame = (game) => {
    setSelectedGame(game)
    setSelectedPlatformIdx(0)
    setCopiedKey(null)
  }

  const handleCopyCombo = (key, combo) => {
    const text = combo.map((btn) => translateButton(btn, lang)).join(' → ')
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {})
    }
    setCopiedKey(key)
    setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current))
    }, 1200)
  }

  const activeGame = selectedGame ? gameData[selectedGame] : null
  const activePlatform = activeGame
    ? activeGame.platforms[selectedPlatformIdx] ?? activeGame.platforms[0]
    : null

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-orange-50/50 via-slate-50 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Header */}
      <header className="bg-white/85 dark:bg-slate-800/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700 sticky top-0 z-20 transition-colors duration-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => handleSelectGame(null)}
              className="text-2xl md:text-3xl font-bold gradient-text text-left"
            >
              GTA Cheats Codes
            </button>
            <nav className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => handleSelectGame(null)}
                className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-all text-sm sm:text-base ${
                  !selectedGame
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                    : 'hover:bg-slate-200/80 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                {t.home}
              </button>

              {/* Language Dropdown with Flags */}
              <div className="relative" ref={langMenuRef}>
                <button
                  type="button"
                  onClick={() => setLangMenuOpen((open) => !open)}
                  aria-haspopup="listbox"
                  aria-expanded={langMenuOpen}
                  aria-label={t.languageLabel}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-slate-100 dark:bg-slate-700/80 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-600 hover:border-orange-400 dark:hover:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-500/40 transition-colors"
                >
                  <CurrentFlag />
                  <span>{currentLang.label}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`h-4 w-4 text-slate-500 dark:text-slate-400 transition-transform ${
                      langMenuOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {langMenuOpen && (
                  <ul
                    role="listbox"
                    aria-label={t.languageLabel}
                    className="absolute right-0 mt-2 w-40 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 shadow-lg py-1 z-30"
                  >
                    {languages.map(({ code, label, Flag }) => {
                      const isSelected = code === lang
                      return (
                        <li key={code} role="option" aria-selected={isSelected}>
                          <button
                            type="button"
                            onClick={() => {
                              setLang(code)
                              setLangMenuOpen(false)
                            }}
                            className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-sm transition-colors ${
                              isSelected
                                ? 'bg-orange-50 dark:bg-orange-500/15 text-orange-700 dark:text-orange-300 font-semibold'
                                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/70'
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <Flag />
                              <span>{label}</span>
                            </span>
                            {isSelected && (
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4 text-orange-500 dark:text-orange-400"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2.5}
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            )}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>

              {/* Light / Dark Mode Toggle */}
              <button
                type="button"
                onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                aria-label={theme === 'dark' ? t.switchToLight : t.switchToDark}
                title={theme === 'dark' ? t.switchToLight : t.switchToDark}
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700/80 text-slate-700 dark:text-amber-300 border border-slate-300 dark:border-slate-600 hover:border-orange-400 dark:hover:border-orange-400 hover:bg-slate-200/80 dark:hover:bg-slate-600/80 transition-colors"
              >
                {theme === 'dark' ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                    />
                  </svg>
                )}
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 flex-1">
        {!activeGame ? (
          <div className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
                {t.heroTitle}
              </h2>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400">
                {t.heroSubtitle}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {games.map((game) => {
                const gameInfo = gameData[game]
                const totalCheats = countCheats(gameInfo.platforms[0].categories)
                return (
                  <button
                    key={game}
                    type="button"
                    onClick={() => handleSelectGame(game)}
                    className="text-left bg-white/90 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 cursor-pointer hover:bg-white dark:hover:bg-slate-700/70 transition-all hover:scale-[1.03] group border border-slate-200 dark:border-slate-700 hover:border-orange-400 dark:hover:border-orange-400 shadow-sm hover:shadow-md dark:shadow-none"
                  >
                    <div className="flex items-center gap-4 mb-5">
                      <img
                        src={gameInfo.image}
                        alt={gameInfo.name}
                        className="w-16 h-16 shrink-0 rounded-xl object-cover shadow-lg border border-orange-400/30 group-hover:border-orange-400 transition-colors"
                      />
                      <div>
                        <h3 className="text-xl font-bold text-orange-600 dark:text-orange-400 group-hover:text-orange-500 dark:group-hover:text-orange-300">
                          {gameInfo.name}
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 text-sm">
                          {gameInfo.platforms.length} {t.platformsLabel} • {totalCheats}{' '}
                          {t.codesLabel}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-2 border-t border-slate-200 dark:border-slate-700/80 pt-4">
                      {gameInfo.platforms.map((platform) => (
                        <div
                          key={platform.id}
                          className="flex items-center justify-between text-sm text-slate-700 dark:text-slate-300"
                        >
                          <span className="flex items-center gap-2">
                            <span
                              className={`w-2 h-2 rounded-full ${
                                platform.type === 'ps'
                                  ? 'bg-blue-500 dark:bg-blue-400'
                                  : 'bg-emerald-500 dark:bg-emerald-400'
                              }`}
                            />
                            {platform.name[lang]}
                          </span>
                          <span className="text-slate-500">{platform.year}</span>
                        </div>
                      ))}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        ) : (
          <div>
            <button
              onClick={() => handleSelectGame(null)}
              className="mb-6 flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              {t.backToGames}
            </button>

            <div className="bg-white/90 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-700 shadow-sm dark:shadow-none">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-8">
                <img
                  src={activeGame.image}
                  alt={activeGame.name}
                  className="w-20 h-20 shrink-0 rounded-2xl object-cover shadow-xl dark:shadow-2xl border border-orange-400/30"
                />
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-orange-600 dark:text-orange-400 mb-1">
                    {activeGame.name}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400">
                    {activeGame.platforms.length} {t.platformsLabel} •{' '}
                    {countCheats(activePlatform.categories)} {t.essentialCodes}
                  </p>
                </div>
              </div>

              {/* Platform Selector */}
              <div className="flex flex-wrap gap-3 mb-6">
                {activeGame.platforms.map((platform, idx) => {
                  const isActive = idx === selectedPlatformIdx
                  return (
                    <button
                      key={platform.id}
                      type="button"
                      onClick={() => {
                        setSelectedPlatformIdx(idx)
                        setCopiedKey(null)
                      }}
                      className={`px-4 py-2.5 rounded-xl font-medium transition-all border ${
                        isActive
                          ? platform.type === 'ps'
                            ? 'bg-blue-600 text-white border-blue-500 dark:bg-blue-600/90 dark:border-blue-400 shadow-lg shadow-blue-500/20'
                            : 'bg-emerald-600 text-white border-emerald-500 dark:bg-emerald-600/90 dark:border-emerald-400 shadow-lg shadow-emerald-500/20'
                          : 'bg-slate-100 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-700/60'
                      }`}
                    >
                      {platform.name[lang]}{' '}
                      <span className="opacity-75 text-sm">({platform.year})</span>
                    </button>
                  )
                })}
              </div>

              {/* Controller Legend */}
              <div className="mb-8 inline-flex flex-wrap items-center gap-2 bg-orange-50 dark:bg-slate-900/80 px-4 py-2.5 rounded-xl border border-orange-300/70 dark:border-orange-500/30 text-sm text-orange-900 dark:text-orange-200">
                <span className="font-semibold text-orange-600 dark:text-orange-400 uppercase tracking-wide text-xs">
                  {t.controllerLabel}
                </span>
                <span>{activePlatform.controllerHint[lang]}</span>
              </div>

              {/* Categories & Cheats */}
              <div className="space-y-8">
                {activePlatform.categories.map((category) => (
                  <section key={category.name.fr}>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                      <span className="w-1.5 h-6 rounded-full bg-orange-500 inline-block" />
                      {category.name[lang]}
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {category.cheats.map((cheat) => {
                        const key = `${activePlatform.id}-${category.name.fr}-${cheat.effect.fr}`
                        const isCopied = copiedKey === key
                        return (
                          <div
                            key={key}
                            onClick={() => handleCopyCombo(key, cheat.combo)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault()
                                handleCopyCombo(key, cheat.combo)
                              }
                            }}
                            className="bg-slate-50 dark:bg-slate-900/70 rounded-xl p-4 border border-slate-200 dark:border-slate-700/80 hover:border-orange-400 dark:hover:border-orange-400/70 hover:bg-white dark:hover:bg-slate-800/80 transition-all cursor-pointer group shadow-sm hover:shadow dark:shadow-none"
                          >
                            <div className="flex items-start justify-between gap-2 mb-3">
                              <span className="text-slate-900 dark:text-slate-100 font-semibold group-hover:text-orange-600 dark:group-hover:text-orange-300 transition-colors">
                                {cheat.effect[lang]}
                              </span>
                              <span
                                className={`text-xs px-2 py-0.5 rounded-md shrink-0 transition-opacity ${
                                  isCopied
                                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 opacity-100'
                                    : 'bg-slate-200 text-slate-600 dark:bg-slate-700/60 dark:text-slate-400 opacity-0 group-hover:opacity-100'
                                }`}
                              >
                                {isCopied ? t.copied : t.copy}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {cheat.combo.map((btn, i) => (
                                <kbd
                                  key={`${key}-${i}`}
                                  className={`cheat-code inline-flex items-center justify-center min-w-[2rem] h-7 px-2 rounded-md border text-xs font-bold shadow-sm ${getButtonBadgeClass(
                                    btn,
                                    activePlatform.type
                                  )}`}
                                >
                                  {translateButton(btn, lang)}
                                </kbd>
                              ))}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </section>
                ))}
              </div>

              <div className="mt-8 p-4 bg-slate-100 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-700/60">
                <p className="text-slate-700 dark:text-slate-300 text-sm">
                  <span className="text-orange-600 dark:text-orange-400 font-bold">
                    {t.tipTitle}
                  </span>{' '}
                  {t.tipBodyBefore}
                  <span className="text-slate-900 dark:text-white font-medium">
                    {t.tipBodyHighlight}
                  </span>
                  {t.tipBodyAfter}
                  {selectedGame === 'sanandreas' && activePlatform.id === 'xbox360' && (
                    <span className="block mt-1 text-slate-600 dark:text-slate-400">
                      {t.xbox360NoteBefore}
                      <strong className="text-slate-900 dark:text-slate-200">
                        {t.xbox360NoteTab}
                      </strong>
                      {t.xbox360NoteAfter}
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white/80 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 mt-12 transition-colors duration-200">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-600 dark:text-slate-400 text-sm">{t.footerTitle}</p>
            <p className="text-slate-500 text-xs">{t.footerHint}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
