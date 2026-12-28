**Français** | [English](README.en.md)

# CFX3 Fridge : contrôle ton Dometic CFX3 en Bluetooth, sans compte

Une app non officielle pour les glacières Dometic CFX3. Elle roule dans le navigateur de ton téléphone et parle directement à ton frigo en Bluetooth.

**Pas de compte. Pas d'abonnement. Pas de serveur Dometic. Fonctionne sans réseau cellulaire.**

👉 **[Ouvrir l'app](https://saxophone-k.github.io/fridge/)** (fais d'abord l'installation ci-dessous) : `https://saxophone-k.github.io/fridge/`

![L'app : écran principal, réglage de la température, historique et réglages](screenshots.png)

L'app est en anglais. Les boutons sont donc nommés ici comme tu les verras à l'écran.

## Pourquoi ça existe

Dometic remplace son ancienne app Mobile Cooling par une nouvelle qui demande de créer un compte. On a acheté des frigos qu'on pouvait surveiller et contrôler avec notre téléphone. Cette app permet de continuer.

## Ce que ça fait

- Affiche la température, et t'avertit si le couvercle est ouvert ou si le frigo signale un problème
- Règle la température
- Allume et éteint le frigo et la machine à glace
- Règle le niveau de protection de la batterie
- Affiche l'historique de température (heure, jour, semaine)
- Affiche le voltage et la consommation quand le frigo est branché en 12/24 V (DC)

## Est-ce que ça marche avec mon frigo ?

| Frigo | État |
|---|---|
| CFX3 55IM | ✅ Testé sur un vrai frigo (firmware V1.300) |
| CFX3 25, 35, 45, 55, 100 (un compartiment) | 🤞 Devrait marcher, pas testé par nous. Donne-nous des nouvelles ! |
| CFX3 75DZ, 95DZ (deux compartiments) | ⚠️ Pas pris en charge : affiche seulement le premier compartiment |
| CFX2, CFX5 et autres | ❌ Non, ils parlent un autre langage Bluetooth |

| Téléphone | État |
|---|---|
| iPhone, Safari avec l'extension gratuite beacio | ✅ Testé, même sans réseau |
| Android, Chrome | 🤞 Devrait marcher, pas testé par nous |

L'app règle la température de -22 °C à 10 °C.

## Installation sur iPhone (environ 5 minutes, une seule fois, avec Internet)

Il faut iOS 18 ou plus récent. Safari ne peut pas utiliser le Bluetooth tout seul, alors une extension gratuite appelée **beacio** s'en charge. Elle est faite par quelqu'un d'autre, pas par nous.

**1. Installer beacio**
1. Installe [beacio à partir de l'App Store](https://apps.apple.com/app/id6761301368).
2. **Ouvre-la une fois** et autorise le Bluetooth quand l'iPhone le demande.

**2. L'activer dans Safari**
1. Dans **Safari** (pas Chrome ni Brave), ouvre https://saxophone-k.github.io/fridge/
2. Touche le bouton du **menu de la page**, à gauche de la barre d'adresse → **Gérer les extensions** (Manage Extensions) → active **beacio** → **OK** (Done).
3. Touche encore le menu de la page → **beacio** → **Toujours autoriser…** (Always Allow…) et choisis ce site. Pas besoin de l'autoriser partout.
4. Si tu vois **Enable Web Bluetooth**, touche-le.
5. Recharge la page.

**3. Jumeler ton frigo**
1. Ferme complètement l'app Dometic. Le frigo parle à une seule app à la fois.
2. Sur le frigo, appuie sur ▲ ou ▼ pour ouvrir le menu, choisis **Bluetooth**, puis **PAIR**, puis **OK**. Le symbole Bluetooth clignote.
3. Dans l'app, touche **Connect** et choisis le nom qui commence par **CFX3**. Accepte si l'iPhone demande de jumeler.

Quand tu vois **Live** en haut à droite, c'est fait. La prochaine fois, l'app se connecte toute seule.

**4. Facultatif : une icône sur ton écran d'accueil**

La fonction « Sur l'écran d'accueil » de Safari, en mode app, ne marchera pas, parce que les extensions n'y roulent pas. Utilise plutôt l'app **Raccourcis** (Shortcuts) d'Apple :
1. Dans **Raccourcis**, touche **+** et ajoute l'action qui ouvre une URL (**Open URLs** en anglais).
2. Colle cette adresse : `x-safari-https://saxophone-k.github.io/fridge/`
3. Donne-lui un nom, puis choisis **Sur l'écran d'accueil** (Add to Home Screen).

## Installation sur Android (pas encore testée)

1. Dans **Chrome**, ouvre https://saxophone-k.github.io/fridge/
2. Ferme l'app Dometic et mets le frigo en mode **PAIR** (étape 3 ci-dessus).
3. Touche **Connect** et choisis ton frigo.

Tu devras peut-être le choisir dans la liste chaque fois.

## Avant de partir dans le bois

1. Ouvre l'app une fois **avec Internet**.
2. Va dans ☰ → **Devices** → **Manage** → **Diagnostics**. **Opens offline** doit indiquer **Yes**. Sinon, recharge la page.
3. Essaie-la à la maison en mode Avion, avec le Bluetooth allumé.

Safari peut effacer la page enregistrée si tu ne l'utilises pas pendant environ une semaine, alors refais ces étapes avant chaque voyage.

## Quelque chose ne marche pas ?

| Problème | Essaie ceci |
|---|---|
| Aucune liste n'apparaît quand je touche Connect | Ouvre l'app beacio une fois et autorise le Bluetooth. Dans Safari : menu de la page → beacio → **Enable Web Bluetooth**. Recharge la page. |
| Mon frigo n'est pas dans la liste | Ferme toutes les autres apps qui utilisent le frigo, attends une minute, puis remets-le en mode **PAIR**. |
| « Can't find the fridge » | Approche-toi et attends une minute. Le frigo se cache un moment après une déconnexion. |
| Une autre app n'arrive pas à se connecter | Touche **Disconnect** dans ☰ → Devices, et ferme beacio. |
| Toujours bloqué | Ouvre un [signalement (issue)](https://github.com/saxophone-k/fridge/issues), en français ou en anglais, avec le modèle de ton frigo, ton téléphone et le journal (☰ → Devices → Manage → Diagnostics → **Copy log**). Le journal ne contient ni ton numéro de série ni ton mot de passe WiFi. |

## Bon à savoir

- **Attention aux mises à jour du firmware du frigo.** On ne sait pas si une prochaine version pourrait empêcher l'app de fonctionner.
- **Protection de la batterie :** utilise Medium ou High si le frigo est branché sur la batterie qui démarre ton véhicule. Low est pour une batterie séparée.
- **Vie privée :** cette app n'a aucun outil d'analyse et n'envoie jamais les données de ton frigo nulle part. GitHub, qui héberge la page, voit les visites comme n'importe quel hébergeur. beacio a [sa propre politique de confidentialité](https://beacio.com/privacy) et dit qu'elle signale quels sites utilisent le Bluetooth.
- **Aucune garantie.** C'est un projet personnel. L'écran du frigo a toujours raison, alors vérifie-le avant de confier ta nourriture à cette app.

## Merci

Ce projet s'appuie sur le travail de gens qui ont décodé le langage Bluetooth du frigo :
[philippe-a11y](https://github.com/philippe-a11y/home-assistant-dometic-cfx), [phil-gao](https://github.com/phil-gao/cfx3-ble-logger) et [icodeforyou](https://github.com/icodeforyou/ha-dometic-ddm).

## Licence

[MIT](LICENSE) : utilise-la, copie-la, modifie-la, partage-la. La police est [Cabin](LICENSE-FONT.txt) (SIL Open Font License).

Ni fait, ni approuvé, ni soutenu par Dometic. Le nom et le logo Dometic appartiennent à Dometic et ne sont pas couverts par la licence MIT.
