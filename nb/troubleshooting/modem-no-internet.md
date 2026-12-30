# 4G-modem tilkoblet, men ikke internett

> LTE-modem viser signal og operatør, men dronen har ikke internett? Sjekk modemtype, APN, SIM-PIN og data på SIM-kortet, nettverksprioritet og standardruten.

Modemet viser signal, en operatør og kanskje en IP-adresse, men dronen når ikke internett: VPN-en kobler seg ikke til, lisensen kan ikke sjekkes, og video og telemetri når aldri bakkestasjonen over LTE.

| Det du ser | Sannsynlig årsak | Start på |
| --- | --- | --- |
| Ingen modem tilkoblet | Linux ser ikke modemet, eller det mangler strøm | [Kontroll 1](https://docs.uavmatrix.com/nb/troubleshooting/modem-no-internet/#check-1) |
| Feilmelding om et HiLink-modem, eller ingen knappen Koble til for en USB-pinne | Feil modemtype | [Kontroll 2](https://docs.uavmatrix.com/nb/troubleshooting/modem-no-internet/#check-2) |
| Registrert på nettverket, men ingen IPv4-adresse | Feil APN, PIN-kode, eller ingen data på SIM-kortet | [Kontroll 3](https://docs.uavmatrix.com/nb/troubleshooting/modem-no-internet/#check-3) |
| Modemet har en IP-adresse, men internett går fortsatt via Wi-Fi | Nettverksprioriteten favoriserer Wi-Fi | [Kontroll 4](https://docs.uavmatrix.com/nb/troubleshooting/modem-no-internet/#check-4) |
| Fungerer hjemme, ikke ute i felten (eller omvendt) | Roaming, dekning, eller et hjemmenettverk på modemets undernett | [Kontroll 5](https://docs.uavmatrix.com/nb/troubleshooting/modem-no-internet/#check-5) |

![Modem-siden i UAVcast-Pro med Tradisjonell (PPP) valgt og panelet Ingen modem tilkoblet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Modemsiden med Tradisjonell (PPP) valgt og ingen modem tilkoblet. Med et modem tilkoblet viser kortet til høyre signalkvalitet, status, operatør og IPv4-opplysninger.*

## Sjekk 1: Er modemet oppdaget?

Hvis siden sier **Ingen modem tilkoblet**:

1. Sjekk at strømlampen på modemet lyser, og at det sitter godt i en USB-port.
2. Et modem kan trekke mer strøm enn en USB-port på Raspberry Pi gir. Følg med på raden **Strømforsyning** på dashbordet. Hvis den sier **For lav spenning – bruk en sterkere strømforsyning**, fiks strømmen først: [Underspenning og strupning](https://docs.uavmatrix.com/nb/troubleshooting/undervoltage-and-throttling/).
3. På Pi-en kjører du `lsusb` for å se modemet, og `mmcli -L` for å se om ModemManager fant det. Et HiLink-modem vises ikke i `mmcli`; det vises i stedet som et nettverksgrensesnitt i `ip addr`.

Modemet dukker opp på siden av seg selv når det er oppdaget.

## Sjekk 2: Velg riktig modemtype

Det finnes to typer USB-modemer, og **Modemtype** må stemme med ditt.

|  | **HiLink** | **Tradisjonell (PPP)** |
| --- | --- | --- |
| Slik ser Linux det | En nettverksadapter (modemet er en liten ruter) | Et modem som styres av ModemManager |
| Hvem kobler til | Modemet selv, automatisk | UAVcast-Pro, med knappene **Koble til** og **Koble fra** |
| Eksempel fra Huawei | E3372**h** | E3372**s** |

Hvis du velger **Tradisjonell (PPP)** for et HiLink-modem, sier loggen *HiLink modem detected … Please change your modem type to 'HiLink' in settings.* Endre **Modemtype**, så forsvinner feilen.

## Sjekk 3: APN, PIN-kode og SIM-kortet

For et modem med **Tradisjonell (PPP)**:

1. La **Access Point Name (valgfritt)** stå tomt først. UAVcast-Pro prøver da nettverkets standard-APN og kjente APN-er for SIM-kortet, og husker den som fungerer (*Found a working … it will be used from now on* i loggen).
2. Hvis det mislykkes, skriv inn APN-en operatøren din oppgir for mobildata. Noen operatører krever også **Brukernavn (valgfritt)** og **Passord (valgfritt)**.
3. Hvis SIM-kortet har PIN-kode, skriv den inn i **PIN-kode (valgfritt)**, eller slå av PIN-koden ved å sette SIM-kortet i en telefon. **Krever opplåsing** under **Modemopplysninger** viser om SIM-kortet er låst.
4. Sett SIM-kortet i en telefon og sjekk at mobildata fungerer, og at abonnementet har data igjen.

For et **HiLink**-modem settes APN på modemets egen nettside, vanligvis på `http://192.168.8.1`. Åpne den fra Pi-en, eller koble modemet til en bærbar datamaskin.

> **UAVcast-Pro prøver hele tiden**
>
> Et tradisjonelt modem kobler seg til ved oppstart og kobler seg til igjen av seg selv etter tap av signal. Hvis et modem kobler seg til uten å få en adresse, bytter UAVcast-Pro det til raw-IP-modus og prøver igjen. Gi det ett minutt etter oppstart før du endrer innstillinger.

## Sjekk 4: Gjør modemet til standardruten

Hvis Pi-en også er på Wi-Fi eller Ethernet, går trafikken ut på grensesnittet med prioritet, ikke nødvendigvis modemet.

1. Gå til **Nettverk**.
2. Under **Nettverksprioritet** velger du **Modemprioritet (utendørsmodus)** før flyging. **WiFi-prioritet (innendørsmodus)** sparer mobildata hjemme, men sender alt over Wi-Fi.
3. Under **Nettverksgrensesnitt** sjekker du at modemgrensesnittet er merket **Standard**, og at **Standard gateway** viser *via* modemgrensesnittet.

![Nettverkssiden med Nettverksprioritet satt til Auto og grensesnitt-tabellen som viser wlan0 som standard](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Nettverkssiden med Auto (systemstandard) aktiv og Wi-Fi (wlan0) som standardrute. Velg Modemprioritet (utendørsmodus) her for å sende over modemet.*

Test fra Pi-en over bare modemet:

```bash
ping -c 3 -I wwan0 1.1.1.1   # tradisjonelt modem (grensesnittnavnet kan variere)
ip route                     # den første linjen med "default via" er ruten som brukes
```

## Sjekk 5: Problemer som bare oppstår ute i felten

- **Roaming**: Et SIM-kort som brukes i utlandet, kan trenge at operatøren slår på roaming. Sjekk i en telefon med det samme SIM-kortet.
- **Dekning**: se på **Signalkvalitet** og **Teknologi**. Noen IoT-SIM-kort fungerer bare på bestemte bånd eller teknologier.
- **Kollisjon i undernett**: HiLink-modemer deler ut `192.168.8.x`. Hvis hjemme- eller kontornettverket ditt også bruker `192.168.8.0/24`, slutter rutingen å virke. Endre LAN-nettet eller undernettet til modemet.

## Fortsatt uten internett?

[Last ned loggene](https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/) med **Modembehandler** valgt, legg til utdata fra `mmcli -m 0` og `ip route`, og send dem til **[support@uavmatrix.com](mailto:support@uavmatrix.com)** sammen med modellen til modemet og operatøren.

Se også: [Mobilmodem](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/cellular-modem/) · [Nettverk](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/nb/troubleshooting/modem-no-internet/
