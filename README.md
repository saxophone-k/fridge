**English** | [Français](README.fr.md)

# CFX3 Fridge: control your Dometic CFX3 over Bluetooth, no account needed

An unofficial app for Dometic CFX3 coolers. It runs in your phone's browser and talks straight to your fridge over Bluetooth.

**No account. No subscription. No Dometic server. Works with no cell signal.**

👉 **[Open the app](https://saxophone-k.github.io/fridge/)** (follow the setup below first): `https://saxophone-k.github.io/fridge/`

![The app: main screen, setting the temperature, history and settings](screenshots.png)

## Why this exists

Dometic is replacing its old Mobile Cooling app with a new one that asks you to register an account. We bought fridges we could monitor and control with our phones. This keeps it that way.

## What it does

- Shows the temperature, and warns you if the lid is open or the fridge reports a fault
- Sets the temperature
- Turns the fridge and the ice maker on or off
- Sets the battery protection level
- Shows the temperature history (hour, day, week)
- Shows the voltage and power use when running on DC

## Will it work with my fridge?

| Fridge | Status |
|---|---|
| CFX3 55IM | ✅ Tested on one real fridge (firmware V1.300) |
| CFX3 25, 35, 45, 55, 100 (one compartment) | 🤞 Should work, not tested by us. Tell us! |
| CFX3 75DZ, 95DZ (two compartments) | ⚠️ Not supported: it only shows the first compartment |
| CFX2, CFX5 and others | ❌ No, they speak a different Bluetooth language |

| Phone | Status |
|---|---|
| iPhone, Safari with the free beacio extension | ✅ Tested, also with no signal |
| Android, Chrome | 🤞 Should work, not tested by us |

The app sets temperatures from -22 °C to 10 °C.

## Setup on iPhone (about 5 minutes, once, with internet)

Needs iOS 18 or newer. Safari can't use Bluetooth on its own, so a free add-on called **beacio** does that part. It's made by someone else, not by us.

**1. Get beacio**
1. Install [beacio from the App Store](https://apps.apple.com/app/id6761301368).
2. **Open it once** and allow Bluetooth when the iPhone asks.

**2. Turn it on in Safari**
1. In **Safari** (not Chrome or Brave), open https://saxophone-k.github.io/fridge/
2. Tap the **page menu** button at the left of the address bar → **Manage Extensions** → turn on **beacio** → **Done**.
3. Tap the page menu again → **beacio** → **Always Allow…** and choose this website. You don't have to allow it everywhere.
4. If you see **Enable Web Bluetooth**, tap it.
5. Reload the page.

**3. Pair your fridge**
1. Close the Dometic app completely. The fridge only talks to one app at a time.
2. On the fridge, press ▲ or ▼ to open the menu, choose **Bluetooth**, then **PAIR**, then **OK**. The Bluetooth symbol blinks.
3. In the app, tap **Connect** and choose the name starting with **CFX3**. Accept if the iPhone asks to pair.

When the top right says **Live**, you're done. Next time, it connects by itself.

**4. Optional: an icon on your Home Screen**

Safari's own "Add to Home Screen" app mode won't work, because add-ons don't run there. Use Apple's **Shortcuts** app instead:
1. In **Shortcuts**, tap **+** and add the action **Open URLs**.
2. Paste this address: `x-safari-https://saxophone-k.github.io/fridge/`
3. Name it, then choose **Add to Home Screen**.

## Setup on Android (not tested yet)

1. In **Chrome**, open https://saxophone-k.github.io/fridge/
2. Close the Dometic app, and put the fridge in **PAIR** mode (step 3 above).
3. Tap **Connect** and choose your fridge.

You may have to choose it from the list each time.

## Before you go off-grid

1. Open the app once **with internet**.
2. Go to ☰ → **Devices** → **Manage** → **Diagnostics**. **Opens offline** must say **Yes**. If not, reload the page.
3. Try it at home in Airplane Mode, with Bluetooth on.

Safari may delete the saved page if you don't use it for about a week, so do this before each trip.

## Something's not working?

| Problem | Try this |
|---|---|
| No list appears when I tap Connect | Open the beacio app once and allow Bluetooth. In Safari: page menu → beacio → **Enable Web Bluetooth**. Reload. |
| My fridge isn't in the list | Close every other app that uses the fridge, wait a minute, then put it in **PAIR** mode again. |
| "Can't find the fridge" | Get closer and wait a minute. The fridge hides for a bit after a disconnect. |
| Another app can't connect | Tap **Disconnect** in ☰ → Devices, and close beacio. |
| Still stuck | Open an [issue](https://github.com/saxophone-k/fridge/issues) with your fridge model, your phone and the log (☰ → Devices → Manage → Diagnostics → **Copy log**). The log doesn't contain your serial number or WiFi password. |

## Good to know

- **Be careful with fridge firmware updates.** We don't know if a future one could break this.
- **Battery protection:** use Medium or High if the fridge runs on the battery that starts your vehicle. Low is for a separate battery.
- **Privacy:** this app has no analytics and never sends your fridge's data anywhere. GitHub, which hosts the page, sees visits like any website host. beacio has [its own privacy policy](https://beacio.com/privacy), and says it reports which websites use Bluetooth.
- **No warranty.** This is a hobby project. The fridge's own screen is always right, so check it before trusting your food to this app.

## Thanks

This stands on the work of people who decoded the fridge's Bluetooth language:
[philippe-a11y](https://github.com/philippe-a11y/home-assistant-dometic-cfx), [phil-gao](https://github.com/phil-gao/cfx3-ble-logger) and [icodeforyou](https://github.com/icodeforyou/ha-dometic-ddm).

## License

[MIT](LICENSE): use it, copy it, change it, share it. The font is [Cabin](LICENSE-FONT.txt) (SIL Open Font License).

Not made, approved or supported by Dometic. The Dometic name and logo belong to Dometic and aren't covered by the MIT License.
