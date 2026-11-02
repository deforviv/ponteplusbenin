# Formulaire d'inscription Flutter

Application mobile Flutter contenant un écran d'inscription avec validation :
nom, e-mail, mot de passe, confirmation et acceptation des conditions.

## Lancer l'application

Prérequis : [Flutter](https://docs.flutter.dev/get-started/install) avec un
émulateur Android, un simulateur iOS ou un appareil connecté.

```sh
cd inscription_app
flutter create .
flutter pub get
flutter run
```

`flutter create .` génère les dossiers natifs (`android/`, `ios/`, etc.) sans
écraser les fichiers existants.

## Tester

```sh
flutter test
```

Le formulaire n'envoie aucune donnée pour l'instant. Pour le connecter à une
API ou à Firebase, complétez la méthode `_submit()` dans `lib/main.dart`.
