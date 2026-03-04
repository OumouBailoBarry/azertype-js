# ⌨️ AzerType — Application de Dactylographie

Application web interactive pour améliorer sa vitesse de frappe au clavier, développée dans le cadre d'un projet de L2 Informatique.

## 📋 Description

**AzerType** propose à l'utilisateur de taper des mots ou des phrases qui s'affichent à l'écran. Un score est calculé en temps réel selon les bonnes réponses. L'utilisateur peut ensuite partager son score par email.

## ✨ Fonctionnalités

- 📝 **Deux modes de jeu** — Mots ou Phrases, sélectionnables via boutons radio
- ✅ **Validation en temps réel** — Le score se met à jour à chaque mot validé
- 🏁 **Fin de partie automatique** — Le bouton se désactive quand toutes les propositions sont épuisées
- 📤 **Partage de score** — Formulaire pour envoyer son score par email

## 🏗️ Structure du projet

```
azertype-js/
├── index.html          # Structure de la page
├── style.css           # Mise en forme et thème orange
└── scripts/
    ├── config.js       # Listes de mots et de phrases
    ├── script.js       # Fonctions d'affichage et logique du jeu
    └── main.js         # Point d'entrée — lance le jeu
```

## 🛠️ Technologies utilisées

- **HTML5**
- **CSS3**
- **JavaScript vanilla** — Manipulation du DOM, événements, gestion d'état

## 🚀 Lancer le projet

Aucune installation nécessaire. Il suffit d'ouvrir `index.html` dans un navigateur :

```bash
# Cloner le repo
git clone https://github.com/TON_USERNAME/azertype-js.git

# Ouvrir dans le navigateur
ouvrir index.html
```

## 👨‍💻 Auteur

Projet réalisé en L3 MIAGE — BARRY Oumou Bailo