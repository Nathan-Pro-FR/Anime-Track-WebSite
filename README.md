# 🎬 Anime Track — Wiki & Documentation

> Un espace de documentation moderne, open-source et responsive pour l'application **Anime Track**.

Ce dépôt centralise le Wiki officiel d'Anime Track. Il permet aux utilisateurs de comprendre le fonctionnement de l'application, la gestion de leurs données locales et l'intégration avec l'API Jikan.

---

## ⚠️ Projet en cours de développement (Work in Progress)

**Le projet n'est pas encore complètement terminé !** 🛠️  
Le design global, la structure des pages et l'intégration des scripts responsives sont en place, mais du contenu reste à peaufiner et certaines pages (comme la section Contact/À propos) sont encore à l'état de templates.

### 💡 Nous avons besoin de vos idées !
Le projet est ultra-évolutif et je suis **ouvert à absolument tout type d'idée, de retour ou d'amélioration** :
* Nouvelles sections de tutoriels.
* Améliorations de l'interface (UI/UX).
* Optimisation du JavaScript pour la navigation.
* Corrections de fautes ou rédactions de guides.

---

## 🚀 Fonctionnalités actuelles du Wiki

* **Architecture Responsive Avancée :** Un menu latéral (sidebar) fluide qui s'adapte parfaitement sur PC (repliement latéral) et sur Mobile (système de tiroir avec overlay flouté).
* **Thème Dark Moderne :** Conçu avec une palette de couleurs sombres et des accents néons (Inter font, FontAwesome icons).
* **Sections documentées :**
  * Guide d'utilisation pas à pas (Recherche, gestion de la progression, layouts Liste/Grille, système de notes).
  * Explications techniques sur l'utilisation de **l'API Jikan** (MyAnimeList).
  * Transparence totale sur la politique de confidentialité (**100% LocalStorage**, aucune donnée collectée).
  * Cadre légal et CGU simplifiés.

---

## 🛠️ Stack Technique

* **HTML5** : Structure sémantique des pages du Wiki.
* **CSS3** : Variables globales (`:root`), Flexbox, Grid, animations fluides (`@keyframes`) et Media Queries pour le responsive.
* **Vanilla JavaScript** : Gestion dynamique des classes de la sidebar pour l'expérience utilisateur PC/Mobile.

---

## 📂 Structure du Projet

```text
├── Anime-Track-WebSite.html   # Page d'accueil du Wiki (Bienvenue)
├── Anime-Track-WebSite.css    # Styles globaux et responsive
├── Anime-Track-WebSite.js     # Logique de navigation de la sidebar
└── wiki/                      # Dossier contenant les pages de documentation
    ├── fonctionnement.html    # Tutoriels et guides d'utilisation
    ├── api-jikan.html         # Infos sur l'API MyAnimeList
    ├── contact.html           # Page de contact (Template à enrichir)
    ├── confidentialite.html   # Politique de respect de la vie privée
    └── cgu-tos.html           # Conditions Générales d'Utilisation

```

---

## 🤝 Comment contribuer ?

Les contributions sont les bienvenues, peu importe votre niveau !

1. **Forkez** le projet.
2. **Créez une branche** pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`).
3. **Commitez** vos changements (`git commit -m 'Add some AmazingFeature'`).
4. **Pushez** sur la branche (`git push origin feature/AmazingFeature`).
5. Ouvrez une **Pull Request**.

Pour les suggestions majeures, n'hésitez pas à ouvrir une **Issue** pour en discuter d'abord !

---

## 📝 Licence

Ce projet est sous licence `MIT`. Vous pouvez l'utiliser, le modifier et le distribuer librement en me créditant !

---

*(c) JUIN 2026 - Neku - Développé avec 💖 pour la communauté des fans d'anime.*
