import { useState } from 'react'
import gta3Img from './assets/gta3.jpg'
import viceCityImg from './assets/vicecity.jpg'
import sanAndreasImg from './assets/sanandreas.jpg'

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

// Codes sources PS2 vérifiés (mappés vers Xbox Original et Xbox 360)
const gta3Categories = [
  {
    name: 'Joueur & Armes',
    cheats: [
      {
        effect: 'Santé max (+ répare le véhicule)',
        combo: ['R2', 'R2', 'L1', 'R1', '←', '↓', '→', '↑', '←', '↓', '→', '↑'],
      },
      {
        effect: 'Armure max',
        combo: ['R2', 'R2', 'L1', 'L2', '←', '↓', '→', '↑', '←', '↓', '→', '↑'],
      },
      {
        effect: 'Toutes les armes',
        combo: ['R2', 'R2', 'L1', 'R2', '←', '↓', '→', '↑', '←', '↓', '→', '↑'],
      },
      {
        effect: 'Obtenir 250 000 $',
        combo: ['R2', 'R2', 'L1', 'L1', '←', '↓', '→', '↑', '←', '↓', '→', '↑'],
      },
    ],
  },
  {
    name: 'Police',
    cheats: [
      {
        effect: "Annuler l'indice de recherche",
        combo: ['R2', 'R2', 'L1', 'R2', '↑', '↓', '↑', '↓', '↑', '↓'],
      },
      {
        effect: "Augmenter l'indice de recherche (+2★)",
        combo: ['R2', 'R2', 'L1', 'R2', '←', '→', '←', '→', '←', '→'],
      },
    ],
  },
  {
    name: 'Véhicules',
    cheats: [
      {
        effect: 'Faire apparaître un Tank (Rhino)',
        combo: ['○', '○', '○', '○', '○', '○', 'R1', 'L2', 'L1', '△', '○', '△'],
      },
      {
        effect: 'Détruire toutes les voitures',
        combo: ['L2', 'R2', 'L1', 'R1', 'L2', 'R2', '△', '□', '○', '△', 'L2', 'L1'],
      },
      {
        effect: 'Voitures volantes',
        combo: ['→', 'R2', '○', 'R1', 'L2', '↓', 'L1', 'R1'],
      },
      {
        effect: 'Conduite parfaite (saut avec klaxon)',
        combo: ['R1', 'L1', 'R2', 'L1', '←', 'R1', 'R1', '△'],
      },
      {
        effect: 'Voitures invisibles',
        combo: ['L1', 'L1', '□', 'R2', '△', 'L1', '△'],
      },
    ],
  },
  {
    name: 'Piétons & Gameplay',
    cheats: [
      {
        effect: 'Émeute des piétons (irréversible si sauvegardé)',
        combo: ['↓', '↑', '←', '↑', '✕', 'R1', 'R2', 'L2', 'L1'],
      },
      {
        effect: 'Piétons hostiles (irréversible si sauvegardé)',
        combo: ['↓', '↑', '←', '↑', '✕', 'R1', 'R2', 'L1', 'L2'],
      },
      {
        effect: 'Piétons armés',
        combo: ['R2', 'R1', '△', '✕', 'L2', 'L1', '↑', '↓'],
      },
      {
        effect: 'Jeu accéléré',
        combo: ['△', '↑', '→', '↓', '□', 'L1', 'L2'],
      },
      {
        effect: 'Jeu au ralenti',
        combo: ['△', '↑', '→', '↓', '□', 'R1', 'R2'],
      },
    ],
  },
  {
    name: 'Météo',
    cheats: [
      {
        effect: 'Temps ensoleillé',
        combo: ['L1', 'L2', 'R1', 'R2', 'R2', 'R1', 'L2', '△'],
      },
      {
        effect: 'Temps nuageux',
        combo: ['L1', 'L2', 'R1', 'R2', 'R2', 'R1', 'L2', '□'],
      },
      {
        effect: 'Pluie',
        combo: ['L1', 'L2', 'R1', 'R2', 'R2', 'R1', 'L2', '○'],
      },
      {
        effect: 'Brouillard',
        combo: ['L1', 'L2', 'R1', 'R2', 'R2', 'R1', 'L2', '✕'],
      },
    ],
  },
]

const viceCityCategories = [
  {
    name: 'Joueur & Armes',
    cheats: [
      {
        effect: 'Santé max',
        combo: ['R1', 'R2', 'L1', '○', '←', '↓', '→', '↑', '←', '↓', '→', '↑'],
      },
      {
        effect: 'Armure max',
        combo: ['R1', 'R2', 'L1', '✕', '←', '↓', '→', '↑', '←', '↓', '→', '↑'],
      },
      {
        effect: "Pack d'armes 1 (armes légères)",
        combo: ['R1', 'R2', 'L1', 'R2', '←', '↓', '→', '↑', '←', '↓', '→', '↑'],
      },
      {
        effect: "Pack d'armes 2 (armes professionnelles)",
        combo: ['R1', 'R2', 'L1', 'R2', '←', '↓', '→', '↑', '←', '↓', '↓', '←'],
      },
      {
        effect: "Pack d'armes 3 (armes lourdes)",
        combo: ['R1', 'R2', 'L1', 'R2', '←', '↓', '→', '↑', '←', '↓', '↓', '↓'],
      },
      {
        effect: 'Se suicider',
        combo: ['→', 'L2', '↓', 'R1', '←', '←', 'R1', 'L1', 'L2', 'L1'],
      },
    ],
  },
  {
    name: 'Police',
    cheats: [
      {
        effect: "Baisser l'indice de recherche",
        combo: ['R1', 'R1', '○', 'R2', '↑', '↓', '↑', '↓', '↑', '↓'],
      },
      {
        effect: "Augmenter l'indice de recherche (+2★)",
        combo: ['R1', 'R1', '○', 'R2', '←', '→', '←', '→', '←', '→'],
      },
    ],
  },
  {
    name: 'Véhicules',
    cheats: [
      {
        effect: 'Tank Rhino',
        combo: ['○', '○', 'L1', '○', '○', '○', 'L1', 'L2', 'R1', '△', '○', '△'],
      },
      {
        effect: 'Hotring Racer 1',
        combo: ['R1', '○', 'R2', '→', 'L1', 'L2', '✕', '✕', '□', 'R1'],
      },
      {
        effect: 'Hotring Racer 2',
        combo: ['R2', 'L1', '○', '→', 'L1', 'R1', '→', '↑', '○', 'R2'],
      },
      {
        effect: 'Bloodring Banger',
        combo: ['↑', '→', '→', 'L1', '→', '↑', '□', 'L2'],
      },
      {
        effect: 'Sabre Turbo',
        combo: ['→', 'L2', '↓', 'L2', 'L2', '✕', 'R1', 'L1', '○', '←'],
      },
      {
        effect: 'Limousine Love Fist',
        combo: ['R2', '↑', 'L2', '←', '←', 'R1', 'L1', '○', '→'],
      },
      {
        effect: 'Trashmaster (camion poubelle)',
        combo: ['○', 'R1', '○', 'R1', '←', '←', 'R1', 'L1', '○', '→'],
      },
      {
        effect: 'Caddie (voiturette de golf)',
        combo: ['○', 'L1', '↑', 'R1', 'L2', '✕', 'R1', 'L1', '○', '✕'],
      },
      {
        effect: 'Détruire toutes les voitures',
        combo: ['R2', 'L2', 'R1', 'L1', 'L2', 'R2', '□', '△', '○', '△', 'L2', 'L1'],
      },
      {
        effect: 'Voitures volantes',
        combo: ['→', 'R2', '○', 'R1', 'L2', '↓', 'L1', 'R1'],
      },
      {
        effect: "Conduire sur l'eau",
        combo: ['→', 'R2', '○', 'R1', 'L2', '□', 'R1', 'R2'],
      },
      {
        effect: 'Conducteurs agressifs',
        combo: ['R2', '○', 'R1', 'L2', '←', 'R1', 'L1', 'R2', 'L2'],
      },
      {
        effect: 'Trafic noir',
        combo: ['○', 'L2', '↑', 'R1', '←', '✕', 'R1', 'L1', '←', '○'],
      },
      {
        effect: 'Trafic rose',
        combo: ['○', 'L1', '↓', 'L2', '←', '✕', 'R1', 'L1', '→', '○'],
      },
    ],
  },
  {
    name: 'Monde & Météo',
    cheats: [
      {
        effect: 'Jeu accéléré',
        combo: ['△', '↑', '→', '↓', 'L2', 'L1', '□'],
      },
      {
        effect: 'Jeu au ralenti',
        combo: ['△', '↑', '→', '↓', '□', 'R2', 'R1'],
      },
      {
        effect: 'Horloge accélérée',
        combo: ['○', '○', 'L1', '□', 'L1', '□', '□', '□', 'L1', '△', '○', '△'],
      },
      {
        effect: 'Temps ensoleillé',
        combo: ['R2', '✕', 'L1', 'L1', 'L2', 'L2', 'L2', '↓'],
      },
    ],
  },
]

const sanAndreasCategories = [
  {
    name: 'Joueur & Armes',
    cheats: [
      {
        effect: 'Santé max, armure max & 250 000 $',
        combo: ['R1', 'R2', 'L1', '✕', '←', '↓', '→', '↑', '←', '↓', '→', '↑'],
      },
      {
        effect: 'Santé infinie (balles et feu)',
        combo: ['↓', '✕', '→', '←', '→', 'R1', '→', '↓', '↑', '△'],
      },
      {
        effect: 'Munitions infinies',
        combo: ['L1', 'R1', '□', 'R1', '←', 'R2', 'R1', '←', '□', '↓', 'L1', 'L1'],
      },
      {
        effect: "Pack d'armes 1 (voyou)",
        combo: ['R1', 'R2', 'L1', 'R2', '←', '↓', '→', '↑', '←', '↓', '→', '↑'],
      },
      {
        effect: "Pack d'armes 2 (professionnel)",
        combo: ['R1', 'R2', 'L1', 'R2', '←', '↓', '→', '↑', '←', '↓', '↓', '←'],
      },
      {
        effect: "Pack d'armes 3 (armes lourdes)",
        combo: ['R1', 'R2', 'L1', 'R2', '←', '↓', '→', '↑', '←', '↓', '↓', '↓'],
      },
      {
        effect: 'Muscles au maximum',
        combo: ['△', '↑', '↑', '←', '→', '□', '○', '←'],
      },
      {
        effect: 'Respect au maximum',
        combo: ['L1', 'R1', '△', '↓', 'R2', '✕', 'L1', '↑', 'L2', 'L2', 'L1', 'L1'],
      },
      {
        effect: 'Ne jamais avoir faim',
        combo: ['□', 'L2', 'R1', '△', '↑', '□', 'L2', '↑', '✕'],
      },
    ],
  },
  {
    name: 'Police',
    cheats: [
      {
        effect: "Annuler l'indice de recherche",
        combo: ['R1', 'R1', '○', 'R2', '↑', '↓', '↑', '↓', '↑', '↓'],
      },
      {
        effect: "Augmenter l'indice de recherche (+2★)",
        combo: ['R1', 'R1', '○', 'R2', '←', '→', '←', '→', '←', '→'],
      },
    ],
  },
  {
    name: 'Véhicules & Équipements',
    cheats: [
      {
        effect: 'Jetpack',
        combo: ['L1', 'L2', 'R1', 'R2', '↑', '↓', '←', '→', 'L1', 'L2', 'R1', 'R2', '↑', '↓', '←', '→'],
      },
      {
        effect: 'Parachute',
        combo: ['←', '→', 'L1', 'L2', 'R1', 'R2', 'R2', '↑', '↓', '→', 'L1'],
      },
      {
        effect: 'Tank Rhino',
        combo: ['○', '○', 'L1', '○', '○', '○', 'L1', 'L2', 'R1', '△', '○', '△'],
      },
      {
        effect: 'Hydra (avion de chasse)',
        combo: ['△', '△', '□', '○', '✕', 'L1', 'L1', '↓', '↑'],
      },
      {
        effect: "Hunter (hélico d'attaque)",
        combo: ['○', '✕', 'L1', '○', '○', 'L1', '○', 'R1', 'R2', 'L2', 'L1', 'L1'],
      },
      {
        effect: 'Avion de voltige',
        combo: ['○', '↑', 'L1', 'L2', '↓', 'R1', 'L1', 'L1', '←', '←', '✕', '△'],
      },
      {
        effect: 'Monster Truck',
        combo: ['→', '↑', 'R1', 'R1', 'R1', '↓', '△', '△', '✕', '○', 'L1', 'L1'],
      },
      {
        effect: 'Voitures volantes',
        combo: ['□', '↓', 'L2', '↑', 'L1', '○', '↑', '✕', '←'],
      },
      {
        effect: "Conduire sur l'eau",
        combo: ['→', 'R2', '○', 'R1', 'L2', '□', 'R1', 'R2'],
      },
      {
        effect: 'Nitro sur toutes les voitures',
        combo: ['←', '△', 'R1', 'L1', '↑', '□', '△', '↓', '○', 'L2', 'L1', 'L1'],
      },
    ],
  },
  {
    name: 'Monde, Chaos & Météo',
    cheats: [
      {
        effect: 'Mode Chaos / Émeute',
        combo: ['L2', '→', 'L1', '△', '→', '→', 'R1', 'L1', '→', 'L1', 'L1', 'L1'],
      },
      {
        effect: 'Conducteurs agressifs',
        combo: ['R2', '○', 'R1', 'L2', '←', 'R1', 'L1', 'R2', 'L2'],
      },
      {
        effect: 'Trafic noir',
        combo: ['○', 'L2', '↑', 'R1', '←', '✕', 'R1', 'L1', '←', '○'],
      },
      {
        effect: 'Trafic rose',
        combo: ['○', 'L1', '↓', 'L2', '←', '✕', 'R1', 'L1', '→', '○'],
      },
      {
        effect: 'Tempête / Orage',
        combo: ['R2', '✕', 'L1', 'L1', 'L2', 'L2', 'L2', '○'],
      },
      {
        effect: 'Tempête de sable',
        combo: ['↑', '↓', 'L1', 'L1', 'L2', 'L2', 'L1', 'L2', 'R1', 'R2'],
      },
    ],
  },
]

const gameData = {
  gta3: {
    name: 'Grand Theft Auto III',
    image: gta3Img,
    platforms: [
      {
        name: 'PlayStation 2',
        year: '2001',
        type: 'ps',
        controllerHint: 'En jeu • L1/L2/R1/R2 + ✕ ○ □ △ + croix directionnelle',
        categories: buildPlatformCheats(gta3Categories, null),
      },
      {
        name: 'Xbox Original',
        year: '2003',
        type: 'xbox',
        controllerHint: 'En jeu • LT/RT/Blanc/Noir + A B X Y + croix directionnelle',
        categories: buildPlatformCheats(gta3Categories, ps2ToXboxOriginal),
      },
    ],
  },
  vicecity: {
    name: 'Grand Theft Auto: Vice City',
    image: viceCityImg,
    platforms: [
      {
        name: 'PlayStation 2',
        year: '2002',
        type: 'ps',
        controllerHint: 'En jeu • L1/L2/R1/R2 + ✕ ○ □ △ + croix directionnelle',
        categories: buildPlatformCheats(viceCityCategories, null),
      },
      {
        name: 'Xbox Original',
        year: '2003',
        type: 'xbox',
        controllerHint: 'En jeu • LT/RT/Blanc/Noir + A B X Y + croix directionnelle',
        categories: buildPlatformCheats(viceCityCategories, ps2ToXboxOriginal),
      },
    ],
  },
  sanandreas: {
    name: 'Grand Theft Auto: San Andreas',
    image: sanAndreasImg,
    platforms: [
      {
        name: 'PlayStation 2',
        year: '2004',
        type: 'ps',
        controllerHint: 'En jeu • L1/L2/R1/R2 + ✕ ○ □ △ + croix directionnelle',
        categories: buildPlatformCheats(sanAndreasCategories, null),
      },
      {
        name: 'Xbox Original',
        year: '2005',
        type: 'xbox',
        controllerHint: 'En jeu • LT/RT/Blanc/Noir + A B X Y + croix directionnelle',
        categories: buildPlatformCheats(sanAndreasCategories, ps2ToXboxOriginal),
      },
      {
        name: 'Xbox 360 (Portage HD)',
        year: '2014',
        type: 'xbox',
        controllerHint: 'En jeu • LT/LB/RT/RB + A B X Y + croix directionnelle',
        categories: buildPlatformCheats(sanAndreasCategories, ps2ToXbox360),
      },
    ],
  },
}

const getButtonBadgeClass = (btn, platformType) => {
  if (['↑', '↓', '←', '→'].includes(btn)) {
    return 'bg-slate-700 text-slate-100 border-slate-500'
  }
  if (platformType === 'ps') {
    switch (btn) {
      case '✕':
        return 'bg-blue-500/20 text-blue-300 border-blue-400/50'
      case '○':
        return 'bg-rose-500/20 text-rose-300 border-rose-400/50'
      case '□':
        return 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-400/50'
      case '△':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50'
      default:
        return 'bg-slate-600/60 text-orange-200 border-slate-400/50'
    }
  }
  switch (btn) {
    case 'A':
      return 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50'
    case 'B':
      return 'bg-rose-500/20 text-rose-300 border-rose-400/50'
    case 'X':
      return 'bg-blue-500/20 text-blue-300 border-blue-400/50'
    case 'Y':
      return 'bg-amber-500/20 text-amber-300 border-amber-400/50'
    case 'Noir':
      return 'bg-neutral-950 text-neutral-100 border-neutral-500'
    case 'Blanc':
      return 'bg-slate-100 text-slate-900 border-white'
    default:
      return 'bg-slate-600/60 text-orange-200 border-slate-400/50'
  }
}

function App() {
  const [selectedGame, setSelectedGame] = useState(null)
  const [selectedPlatformIdx, setSelectedPlatformIdx] = useState(0)
  const [copiedKey, setCopiedKey] = useState(null)

  const games = ['gta3', 'vicecity', 'sanandreas']

  const handleSelectGame = (game) => {
    setSelectedGame(game)
    setSelectedPlatformIdx(0)
    setCopiedKey(null)
  }

  const handleCopyCombo = (key, combo) => {
    const text = combo.join(' → ')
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
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100">
      {/* Header */}
      <header className="bg-slate-800/80 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => handleSelectGame(null)}
              className="text-2xl md:text-3xl font-bold gradient-text text-left"
            >
              GTA Cheats Codes
            </button>
            <nav className="flex gap-2">
              <button
                onClick={() => handleSelectGame(null)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  !selectedGame
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                    : 'hover:bg-slate-700 text-slate-300'
                }`}
              >
                Accueil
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
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Explorez les Codes Secrets
              </h2>
              <p className="text-lg md:text-xl text-slate-400">
                Combinaisons de touches exactes pour PlayStation 2, Xbox Original et Xbox 360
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
                    className="text-left bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 cursor-pointer hover:bg-slate-700/70 transition-all hover:scale-[1.03] group border border-slate-700 hover:border-orange-400"
                  >
                    <div className="flex items-center gap-4 mb-5">
                      <img
                        src={gameInfo.image}
                        alt={gameInfo.name}
                        className="w-16 h-16 shrink-0 rounded-xl object-cover shadow-lg border border-orange-400/30 group-hover:border-orange-400 transition-colors"
                      />
                      <div>
                        <h3 className="text-xl font-bold text-orange-400 group-hover:text-orange-300">
                          {gameInfo.name}
                        </h3>
                        <p className="text-slate-400 text-sm">
                          {gameInfo.platforms.length} plateformes • {totalCheats} codes
                        </p>
                      </div>
                    </div>
                    <div className="space-y-2 border-t border-slate-700/80 pt-4">
                      {gameInfo.platforms.map((platform) => (
                        <div
                          key={platform.name}
                          className="flex items-center justify-between text-sm text-slate-300"
                        >
                          <span className="flex items-center gap-2">
                            <span
                              className={`w-2 h-2 rounded-full ${
                                platform.type === 'ps' ? 'bg-blue-400' : 'bg-emerald-400'
                              }`}
                            />
                            {platform.name}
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
              className="mb-6 flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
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
              Retour aux jeux
            </button>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-slate-700">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-8">
                <img
                  src={activeGame.image}
                  alt={activeGame.name}
                  className="w-20 h-20 shrink-0 rounded-2xl object-cover shadow-2xl border border-orange-400/30"
                />
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-orange-400 mb-1">
                    {activeGame.name}
                  </h2>
                  <p className="text-slate-400">
                    {activeGame.platforms.length} plateformes •{' '}
                    {countCheats(activePlatform.categories)} codes essentiels
                  </p>
                </div>
              </div>

              {/* Platform Selector */}
              <div className="flex flex-wrap gap-3 mb-6">
                {activeGame.platforms.map((platform, idx) => {
                  const isActive = idx === selectedPlatformIdx
                  return (
                    <button
                      key={platform.name}
                      type="button"
                      onClick={() => {
                        setSelectedPlatformIdx(idx)
                        setCopiedKey(null)
                      }}
                      className={`px-4 py-2.5 rounded-xl font-medium transition-all border ${
                        isActive
                          ? platform.type === 'ps'
                            ? 'bg-blue-600/90 text-white border-blue-400 shadow-lg shadow-blue-500/20'
                            : 'bg-emerald-600/90 text-white border-emerald-400 shadow-lg shadow-emerald-500/20'
                          : 'bg-slate-900/60 text-slate-300 border-slate-700 hover:border-slate-500 hover:bg-slate-700/60'
                      }`}
                    >
                      {platform.name}{' '}
                      <span className="opacity-70 text-sm">({platform.year})</span>
                    </button>
                  )
                })}
              </div>

              {/* Controller Legend */}
              <div className="mb-8 inline-flex flex-wrap items-center gap-2 bg-slate-900/80 px-4 py-2.5 rounded-xl border border-orange-500/30 text-sm text-orange-200">
                <span className="font-semibold text-orange-400 uppercase tracking-wide text-xs">
                  Manette :
                </span>
                <span>{activePlatform.controllerHint}</span>
              </div>

              {/* Categories & Cheats */}
              <div className="space-y-8">
                {activePlatform.categories.map((category) => (
                  <section key={category.name}>
                    <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="w-1.5 h-6 rounded-full bg-orange-500 inline-block" />
                      {category.name}
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {category.cheats.map((cheat) => {
                        const key = `${activePlatform.name}-${category.name}-${cheat.effect}`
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
                            className="bg-slate-900/70 rounded-xl p-4 border border-slate-700/80 hover:border-orange-400/70 hover:bg-slate-800/80 transition-all cursor-pointer group"
                          >
                            <div className="flex items-start justify-between gap-2 mb-3">
                              <span className="text-slate-100 font-semibold group-hover:text-orange-300 transition-colors">
                                {cheat.effect}
                              </span>
                              <span
                                className={`text-xs px-2 py-0.5 rounded-md shrink-0 transition-opacity ${
                                  isCopied
                                    ? 'bg-emerald-500/20 text-emerald-300 opacity-100'
                                    : 'bg-slate-700/60 text-slate-400 opacity-0 group-hover:opacity-100'
                                }`}
                              >
                                {isCopied ? 'Copié !' : 'Copier'}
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
                                  {btn}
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

              <div className="mt-8 p-4 bg-slate-900/60 rounded-xl border border-slate-700/60">
                <p className="text-slate-300 text-sm">
                  <span className="text-orange-400 font-bold">Astuce :</span> Entrez les
                  combinaisons <span className="text-white font-medium">directement en cours de partie</span>{' '}
                  (sans mettre en pause) avec la croix directionnelle. Évitez de sauvegarder avec des
                  codes de piétons/émeutes actifs car certains effets deviennent permanents.
                  {selectedGame === 'sanandreas' && activePlatform.name === 'Xbox 360 (Portage HD)' && (
                    <span className="block mt-1 text-slate-400">
                      Sur Xbox 360 en rétrocompatibilité du disque Xbox Original, utilisez les codes
                      de l&apos;onglet <strong className="text-slate-200">Xbox Original</strong> (Blanc = LB, Noir = RB).
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-800/50 border-t border-slate-700 mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-400 text-sm">
              🕹️ GTA Cheats Codes — Édition PlayStation 2 & Xbox
            </p>
            <p className="text-slate-500 text-xs">
              Cliquez sur un code pour copier la combinaison
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
