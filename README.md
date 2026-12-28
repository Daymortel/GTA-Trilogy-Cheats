# 🕹️ GTA Cheats Codes

Catalogue complet des codes secrets pour **Grand Theft Auto III**, **Vice City** et **San Andreas** sur **PlayStation** et **Xbox** (originale et moderne).

---

## 📋 Fonctionnalités

- **3 jeux** couverts avec leurs codes spécifiques
- **6 plateformes** : PS1, PS2, Xbox Original, Xbox 360
- **Design moderne** avec Tailwind CSS et React
- **Responsive** pour une expérience optimale
- **Données structurées** pour une extension facile

---

## 🚀 Démarrage Rapide

### Option 1 : Docker (Recommandé)

```bash
# Build et lancer le développement
docker compose up -d

# Ou avec le mode production (copie dist/)
docker compose up -d --build gta-cheats-prod
```

### Option 2 : Local (Vite)

```bash
# Install
npm install

# Dév avec hot reload
npm run dev

# Build production
npm run build
```

---

## 📁 Structure du Projet

```
gtacheats/
├── .docker/          # Config Docker (nginx)
├── src/              # React components
│   ├── App.jsx       # Page d'accueil + détails
│   ├── main.jsx      # Entry point
│   └── index.css     # Tailwind styles
├── index.html        # HTML root
├── Dockerfile        # Multi-stage build
├── docker-compose.yml
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

---

## 🎮 Données des Cheats

### **Grand Theft Auto III**
| Plateforme | Codes |
|------------|-------|
| PS1 | 30+ codes |
| Xbox | 30+ codes |

### **Vice City**
| Plateforme | Codes |
|------------|-------|
| PS1 | 30+ codes |
| Xbox | 30+ codes |

### **San Andreas**
| Plateforme | Codes |
|------------|-------|
| PS2 | 30+ codes |
| Xbox Original | 30+ codes |
| Xbox 360 | 30+ codes |

---

## 🎨 Design

- **Couleurs** : Orange et jaune (inspiré du style GTA)
- **Animations** : Smooth transitions et hover effects
- **Typographie** : Mix de polices modernes et monospace
- **Layout** : Grid responsive 3 colonnes

---

## 📦 Extensions Possibles

### Ajouter une nouvelle plateforme :

```javascript
// Dans src/App.jsx
{
  'sanandreas': {
    // ...
    platforms: [
      // ...
      {
        name: 'Xbox Series X',
        year: '2020',
        cheats: [ /* ... */ ]
      }
    ]
  }
}
```

---

## 🔧 Commandes Utiles

```bash
# Build React
npm run build

# Preview local
npm run preview

# Build Docker image
docker compose build

# Watch mode (auto-reload)
docker compose up -d gta-cheats
```

---

## 🌐 Données Disponibles

### Types de Cheats :

- **Sauts** : LUGE LUGE, LUCY LUCY, RIVER RIVER...
- **Vie** : LIFE LIFE (Vie infinie)
- **Invulnérabilité** : WIMP WIMP
- **Vitesse** : SPEED SPEED (40-320 km/h)
- **Formes** : MOUTH, POKE, GIGGLE...
- **Yeux** : NUTTY, GONE, SILLY...
- **Tête** : BANG, BOOM, SLAP...

---

## 📝 License

MIT License - Enjoy your GTA adventures!
