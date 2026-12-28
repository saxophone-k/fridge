**Français** | [English](README.en.md)

# CFX3 Fridge : contrôlez votre Dometic CFX3 en Bluetooth.

Une app non officielle pour les Dometic CFX3. Elle roule dans le navigateur de votre iPhone et parle directement à votre frigo en Bluetooth.

**Pas de compte. Pas d'abonnement. Pas de serveur Dometic. Pas de futurs abonnements. Pas d'emmerdification.**

👉 **[Ouvrir l'app](https://saxophone-k.github.io/fridge/)** (faire d'abord l'installation ci-dessous) : `https://saxophone-k.github.io/fridge/`

![L'app : écran principal, réglage de la température, historique et réglages](screenshots.png)

L'app est en anglais. Les boutons sont donc nommés ici comme ils apparaitront à l'écran.

## Pourquoi ça existe

Dometic remplace son ancienne app Mobile Cooling par une nouvelle qui demande de créer un compte. On trouvait que ça sentait l'emmerdification (ouverture de compte, connexion aux serveurs requise, publicités ciblées, abonnements payants futurs, options cachées derrière de spaywalls, etc.) La Dometic a été vendu initialement avec la possibilité de surveiller et contrôler la température avec le téléphone. Cette app permet de continuer d'offrir ses services, gratuitement.

## Ce que ça fait

- Pratiquement la même apparence et les mêmes réglages que l'app d'origine

## Est-ce que ça marche avec mon frigo ?

| Frigo | État |
|---|---|
| CFX3 55IM | ✅ Testé sur un vrai frigo (firmware V1.300) |
| CFX3 25, 35, 45, 55, 100 (un compartiment) | 🤞 Devrait marcher, pas testé. |
| CFX3 75DZ, 95DZ (deux compartiments) | ⚠️ Pas pris en charge : affiche seulement le premier compartiment |
| CFX2, CFX5 et autres | ❌ Non, ils parlent un autre langage Bluetooth |

| Téléphone | État |
|---|---|
| iPhone, Safari avec l'extension gratuite beacio | ✅ Testé, même sans réseau |
| Android, Chrome | 🤞 Devrait marcher, pas testé |

L'app règle la température de -22 °C à 10 °C.

## Installation sur iPhone (environ 5 minutes, une seule fois, avec Internet)

Il faut iOS 18 ou plus récent. Safari ne peut pas utiliser le Bluetooth tout seul, alors une extension gratuite appelée **beacio** s'en charge. Elle est faite par quelqu'un d'autre, pas par nous.

**1. Installer beacio**
1. Installez [beacio à partir de l'App Store](https://apps.apple.com/app/id6761301368).
2. **Ouvrez-la une fois** et autorisez le Bluetooth quand l'iPhone le demande.

**2. L'activer dans Safari**
1. Dans **Safari** (pas Chrome ou autre), ouvrez https://saxophone-k.github.io/fridge/
2. Touchez le bouton du **menu de la page**, à gauche de la barre d'adresse → **Gérer les extensions** (Manage Extensions) → activez **beacio** → **OK** (Done).
3. Touchez encore le menu de la page → **beacio** → **Toujours autoriser…** (Always Allow…) et choisissez ce site. Pas besoin de l'autoriser partout.
4. Si vous voyez **Enable Web Bluetooth**, touchez-le.
5. Recharge la page.

**3. Jumeler ton frigo**
1. Fermez complètement l'app Dometic. Le frigo parle à une seule app à la fois.
2. Sur le frigo, appuyez sur ▲ ou ▼ pour ouvrir le menu, choisissez **Bluetooth**, puis **PAIR**, puis **OK**. Le symbole Bluetooth clignote.
3. Dans l'app, touchez **Connect** et choisis le nom qui commence par **CFX3**. Accepte si l'iPhone demande de jumeler.

Quand vous voyez **Live** en haut à droite, c'est fait. La prochaine fois, l'app se connecte toute seule.

**4. Facultatif : une icône sur ton écran d'accueil**

La fonction « Sur l'écran d'accueil » de Safari, en mode app, ne marchera pas, parce que les extensions n'y roulent pas. Utilisez plutôt l'app **Raccourcis** (Shortcuts) d'Apple :
1. Dans **Raccourcis (Shortcuts)**, touchez **+** et ajoutez l'action qui ouvre une URL (**Open URLs** en anglais).
2. Collez cette adresse : `x-safari-https://saxophone-k.github.io/fridge/`
3. Donnez-lui un nom, puis choisissez **Sur l'écran d'accueil** (Add to Home Screen).

## Installation sur Android (pas encore testée)

1. Dans **Chrome**, ouvrez https://saxophone-k.github.io/fridge/
2. Fermez l'app Dometic et mettez le frigo en mode **PAIR** (étape 3 ci-dessus).
3. Touchez **Connect** et choisissez votre frigo.

Vous devrez peut-être le choisir dans la liste chaque fois.

## Avant de partir hors réseau cellulaire

1. Ouvrez l'app une fois **avec Internet**.
2. Allez dans ☰ → **Devices** → **Manage** → **Diagnostics**. **Opens offline** doit indiquer **Yes**. Sinon, recharge la page.
3. Essayez-la à la maison en mode Avion, avec le Bluetooth allumé.

Safari peut effacer la page enregistrée si vous ne l'utilisez pas pendant environ une semaine, alors refaites ces étapes avant chaque voyage.

## Quelque chose ne marche pas ?

| Problème | Essayez ceci |
|---|---|
| Aucune liste n'apparaît quand je touche Connect | Ouvrez l'app beacio une fois et autorisez le Bluetooth. Dans Safari : menu de la page → beacio → **Enable Web Bluetooth**. Rechargez la page. |
| Mon frigo n'est pas dans la liste | Fermez toutes les autres apps qui utilisent le frigo, attendez une minute, puis remettez-le en mode **PAIR**. |
| « Can't find the fridge » | Approchez-vous et attendez une minute. Le frigo se cache un moment après une déconnexion. |
| Une autre app n'arrive pas à se connecter | Touchez **Disconnect** dans ☰ → Devices, et ferme beacio. |

## Bon à savoir

- **Attention aux mises à jour du firmware du frigo.** On ne sait pas si une prochaine version pourrait empêcher l'app de fonctionner.
- **Vie privée :** cette app n'a aucun outil d'analyse et n'envoie jamais les données de votre frigo nulle part. GitHub, qui héberge la page, voit les visites comme n'importe quel hébergeur. beacio a [sa propre politique de confidentialité](https://beacio.com/privacy) et dit qu'elle signale quels sites utilisent le Bluetooth.
- **Aucune garantie.** C'est un projet personnel. L'écran du frigo a toujours raison, alors vérifiez-le avant de confier ta nourriture à cette app.

## Merci

Ce projet s'appuie sur le travail de gens qui ont décodé le langage Bluetooth du frigo :
[philippe-a11y](https://github.com/philippe-a11y/home-assistant-dometic-cfx), [phil-gao](https://github.com/phil-gao/cfx3-ble-logger) et [icodeforyou](https://github.com/icodeforyou/ha-dometic-ddm).

## Licence

[MIT](LICENSE) : utilise-la, copie-la, modifie-la, partage-la. La police est [Cabin](LICENSE-FONT.txt) (SIL Open Font License).

Ni fait, ni approuvé, ni soutenu par Dometic. Le nom et le logo Dometic appartiennent à Dometic et ne sont pas couverts par la licence MIT.
