# Mobilmodem (4G/LTE)

> Koble et HiLink- eller tradisjonelt 4G/LTE-USB-modem til UAVcast-Pro, med automatisk APN-gjenkjenning, SIM-PIN, ny tilkobling etter avbrudd og signalinformasjon for flyging over mobilnett.

Et 4G/LTE-modem gir dronen internettilgang der det er mobildekning, slik at telemetri og video når bakkestasjonen langt utenfor Wi-Fi-rekkevidde. UAVcast-Pro støtter **HiLink**-modemer, som kobler seg til av seg selv, og **Tradisjonell (PPP)**-modemer, som UAVcast-Pro kobler til gjennom ModemManager. For tradisjonelle modemer finner den APN-en automatisk, kobler til ved oppstart og kobler til på nytt etter avbrudd. Åpne **Modem** i sidepanelet.

![Modem-siden med Tradisjonell (PPP) valgt, APN satt til Automatisk og panelet Ingen modem tilkoblet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Modem-siden med Tradisjonell (PPP) valgt og APN satt til Automatisk, før et modem er koblet til.*

## Hvilken type er modemet mitt?

|  | HiLink | Tradisjonell (PPP) |
| --- | --- | --- |
| Hvordan det vises | Et nettverkskort (`usb0` eller `eth1`). Modemet kjører sin egen ruter og nettside, ofte på `192.168.8.1`. | En modemenhet som styres av ModemManager. Forbindelsen vises vanligvis som `ppp0` eller `wwan0`. |
| Hvem kobler til | Modemet selv. | UAVcast-Pro, gjennom ModemManager og NetworkManager. |
| Innstillinger i UAVcast-Pro | Ingen. Sett APN på modemets egen nettside ved behov. | APN (valgfritt), brukernavn, passord, PIN. |
| Eksempler | Huawei E3372h, E8372 | Huawei E3372s, Quectel EC25 / EG25, Sierra Wireless |

Usikker? Koble det til og kjør `mmcli -L` på dronen. Hvis ModemManager lister det, velg **Tradisjonell (PPP)**. Hvis ikke, og et nytt nettverksgrensesnitt dukker opp under **Nettverk**, er det et HiLink-modem.

## Sett opp et tradisjonelt modem

1. Sett inn et SIM-kort med datatilgang og koble modemet til følgedatamaskinen.
2. Gå til **Modem**. Sett **Aktiver modem** til **Ja** og **Modemtype** til **Tradisjonell (PPP)**.
3. La **Access Point Name (valgfritt)** stå tomt. UAVcast-Pro oppdager APN-en selv.
4. Skriv inn **PIN-kode (valgfritt)** hvis SIM-kortet krever en.
5. Vent i 30 til 90 sekunder. **Modemopplysninger** viser operatøren, teknologien og **IPv4-informasjon** når modemet er tilkoblet.

Et modem som er koblet til, kobler seg til automatisk. Hvis du velger **Koble fra**, forblir det frakoblet til du kobler det til igjen, også etter en omstart.

### Hvordan den automatiske APN-en fungerer

Når APN-feltet er tomt, prøver UAVcast-Pro i denne rekkefølgen:

1. APN-en som fungerte sist med denne SIM-ens operatør,
2. nettverkets standard (tom APN),
3. APN-en modemet koblet seg til LTE med,
4. operatørens internett-APN-er fra databasen for mobilbredbåndsleverandører.

Den første som gir en internettadresse, lagres for den operatøren. Setter du inn et nytt SIM-kort fra en annen operatør, gjenkjenner den på nytt. Hvis operatøren din krever en spesiell APN (privat APN, M2M eller SIM-kort for bedrifter), skriv den inn. En APN du har satt selv, er den eneste som prøves.

## Sett opp et HiLink-modem

1. Koble til modemet. Vent til LED-lampen viser en fast forbindelse.
2. På **Modem** setter du **Aktiver modem** til **Ja** og **Modemtype** til **HiLink**.
3. Sjekk **HiLink-modemopplysninger**: du skal se **Grensesnitt** og en **IP-adresse**.

HiLink-modemer kobler til, velger nettverk og kobler til på nytt av seg selv, så det finnes ingen knapper for å koble til. Endre APN, PIN eller nettverksmodus på modemets egen nettside (åpne den fra dronens nettverk, ofte `http://192.168.8.1`).

## Oversikt over innstillinger

| Innstilling | Standard | Verdier | Merknader |
| --- | --- | --- | --- |
| **Aktiver modem** | **Ja** | **Ja**, **Nei** |  |
| **Modemtype** | **Tradisjonell (PPP)** | **HiLink**, **Tradisjonell (PPP)** |  |
| **Access Point Name (valgfritt)** | tom (**Automatisk**) | APN fra operatøren din | Bare for tradisjonelle modemer. |
| **Brukernavn (valgfritt)** / **Passord (valgfritt)** | tom |  | Bare for tradisjonelle modemer. Operatører krever som regel ingen av delene. |
| **PIN-kode (valgfritt)** | tom | SIM-PIN | Bare for tradisjonelle modemer. La stå tomt hvis SIM-kortet ikke har PIN. |

## Modemopplysninger

For tradisjonelle modemer viser **Modemopplysninger** **Signalkvalitet**, **Teknologi** (LTE, UMTS …), **Krever opplåsing**, **Tilstand**, **Produsent**, **IMEI**, nettverket (**Operatør**, **Kode**, **Registrering**), **IPv4-informasjon** (**IP-adresse**, **Gateway**, **DNS**, **MTU**) og **Tilkoblingsegenskaper** (**APN**, **IP-type**, **Roaming**).

Raden **Mobilnett** på dashbordet viser den samme signaloppsummeringen.

## Før flyging over mobilnett

- Velg **Modemprioritet (utendørsmodus)** under [Nettverk](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/networks/), slik at trafikken holder seg på modemet selv om Wi-Fi fortsatt er innen rekkevidde ved avgang.
- Bruk et [VPN](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/vpn/): mobiloperatører gir ikke dronen en adresse bakkestasjonen kan nå.
- Slå på GCS-failsafe i flykontrolleren.
- Sjekk signalet i høyden: dekningen er planlagt for bakken, og signalet endrer seg når du stiger.

## Feilsøking

| Symptom | Sjekk |
| --- | --- |
| *Ingen modem tilkoblet* | Modemet blir ikke oppdaget. Sjekk USB-tilkoblingen og strømlampen på modemet. Bruk en hub med egen strømforsyning hvis Pi-en starter på nytt når modemet kobles til. |
| **Krever opplåsing** viser *låst* | Skriv inn SIM-PIN-en, eller slå av PIN-koden på en telefon. |
| Registrert, men ingen IP-adresse | Feil APN. Skriv inn operatørens APN i stedet for automatisk. |
| Kobler til, men faller ut under belastning | Som regel strømmen. Sjekk raden **Strømforsyning** på dashbordet. |

**Handlingslogger** viser hvert APN-forsøk og årsaken til at det mislyktes. For mer hjelp, se [Modem tilkoblet, men ingen internett](https://docs.uavmatrix.com/nb/troubleshooting/modem-no-internet/).

Source: https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/cellular-modem/
