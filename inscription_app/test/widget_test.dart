import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:inscription_app/main.dart';

Future<void> _tapVisible(WidgetTester tester, Finder finder) async {
  await tester.ensureVisible(finder);
  await tester.pumpAndSettle();
  await tester.tap(finder);
  await tester.pump();
}

void main() {
  testWidgets('affiche les erreurs quand le formulaire est vide', (
    tester,
  ) async {
    await tester.pumpWidget(const InscriptionApp());

    await _tapVisible(tester, find.byKey(const Key('submitButton')));

    expect(find.text('Veuillez saisir votre nom.'), findsOneWidget);
    expect(find.text('Veuillez saisir votre adresse e-mail.'), findsOneWidget);
    expect(find.text('Veuillez choisir un mot de passe.'), findsOneWidget);
    expect(find.text('Veuillez confirmer votre mot de passe.'), findsOneWidget);
    expect(
      find.text('Vous devez accepter les conditions pour continuer.'),
      findsOneWidget,
    );
  });

  testWidgets('signale des mots de passe différents', (tester) async {
    await tester.pumpWidget(const InscriptionApp());

    await tester.enterText(
      find.byKey(const Key('passwordField')),
      'Secret123',
    );
    await tester.enterText(
      find.byKey(const Key('confirmPasswordField')),
      'Secret124',
    );
    await _tapVisible(tester, find.byKey(const Key('submitButton')));

    expect(find.text('Les mots de passe ne correspondent pas.'), findsOneWidget);
  });

  testWidgets('valide une inscription complète', (tester) async {
    await tester.pumpWidget(const InscriptionApp());

    await tester.enterText(find.byKey(const Key('nameField')), 'Marie Dupont');
    await tester.enterText(
      find.byKey(const Key('emailField')),
      'marie@exemple.fr',
    );
    await tester.enterText(
      find.byKey(const Key('passwordField')),
      'Secret123',
    );
    await tester.enterText(
      find.byKey(const Key('confirmPasswordField')),
      'Secret123',
    );
    await _tapVisible(tester, find.byKey(const Key('termsCheckbox')));
    await _tapVisible(tester, find.byKey(const Key('submitButton')));
    await tester.pumpAndSettle();

    expect(find.text('Bienvenue, Marie !'), findsOneWidget);
  });
}
