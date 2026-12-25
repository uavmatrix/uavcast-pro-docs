# 4G-modem tilsluttet, men intet internet

> LTE-modemet viser signal og en operatør, men dronen har intet internet? Tjek modemtype, APN, SIM-PIN og data, netværksprioritet og standardruten.

Siden **Modem** viser signal, en operatør og måske en IP-adresse, men dronen kan ikke nå internettet. VPN'et forbinder ikke, licensen kan ikke tjekkes, og video og telemetri når aldrig jordstationen over LTE.

| Hvad du ser | Sandsynlig årsag | Start ved |
| --- | --- | --- |
| Intet modem tilsluttet | Linux ser ikke modemmet, eller det mangler strøm | [Tjek 1](https://docs.uavmatrix.com/da/troubleshooting/modem-no-internet/#check-1) |
| Fejl, der nævner et HiLink-modem, eller ingen knap Forbind for et USB-stik | Forkert modemtype | [Tjek 2](https://docs.uavmatrix.com/da/troubleshooting/modem-no-internet/#check-2) |
| Registreret på netværket, men ingen IPv4-adresse | Forkert APN, forkert PIN, eller ingen data på SIM-kortet | [Tjek 3](https://docs.uavmatrix.com/da/troubleshooting/modem-no-internet/#check-3) |
| Modemmet har en IP-adresse, men internettrafikken går stadig via Wi-Fi | Netværksprioriteten foretrækker Wi-Fi | [Tjek 4](https://docs.uavmatrix.com/da/troubleshooting/modem-no-internet/#check-4) |
| Virker derhjemme, men ikke i felten (eller omvendt) | Roaming, dækning, eller et hjemmenetværk på modemets subnet | [Tjek 5](https://docs.uavmatrix.com/da/troubleshooting/modem-no-internet/#check-5) |

![Siden Modem i UAVcast-Pro med Traditionel (PPP) valgt og panelet Intet modem tilsluttet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Siden Modem med Traditionel (PPP) valgt og intet modem i stikket. Med et modem tilsluttet viser kortet til højre signalkvalitet, status, operatør og IPv4-oplysninger.*

## Tjek 1: Er modemmet fundet?

Hvis siden siger **Intet modem tilsluttet**:

1. Tjek, at modemmets strømlampe lyser, og at det sidder fast i en USB-port.
2. Et modem kan trække mere strøm, end en USB-port på en Raspberry Pi kan levere. Hold øje med rækken **Strømforsyning** på dashboardet. Viser den **Spændingen er for lav – brug en kraftigere strømforsyning**, så ret strømmen først: [Undervoltage og CPU-throttling](https://docs.uavmatrix.com/da/troubleshooting/undervoltage-and-throttling/).
3. Kør `lsusb` på Pi'en for at se modemmet, og `mmcli -L` for at se, om ModemManager har fundet det. Et HiLink-modem vises ikke i `mmcli`; det dukker i stedet op som en netværksgrænseflade i `ip addr`.

Modemmet dukker op på siden af sig selv, så snart det er fundet.

## Tjek 2: Vælg den rigtige modemtype

Der findes to slags USB-modemer, og **Modemtype** skal passe til dit.

|  | **HiLink** | **Traditionel (PPP)** |
| --- | --- | --- |
| Sådan ser Linux det | En netværksadapter (modemmet er en lille router) | Et modem, der styres af ModemManager |
| Hvem opretter forbindelsen | Modemmet selv, automatisk | UAVcast-Pro, med knapperne **Forbind** og **Afbryd** |
| Huawei-eksempel | E3372**h** | E3372**s** |

Vælger du **Traditionel (PPP)** til et HiLink-modem, siger loggen *HiLink modem detected … Please change your modem type to 'HiLink' in settings.* Skift **Modemtype**, og fejlen forsvinder.

## Tjek 3: APN, PIN og SIM-kortet

Til et modem af typen **Traditionel (PPP)**:

1. Lad **Access Point Name (valgfrit)** være tomt først. UAVcast-Pro prøver så din operatørs standard-APN og kendte APN'er til SIM-kortet, og husker den, der virker (*Found a working … it will be used from now on* i loggen).
2. Virker det ikke, skal du indtaste den APN, din operatør oplyser til mobildata. Nogle operatører kræver også **Brugernavn (valgfrit)** og **Adgangskode (valgfrit)**.
3. Har SIM-kortet en PIN, så indtast den i **PIN-kode (valgfrit)**, eller deaktiver PIN-koden ved at sætte SIM-kortet i en telefon. **Oplåsning påkrævet** under **Modemoplysninger** viser, om SIM-kortet er låst.
4. Sæt SIM-kortet i en telefon, og tjek, at mobildata virker, og at abonnementet har data tilbage.

Til et HiLink-modem sættes APN'en på modemmets egen webside, normalt på `http://192.168.8.1`. Åbn den fra Pi'en, eller sæt modemmet i en bærbar computer.

> **UAVcast-Pro bliver ved med at prøve**
>
> Et traditionelt modem forbinder ved opstart og genforbinder selv efter signaltab. Forbinder et modem uden at få en adresse, skifter UAVcast-Pro det til raw-IP-tilstand og prøver igen. Giv det et minut efter opstart, før du ændrer indstillinger.

## Tjek 4: Gør modemmet til standardruten

Er Pi'en også på Wi-Fi eller Ethernet, går trafikken ud på det interface, der har prioritet, ikke nødvendigvis modemmet.

1. Gå til **Netværk**.
2. Under **Netværksprioritet** vælger du **Modemprioritet (udendørstilstand)** før flyvningen. **WiFi-prioritet (indendørstilstand)** sparer mobildata derhjemme, men sender alt over Wi-Fi.
3. Under **Netværksinterfaces** kontrollerer du, at modeminterfacet er markeret **Standard**, og at **Standard-gateway** viser *via* modeminterfacet.

![Siden Netværk med Netværksprioritet sat til Auto og interfacetabellen, der viser wlan0 som standard](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Siden Netværk med Auto (systemstandard) aktiv og Wi-Fi (wlan0) som standardrute. Vælg Modemprioritet (udendørstilstand) her for at sende trafikken over modemmet.*

Test fra Pi'en over modemet alene:

```bash
ping -c 3 -I wwan0 1.1.1.1   # traditionelt modem (interfacenavnet kan være anderledes)
ip route                     # den første linje med "default via" er ruten i brug
```

## Tjek 5: Problemer kun i felten

- **Roaming**: Et SIM-kort, der bruges i udlandet, kan kræve, at operatøren aktiverer roaming. Tjek det i en telefon med samme SIM-kort.
- **Dækning**: Kig på **Signalkvalitet** og **Teknologi**. Nogle IoT-SIM-kort virker kun på bestemte bånd eller teknologier.
- **Subnet-konflikt**: HiLink-modemmer uddeler `192.168.8.x`. Bruger dit hjemme- eller kontornetværk også `192.168.8.0/24`, går routingen i stykker. Skift LAN'et eller modemmets subnet.

## Stadig intet internet?

[Hent logfilerne](https://docs.uavmatrix.com/da/troubleshooting/collect-logs/) med **Modemmanager** valgt, læg outputtet af `mmcli -m 0` og `ip route` ved, og send det til **[support@uavmatrix.com](mailto:support@uavmatrix.com)** sammen med modemmets model og operatøren.

Relateret: [Mobilmodem](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/cellular-modem/) · [Netværk](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/da/troubleshooting/modem-no-internet/
