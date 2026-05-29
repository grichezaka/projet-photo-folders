# Photo Folders

Application mobile realisee avec Expo et React Native. Le but est de prendre des photos, les consulter dans une galerie, puis les classer dans des folders.

## Fonctionnalites

- Vue `Camera` : prise de photo avec la camera du telephone.
- Vue `Pictures` : affichage de toutes les photos sauvegardees.
- Selection d'une photo : affichage en grand, choix d'un folder, bouton `Add`, bouton de suppression.
- Vue `Folders` : liste des folders existants et creation d'un nouveau folder.
- Detail d'un folder : affichage des photos du folder, selection d'une photo et bouton `Remove`.
- Une photo ne peut etre ajoutee qu'a un seul folder a la fois.
- Les donnees sont gardees localement avec Redux Persist.
- Les fichiers photos sont copies dans le stockage persistant de l'application avec Expo FileSystem.

## Technologies utilisees

- Expo
- React Native
- React Navigation avec bottom tabs
- Redux Toolkit
- Redux Persist
- AsyncStorage
- Expo Camera
- Expo FileSystem
- Ionicons

## Installation

Installer les dependances :

```bash
npm install
```

Lancer le projet :

```bash
npx expo start
```

Pour tester sur telephone avec Expo Go, lancer en tunnel :

```bash
npx expo start --tunnel --clear
```

Ensuite, scanner le QR code avec Expo Go ou avec l'app Camera de l'iPhone.

## Organisation du code

```text
src/
  components/     composants reutilisables
  navigation/     configuration des tabs
  screens/        vues principales de l'application
  store/          store Redux, reducers et selectors
  styles/         couleurs et espacements communs
  utils/          fonctions liees aux fichiers photos
```

## Detail des vues

`CameraScreen` gere la permission camera et la prise de photo.

`GalleryScreen` affiche toutes les photos, permet de voir une photo en grand, de l'ajouter a un folder ou de la supprimer.

`FoldersScreen` permet de creer un folder, d'ouvrir un folder, de voir ses photos et de retirer une photo du folder.

## Remarques

Les photos prises par la camera sont d'abord creees dans le cache par Expo. Elles sont ensuite copiees dans le dossier persistant de l'application pour pouvoir rester disponibles apres redemarrage.

Le store garde les informations utiles : liste des photos, lien local vers le fichier, folder associe et liste des folders.
