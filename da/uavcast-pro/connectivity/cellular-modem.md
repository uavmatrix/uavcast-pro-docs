# Mobilmodem (4G/LTE)

> Forbind et HiLink- eller traditionelt 4G/LTE USB-modem til UAVcast-Pro med automatisk APN-registrering, SIM-pinkode, automatisk genforbindelse og modemets signaloplysninger til flyvning over mobilnettet.

Et 4G/LTE-modem giver dronen internetadgang, hvor der er mobildækning, så telemetri og video når din jordstation langt uden for Wi-Fi-rækkevidde. UAVcast-Pro understøtter **HiLink**-modemmer, som forbinder af sig selv, og **Traditionel (PPP)**-modemmer, som UAVcast-Pro forbinder via ModemManager. For traditionelle modemmer finder den APN’en automatisk, forbinder ved opstart og genforbinder efter afbrydelser. Åbn **Modem** i sidepanelet.

![Modem-siden med Traditionel (PPP) valgt, APN stadig på Automatisk, og panelet Intet modem tilsluttet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Modem-siden med Traditionel (PPP) valgt og APN på Automatisk, før et modem er sat i.*

## Hvilken type er mit modem?

|  | HiLink | Traditionel (PPP) |
| --- | --- | --- |
| Sådan vises det | Et netværkskort (`usb0` eller `eth1`). Modemmet kører sin egen router og webside, ofte på `192.168.8.1`. | En modemenhed, som administreres af ModemManager. Forbindelsen vises som regel som `ppp0` eller `wwan0`. |
| Hvem forbinder | Modemmet selv. | UAVcast-Pro, via ModemManager og NetworkManager. |
| Indstillinger i UAVcast-Pro | Ingen. Angiv APN’en på modemmets egen webside, hvis det er nødvendigt. | APN (valgfrit), brugernavn, adgangskode, PIN-kode. |
| Eksempler | Huawei E3372h, E8372 | Huawei E3372s, Quectel EC25 / EG25, Sierra Wireless |

Er du i tvivl? Sæt modemmet i, og kør `mmcli -L` på dronen. Hvis ModemManager viser det, skal du vælge **Traditionel (PPP)**. Hvis ikke, og en ny netværksgrænseflade dukker op under **Netværk**, er det et HiLink-modem.

## Opsæt et traditionelt modem

1. Indsæt et SIM-kort med data, og sæt modemmet i companion-computeren.
2. Gå til **Modem**. Sæt **Aktivér mobilmodem** til **Ja**, og sæt **Modemtype** til **Traditionel (PPP)**.
3. Lad **Access Point Name (valgfrit)** stå tom. UAVcast-Pro registrerer den selv.
4. Indtast **PIN-kode (valgfrit)**, hvis dit SIM-kort kræver en.
5. Vent 30 til 90 sekunder. **Modemoplysninger** viser operatøren, teknologien og **IPv4-oplysninger**, når modemmet er forbundet.

Et tilsluttet modem forbinder automatisk. Hvis du vælger **Afbryd**, forbliver det afbrudt, indtil du forbinder igen, også efter en genstart.

### Sådan virker automatisk APN

Når APN-feltet er tomt, prøver UAVcast-Pro i denne rækkefølge:

1. APN’en, der virkede sidst med dette SIM’s operatør,
2. netværkets standard (tom APN),
3. APN’en, modemmet blev tilsluttet LTE med,
4. operatørens internet-APN’er fra databasen over mobilbredbåndsudbydere.

Den første, der giver en internetadresse, gemmes for den operatør. Sæt et nyt SIM fra en anden operatør i, så registreres den igen. Har din operatør brug for en særlig APN (privat APN, M2M eller firma-SIM), skal du skrive den ind. En APN, du selv har angivet, er den eneste, der bliver prøvet.

## Opsæt et HiLink-modem

1. Sæt modemmet i. Vent, til LED’en viser en fast forbindelse.
2. Gå til **Modem**, og sæt **Aktivér mobilmodem** til **Ja** og **Modemtype** til **HiLink**.
3. Tjek **HiLink-modemoplysninger**: Du skal se **Interface** og en **IP-adresse**.

HiLink-modemmer forbinder, vælger netværk og genforbinder af sig selv, så der er ingen knapper til at forbinde. Skift APN, PIN-kode eller netværkstilstand på modemmets egen webside (gå dertil fra dronens netværk, ofte `http://192.168.8.1`).

## Oversigt over indstillinger

| Indstilling | Standard | Værdier | Bemærkninger |
| --- | --- | --- | --- |
| **Aktivér mobilmodem** | **Ja** | **Ja**, **Nej** |  |
| **Modemtype** | **Traditionel (PPP)** | **HiLink**, **Traditionel (PPP)** |  |
| **Access Point Name (valgfrit)** | tom (**Automatisk**) | APN fra din operatør | Kun traditionel. |
| **Brugernavn (valgfrit)** / **Adgangskode (valgfrit)** | tom |  | Kun traditionel. De fleste operatører kræver ingen af dem. |
| **PIN-kode (valgfrit)** | tom | SIM-pinkode | Kun traditionel. Lad feltet stå tomt, hvis SIM-kortet ikke har en pinkode. |

## Modemoplysninger

For traditionelle modemmer viser **Modemoplysninger** **Signalkvalitet**, **Teknologi** (LTE, UMTS …), **Oplåsning påkrævet**, **Status**, **Producent**, **IMEI**, netværket (**Operatør**, **Kode**, **Registrering**), **IPv4-oplysninger** (**IP-adresse**, **Gateway**, **DNS**, **MTU**) og **Forbindelsesegenskaber** (**APN**, **IP-type**, **Roaming**).

Rækken **Mobil** på dashboardet viser den samme signalopsummering.

## Før flyvning over mobilnettet

- Vælg under [Netværk](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/networks/) **Modemprioritet (udendørstilstand)**, så trafikken bliver på modemmet, selv når Wi-Fi stadig er inden for rækkevidde ved start.
- Brug en [VPN](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/vpn/). Mobiloperatører giver ikke dronen en adresse, som din jordstation kan nå.
- Slå GCS-failsafe til på flycontrolleren.
- Tjek signalet i højden: mobildækningen er planlagt til jorden, og signalet ændrer sig, når du stiger.

## Fejlfinding

| Symptom | Tjek |
| --- | --- |
| *Intet modem tilsluttet* | Modemmet bliver ikke fundet. Tjek USB-forbindelsen og modemmets strømlampe. Brug en hub med egen strømforsyning, hvis Pi’en nulstiller sig, når modemmet forbinder. |
| **Oplåsning påkrævet** viser *låst* | Indtast SIM-pinkoden, eller slå pinkoden fra i en telefon. |
| Registreret, men ingen IP-adresse | Forkert APN. Skriv operatørens APN i stedet for at bruge automatisk registrering. |
| Forbinder, men afbryder under belastning | Som regel strømmen. Tjek rækken **Strømforsyning** på dashboardet. |

**Handlingslogfiler** viser hvert APN-forsøg og årsagen til, at det mislykkedes. Få mere hjælp i [Modemmet er forbundet, men der er intet internet](https://docs.uavmatrix.com/da/troubleshooting/modem-no-internet/).

Source: https://docs.uavmatrix.com/da/uavcast-pro/connectivity/cellular-modem/
