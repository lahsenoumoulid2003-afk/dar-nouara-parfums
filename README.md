# Dar Nouara – site de parfums (démo)

Site statique en HTML, CSS et JavaScript. Les parfums viennent de `perfumes.json`.

## Modifier les parfums

Ouvrez `perfumes.json` et changez le nom, les notes, le prix ou la couleur (`color`) d'un parfum. Le flacon prend la couleur du parfum sélectionné.

Familles possibles pour `family` : `floral`, `frais`, `boise`, `oriental`.

## Voir le site sur votre ordinateur

Le fichier JSON ne se charge pas si vous ouvrez `index.html` directement (double-clic). Lancez un petit serveur dans ce dossier :

```
python -m http.server 8000
```

puis ouvrez http://localhost:8000.

## Mise en ligne

Le site est relié à Netlify : chaque push sur la branche `main` met le site à jour automatiquement.
