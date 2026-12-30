# Android og nettbrett

> Ta imot UAVcast-Pro-telemetri og live video på en Android-telefon eller et nettbrett med QGroundControl, over Wi-Fi eller 4G via VPN, pluss nettleseralternativet for iPad.

QGroundControl for Android tar imot UAVcast-Pro-telemetri på UDP 14550 og video på UDP 5600, akkurat som skrivebordsversjonen. Over 4G installerer du appen Tailscale eller ZeroTier på nettbrettet, slik at dronen kan nå det.

## Sett opp QGroundControl på Android

1. Installer **QGroundControl** fra [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol).

2. Koble nettbrettet til nettverket dronen sender til:

   - **Samme Wi-Fi**: finn nettbrettets IP under **Settings → Wi-Fi → (ditt nettverk) → Advanced** eller lignende.
   - **Over 4G**: installer [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one)- eller [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn)-appen, bli med i samme nettverk som dronen (se [VPN](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/vpn/)), og noter nettbrettets VPN-adresse.

3. På dronen legger du til et mål under [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/) med nettbrettets IP, og slår på **Aktiver telemetri** og **Aktiver video**.

4. Åpne QGroundControl. Fartøyet vises når telemetrien kommer frem.

5. For video: **Q**-ikonet → **Application Settings** → **Video** (i eldre versjoner, seksjonen **Video** under **General**), sett **Source** til **UDP h.264 Video Stream** og kontroller at UDP-adressen bruker port `5600`.

Når det fungerer, viser **Fly**-visningen dronen på kartet med flymodus og batteri i verktøylinjen, og kamerabildet i det lille videovinduet i hjørnet. Trykk på vinduet for å bytte mellom video og kart.

> **Hold VPN-appen tilkoblet**
>
> Android kan stoppe VPN-apper i bakgrunnen for å spare batteri. Unnta ZeroTier eller Tailscale fra batterioptimalisering, og hold VPN-en påslått under flyging.

Detaljer om videoinnstillingene, modus for lav forsinkelse og vanlige problemer finner du på [QGroundControl-siden](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/qgroundcontrol/).

## iPad, iPhone og andre enheter: bruk nettleseren

UAVcast-Pro-webgrensesnittet kjører i alle moderne nettlesere. På en iPad eller telefon åpner du `http://<drone-ip>` (VPN-adressen over 4G) og bruker [Flykart](https://docs.uavmatrix.com/nb/uavcast-pro/flight-map/): live kart, cockpit-HUD, kameravideo, armering/avarmering og RTL. Videoen der er den direkte forhåndsvisningen (WebRTC), så nettleseren må nå port 8889 på dronen.

## Vanlige problemer

| Symptom | Løsning |
| --- | --- |
| Fartøyet vises aldri over 4G | VPN-appen på nettbrettet er av, eller målet bruker Wi-Fi-IP-en. Bruk nettbrettets VPN-adresse. |
| Virker til skjermen slås av | Android satte VPN-appen på pause. Slå av batterioptimalisering for den. |
| Telemetri fungerer, men ingen video | Kontroller **Aktiver video**, kameraet og videokildeinnstillingene i QGroundControl. |

Source: https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/android/
