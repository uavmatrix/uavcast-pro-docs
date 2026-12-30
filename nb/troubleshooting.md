# Feilsøking

> Fiks manglende video, ingen MAVLink-heartbeat, problemer med modem og VPN, lisensfeil og paring i Fleet Manager. Start med det du ser, og følg sjekkene.

Start med symptomet. Hver side under lister de mulige årsakene i den rekkefølgen de oppstår i felten, med nummererte sjekker som bruker de nøyaktige navnene fra grensesnittene i UAVcast-Pro og Fleet Manager.

> **Sjekk dashbordet først**
>
> Åpne **Dashbord** i UAVcast-Pro. Statuskortet oppsummerer dronen på én linje (**Alle systemer normale**, eller antall problemer og advarsler) og har en rad hver for **Flykontroller**, **Bakkestasjon**, **Mobilnett**, **VPN**, **RTK-korreksjoner**, **Video** og **Strømforsyning**. Den første røde raden er som regel stedet å starte.

![UAVcast-Pro-dashbord med statuskortet som viser 2 problemer: GPS uten fiks og VPN ikke tilkoblet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Dashbord → statuskort. Rader med problem blir røde og telles i problemmerket, her GPS (uten fiks) og VPN (ikke tilkoblet).*

## Finn symptomet ditt

| Hva du ser | Sannsynlig årsak | Gå til |
| --- | --- | --- |
| Telemetri virker, men videoområdet i QGroundControl eller Mission Planner er svart | **Aktiver video** er av for denne bakkestasjonen, feil IP-adresse, eller en brannmur | [Ingen video i bakkestasjonen](https://docs.uavmatrix.com/nb/troubleshooting/no-video-in-gcs/) |
| Videoen fryser, får grå flekker eller henger flere sekunder etter | Bitrate for høy for forbindelsen, eller nøkkelbilder for langt fra hverandre | [Hakkete eller forsinket video](https://docs.uavmatrix.com/nb/troubleshooting/choppy-or-delayed-video/) |
| Flykontroller-siden viser **Ingen heartbeat**, **Venter på enhet** eller **Finner baudrate** | Kabel, kabling, port eller baudrate | [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/nb/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro viser flykontrolleren som **Tilkoblet**, men bakkestasjonen venter | Telemetrien sendes ikke til bakkestasjonen, eller bakkestasjonen lytter ikke | [Ingen telemetri i bakkestasjonen](https://docs.uavmatrix.com/nb/troubleshooting/no-telemetry-in-gcs/) |
| **Ingen kameraer tilgjengelig** under **Velg kamera** | CSI-kamerastakken mangler, flatkabel, eller USB-kamera ikke sett | [Kamera ikke funnet](https://docs.uavmatrix.com/nb/troubleshooting/camera-not-detected/) |
| **Ugyldig lisensnøkkel**, **Maks antall aktiveringer er nådd** eller **Aktivering av lisensen mislyktes** | Feil nøkkel, ingen ledig enhetsplass, eller ingen internett | [Lisensen aktiveres ikke](https://docs.uavmatrix.com/nb/troubleshooting/license-activation-failed/) |
| Modemet viser signal og operatør, men ingenting laster | APN, nettverksprioritet eller data på SIM-kortet | [Modemet har ikke internett](https://docs.uavmatrix.com/nb/troubleshooting/modem-no-internet/) |
| Nettleseren når ikke `http://<device-ip>/` etter installasjonen | Feil adresse, tjenesten kjører ikke, eller porten er endret | [Nettgrensesnittet åpnes ikke](https://docs.uavmatrix.com/nb/troubleshooting/web-interface-wont-open/) |
| Installasjonsprogrammet stopper med en feil | 32-bit-OS, ingen internett, eller lite diskplass | [Installasjonen feiler](https://docs.uavmatrix.com/nb/troubleshooting/installation-fails/) |
| ZeroTier eller Tailscale sier tilkoblet, men du får ikke ping eller åpnet dronen | Medlemmet er ikke autorisert, feil nettverk, eller bakkestasjonen er ikke på VPN-en | [VPN når ikke dronen](https://docs.uavmatrix.com/nb/troubleshooting/vpn-cant-reach-drone/) |
| NTRIP-statusen er ikke **Strømmer korreksjoner**, eller fiksen når aldri **RTK fast** | Innstillinger for caster, GGA, eller en mottaker som ikke kan RTK | [RTK-korreksjoner kommer ikke frem](https://docs.uavmatrix.com/nb/troubleshooting/rtk-corrections-not-arriving/) |
| **For lav spenning – bruk en sterkere strømforsyning** eller **Redusert hastighet (varme eller strøm)** | Svak strømforsyning eller kabel, overoppheting | [Underspenning og strupning](https://docs.uavmatrix.com/nb/troubleshooting/undervoltage-and-throttling/) |
| Dronen er **Frakoblet** i Fleet Manager | Dronen har ikke internett, MQTT-porten er blokkert, eller den må pares på nytt | [Dronen er frakoblet i Fleet Manager](https://docs.uavmatrix.com/nb/troubleshooting/drone-offline-fleet-manager/) |
| **Ugyldig paringskode**, **Denne paringskoden er utløpt** eller **Lisensen eies ikke av noen medlemmer i denne organisasjonen** | Koden er skrevet feil eller er for gammel, eller lisensen eies av noen utenfor organisasjonen | [Paringskoden er ugyldig eller utløpt](https://docs.uavmatrix.com/nb/troubleshooting/pairing-code-invalid/) |

## Fortsatt fast?

1. [Samle loggfilene](https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/). Nedlastingen inneholder et `diagnostics.txt`-øyeblikksbilde av innstillingene og maskinvaren din, så support trenger ikke spørre etter dem.
2. Send dem til **[support@uavmatrix.com](mailto:support@uavmatrix.com)** med versjonen av UAVcast-Pro, maskinvaren du bruker og det du allerede har prøvd. Du kan også spørre på [UAVmatrix Discord](https://discord.gg/xwqMTXh).

Korte svar på vanlige spørsmål finner du i [Ofte stilte spørsmål](https://docs.uavmatrix.com/nb/troubleshooting/faq/).

Source: https://docs.uavmatrix.com/nb/troubleshooting/
