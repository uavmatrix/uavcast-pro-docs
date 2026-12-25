# Android og tablets

> Modtag UAVcast-Pro-telemetri og live video på en Android-telefon eller -tablet med QGroundControl, over Wi-Fi eller 4G via en VPN, plus browserløsningen til iPad.

QGroundControl til Android modtager UAVcast-Pro-telemetri på UDP 14550 og video på UDP 5600, præcis som desktop-versionen. Over 4G installerer du Tailscale- eller ZeroTier-appen på tabletten, så dronen kan nå den.

## Opsæt QGroundControl på Android

1. Installér **QGroundControl** fra [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol).

2. Forbind tabletten til netværket, som dronen sender til:

   - **Samme Wi-Fi**: find tablettens IP under **Settings → Wi-Fi → (dit netværk) → Advanced** eller lignende.
   - **Over 4G**: installér [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) eller [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn)-appen, tilslut det samme netværk som dronen (se [VPN](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/vpn/)), og notér tablettens VPN-adresse.

3. På dronen tilføjer du en destination på [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/) med tablettens IP, og **Aktivér telemetri** og **Aktivér video** er slået til.

4. Åbn QGroundControl. Køretøjet vises, når telemetrien kommer frem.

5. Til video: **Q**-ikonet → **Application Settings** → **Video** (i ældre versioner sektionen **Video** under **General**), sæt **Source** til **UDP h.264 Video Stream**, og kontrollér at UDP-adressen bruger port `5600`.

Når det virker, viser visningen **Fly** dronen på kortet med dens flyvetilstand og batteri i værktøjslinjen, og kamerabilledet i det lille videovindue i hjørnet. Tryk på vinduet for at skifte mellem video og kort.

> **Hold VPN-appen forbundet**
>
> Android kan stoppe VPN-apps i baggrunden for at spare batteri. Undtag ZeroTier eller Tailscale fra batterioptimering, og hold VPN’et tændt under flyvning.

Detaljer om videoindstillinger, lav latenstilstand og almindelige problemer står på [QGroundControl-siden](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/qgroundcontrol/).

## iPad, iPhone og andre enheder: brug browseren

UAVcast-Pro-webgrænsefladen kører i enhver moderne browser. På en iPad eller telefon åbner du `http://<drone-ip>` (VPN-adressen over 4G) og bruger [Flykort](https://docs.uavmatrix.com/da/uavcast-pro/flight-map/): live kort, cockpit-HUD, kameravideo, arm/afarm og RTL. Videoen dér er live-forhåndsvisningen (WebRTC), så browseren skal kunne nå port 8889 på dronen.

## Almindelige problemer

| Symptom | Løsning |
| --- | --- |
| Køretøjet vises aldrig over 4G | VPN-appen på tabletten er slået fra, eller destinationen bruger Wi-Fi-IP’en. Brug tablettens VPN-adresse. |
| Virker, indtil skærmen slukker | Android satte VPN-appen på pause. Slå batterioptimering fra for den. |
| Telemetri virker, ingen video | Tjek **Aktivér video**, kameraet og videokildens indstillinger i QGroundControl. |

Source: https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/android/
