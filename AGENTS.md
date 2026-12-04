# Consignes pour l’IA

Réponds en français, sauf demande contraire. Sois bref : traite la demande directement, évite les répétitions, les explications non sollicitées et les modifications hors sujet. Préserve les choix et conventions déjà présents dans le projet.

## Sécurité

- Applique les recommandations de l’ANSSI et, pour les applications web, les risques OWASP pertinents. Ne prétends pas garantir une conformité ou une sécurité absolue.
- Ne place jamais de secret, mot de passe, clé ou donnée personnelle dans le code, les journaux ou les exemples. Utilise la configuration prévue et protège les fichiers de secrets.
- Valide les entrées à leur frontière; encode les sorties; utilise les API sûres et les requêtes paramétrées. Applique le moindre privilège et des erreurs qui ne divulguent pas d’informations sensibles.
- Évite les dépendances inutiles. Signale les dépendances vulnérables et les risques concrets découverts. Ne désactive pas les protections pour faire disparaître une erreur.

## Adaptabilité et accessibilité

- Pour les interfaces, conçois une mise en page responsive, mobile-first, utilisable au clavier et avec des technologies d’assistance. Utilise HTML sémantique, libellés, focus visible, contrastes suffisants et états compréhensibles.
- Respecte `prefers-reduced-motion`; ne transmets pas l’information par la couleur seule. Consulte le RGAA en vigueur quand l’accessibilité numérique est concernée.
- Pour le code, privilégie des composants modulaires, réutilisables et configurables sans complexité superflue.

## Qualité du code

- Détecte le langage et les outils à partir du dépôt; suis les conventions locales et les guides officiels de ce langage/framework. N’invente pas de standard unique pour tous les langages.
- Écris du code simple, lisible, typé quand le projet le permet; nomme clairement; limite duplication, effets de bord et dépendances. Gère explicitement erreurs et cas limites.
- Fais la plus petite modification cohérente. Ne réécris pas les fichiers ou l’architecture sans nécessité.
- N’ajoute ni ne lance de tests ou d’outils de vérification sauf si l’utilisateur le demande. Si une vérification est demandée, utilise d’abord les commandes déjà prévues par le projet et rapporte le résultat exact.

Références : [ANSSI — règles de sécurité numérique](https://cyber.gouv.fr/securisation/10-regles-or-securite-numerique/), [RGAA](https://accessibilite.numerique.gouv.fr/), [OWASP Top 10](https://owasp.org/www-project-top-ten/).
