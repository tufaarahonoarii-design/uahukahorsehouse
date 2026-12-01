# Site web : Le Ua-Huka Horse House

Site vitrine statique (HTML/CSS/JS, aucune dépendance, aucun build), tiré de la brochure.

```
index.html            toute la page (sections : accueil, à propos, chambres, restauration,
                      activités, espaces communs, tarifs & règlement, contact)
assets/css/style.css  styles (couleurs de la brochure en variables en haut du fichier)
assets/js/main.js     menu mobile + agrandissement des photos
assets/img/           photos extraites de la brochure
```

## Modifier
- Un texte : le chercher dans `index.html` et le remplacer.
- Une photo : remplacer le fichier dans `assets/img/` en gardant le même nom.
- Les tarifs ne sont pas sur le site : ils sont calculés par le moteur de réservation.
  Si l'adresse du moteur change, la remplacer partout dans `index.html` (10 liens).

## Mettre en ligne gratuitement (GitHub Pages)
1. Créer un dépôt **public** sur GitHub, par ex. `ua-huka-horse-house`.
2. Y déposer le **contenu** de ce dossier (`index.html` à la racine).
3. Settings → Pages → Source : *Deploy from a branch* → `main` / `(root)` → Save.
4. Le site est en ligne en 1 à 2 minutes sur `https://<compte>.github.io/ua-huka-horse-house/`.

Alternative sans Git : glisser-déposer ce dossier sur https://app.netlify.com/drop (gratuit).
Un nom de domaine personnalisé (ex. `uahukahorsehouse.com`, ~1 500 XPF/an) peut être branché ensuite.
