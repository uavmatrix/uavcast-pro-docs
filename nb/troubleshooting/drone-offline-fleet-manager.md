# Dronen vises som frakoblet i Fleet Manager

> Paret drone står som Frakoblet eller Må pares på nytt i Fleet Manager? Sjekk internett på dronen, utgående port 8883, Flåtestyring i UAVcast-Pro og lisensen.

Dronen er paret, men Fleet Manager viser den som **Frakoblet** (grå på flåtekartet), telemetrien er frosset, eller den har merket **Må pares på nytt**.

Fleet Manager markerer en drone som frakoblet når den ikke har hørt noe fra den på 20 sekunder. Dronen snakker med Fleet Manager over en kryptert MQTT-forbindelse, på sin egen internettforbindelse.

| Det du ser | Sannsynlig årsak | Start på |
| --- | --- | --- |
| Frakoblet, og Flåtestyring i UAVcast-Pro viser Frakoblet | Dronen har ikke internett, eller port 8883 er blokkert | [Kontroll 1](https://docs.uavmatrix.com/nb/troubleshooting/drone-offline-fleet-manager/#check-1) |
| Merket Må pares på nytt, eller Denne dronen må pares på nytt | Dronen har et gammelt sertifikat | [Kontroll 2](https://docs.uavmatrix.com/nb/troubleshooting/drone-offline-fleet-manager/#check-2) |
| Frakoblet rett etter at du installerte eller tilbakestilte UAVcast-Pro | Paringen ble fjernet på dronen | [Kontroll 3](https://docs.uavmatrix.com/nb/troubleshooting/drone-offline-fleet-manager/#check-3) |
| På nett, men ingen posisjon eller batteri | Flykontrolleren er ikke koblet til UAVcast-Pro | [Kontroll 4](https://docs.uavmatrix.com/nb/troubleshooting/drone-offline-fleet-manager/#check-4) |

## Sjekk 1: Dronens forbindelse til Fleet Manager

1. Åpne UAVcast-Pro på dronen og gå til **Flåtestyring**. **Fleet-tilkobling** viser **Tilkoblet** eller **Frakoblet**, og **Sist tilkoblet**.
2. Hvis den er **Frakoblet**, sjekk at dronen har internett: raden **Mobilnett** på dashbordet, eller `curl -I https://fleet-manager.uavmatrix.com` på enheten. Fiks forbindelsen først med [Modemet har ikke internett](https://docs.uavmatrix.com/nb/troubleshooting/modem-no-internet/).
3. Dronen må kunne åpne en **utgående TCP-forbindelse på port 8883** (MQTT over TLS). Noen bedriftsnettverk, offentlig Wi-Fi og enkelte IoT-SIM-abonnement tillater bare webporter. Prøv et annet nettverk, eller be leverandøren åpne 8883.
4. Sjekk dato og klokkeslett på enheten med `date`. Forbindelsen bruker sertifikater, og de feiler på en enhet med feil klokke.
5. Sjekk at lisensen på dronen fortsatt er aktiv (**App → Lisensbehandler**).

## Sjekk 2: Må pares på nytt

Fleet Manager endret hvordan droner kobler seg til, og droner som var paret før den endringen, må pares én gang til. Ingenting går tapt: dronen beholder navnet og historikken sin, og du trenger ikke fjerne den i Fleet Manager.

1. I UAVcast-Pro på dronen åpner du **Flåtestyring**, trykker på **Koble fra Fleet**, og bekrefter.
2. Trykk på **Koble til Fleet Manager**. En 8-sifret **Paringskode** vises med en nedtelling.
3. I Fleet Manager går du til **Flåte → Par enhet**, velger organisasjonen og skriver inn koden.

## Sjekk 3: Dronen mistet paringen

En ny installasjon med databasetilbakestilling, **Tilbakestill database** eller **Koble fra Fleet** fjerner paringen på dronen, så den slutter å rapportere. Par den på nytt som i sjekk 2. Paring til samme organisasjon gjenbruker den eksisterende oppføringen for dronen.

## Sjekk 4: På nett, men ingen telemetri

Posisjon, batteri og flymodus kommer fra flykontrolleren. Hvis dronen er på nett, men feltene er tomme, kan UAVcast-Pro ikke høre flykontrolleren ennå: se [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/nb/troubleshooting/no-mavlink-heartbeat/).

## Fortsatt frakoblet?

[Last ned loggene](https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/) fra dronen med **Alle logger** valgt, og send dem til **[support@uavmatrix.com](mailto:support@uavmatrix.com)** sammen med navnet på dronen og organisasjonen. Flere problemer med Fleet Manager er omtalt i [Feilsøking i Fleet Manager](https://docs.uavmatrix.com/nb/fleet-manager/troubleshooting/).

Se også: [Paring med Fleet Manager i UAVcast-Pro](https://docs.uavmatrix.com/nb/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/nb/troubleshooting/drone-offline-fleet-manager/
