# Mobilmodem (4G/LTE)

> Anslut ett HiLink- eller traditionellt 4G/LTE-USB-modem till UAVcast-Pro, med automatisk APN-identifiering, PIN-kod, automatisk återanslutning och modemets signalinformation för flygning över mobilnät.

Ett 4G/LTE-modem ger drönaren internetåtkomst var det finns mobiltäckning, så telemetri och video når markstationen långt utanför Wi-Fi-räckvidden. UAVcast-Pro stöder **HiLink**-modem, som ansluter av sig själva, och **Traditionellt (PPP)**-modem, som UAVcast-Pro ansluter via ModemManager. För traditionella modem hittar den APN:en automatiskt, ansluter vid start och ansluter om efter avbrott. Öppna **Modem** i sidofältet.

![Modemsidan med Traditionellt (PPP) valt, APN kvar på Automatisk och panelen Inget modem anslutet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Modemsidan med Traditionellt (PPP) valt och APN kvar på Automatisk, innan något modem är inkopplat.*

## Vilken typ är mitt modem?

|  | HiLink | Traditionellt (PPP) |
| --- | --- | --- |
| Hur det visas | Ett nätverkskort (`usb0` eller `eth1`). Modemet kör sin egen router och webbsida, ofta på `192.168.8.1`. | En modemenhet som hanteras av ModemManager. Anslutningen syns oftast som `ppp0` eller `wwan0`. |
| Vem ansluter | Modemet självt. | UAVcast-Pro, via ModemManager och NetworkManager. |
| Inställningar i UAVcast-Pro | Inga. Ställ in APN på modemets egen webbsida vid behov. | APN (valfritt), användarnamn, lösenord, PIN-kod. |
| Exempel | Huawei E3372h, E8372 | Huawei E3372s, Quectel EC25 / EG25, Sierra Wireless |

Osäker? Sätt i modemet och kör `mmcli -L` på drönaren. Listar ModemManager det, välj **Traditionellt (PPP)**. Om inte, och ett nytt nätverksgränssnitt dyker upp under **Nätverk**, är det ett HiLink-modem.

## Ställ in ett traditionellt modem

1. Sätt i ett datakort (SIM) och anslut modemet till följedatorn.
2. Gå till **Modem**. Sätt **Aktivera modem** till **Ja** och **Modemtyp** till **Traditionellt (PPP)**.
3. Lämna **Access Point Name (APN, valfritt)** tomt. UAVcast-Pro identifierar den.
4. Ange **PIN-kod (valfritt)** om ditt SIM-kort kräver en.
5. Vänta 30 till 90 sekunder. **Modeminformation** visar operatören, tekniken och **IPv4-information** när anslutningen är klar.

Ett inkopplat modem ansluter automatiskt. Om du väljer **Koppla från** står det frånkopplat tills du ansluter det igen, även efter en omstart.

### Så fungerar den automatiska APN:en

Med APN-fältet tomt provar UAVcast-Pro i den här ordningen:

1. APN:en som fungerade senast med den här SIM-kortets operatör,
2. nätets standard (tom APN),
3. APN:en som modemet anslöt till LTE med,
4. operatörens internet-APN:er från databasen för mobilbredbandsleverantörer.

Den första som ger en internetadress sparas för operatören. Sätter du i ett SIM-kort från en annan operatör identifieras APN:en på nytt. Om din operatör kräver en särskild APN (privat APN, M2M eller företags-SIM-kort) skriver du in den. En APN som du angett är den enda som testas.

## Ställ in ett HiLink-modem

1. Sätt i modemet. Vänta tills lampan visar en stadig anslutning.
2. På **Modem**, sätt **Aktivera modem** till **Ja** och **Modemtyp** till **HiLink**.
3. Kontrollera **HiLink-modeminformation**: du ska se **Gränssnitt** och en **IP-adress**.

HiLink-modem ansluter, väljer nätverk och ansluter om av sig själva, så det finns inga anslutningsknappar. Ändra APN, PIN-kod eller nätverksläge på modemets egen webbsida (öppna den från drönarens nätverk, ofta `http://192.168.8.1`).

## Inställningsreferens

| Inställning | Standard | Värden | Anmärkning |
| --- | --- | --- | --- |
| **Aktivera modem** | **Ja** | **Ja**, **Nej** |  |
| **Modemtyp** | **Traditionellt (PPP)** | **HiLink**, **Traditionellt (PPP)** |  |
| **Access Point Name (APN, valfritt)** | tomt (**Automatisk**) | APN från din operatör | Endast traditionella modem. |
| **Användarnamn (valfritt)** / **Lösenord (valfritt)** | tomt |  | Endast traditionella modem. De flesta operatörer kräver varken ena eller andra. |
| **PIN-kod (valfritt)** | tomt | SIM-PIN-kod | Endast traditionella modem. Lämna tomt om SIM-kortet inte har någon PIN-kod. |

## Modeminformation

För traditionella modem visar **Modeminformation** **Signalkvalitet**, **Teknik** (LTE, UMTS …), **Upplåsning krävs**, **Tillstånd**, **Tillverkare**, **IMEI**, nätverket (**Operatör**, **Kod**, **Registrering**), **IPv4-information** (**IP-adress**, **Gateway**, **DNS**, **MTU**) och **Anslutningsegenskaper** (**APN**, **IP-typ**, **Roaming**).

Raden **Mobilnät** på instrumentpanelen visar samma signalsammanfattning.

## Innan du flyger över mobilnät

- På [Nätverk](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/networks/) väljer du **Modemprioritet (utomhusläge)** så att trafiken går via modemet även när Wi-Fi fortfarande når vid start.
- Använd en [VPN](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/vpn/). Mobiloperatörer ger inte drönaren en adress som markstationen kan nå.
- Slå på GCS-failsafe i flygkontrollen.
- Kontrollera signalen på höjd. Mobiltäckningen är planerad för marknivå, och signalen ändras när du stiger.

## Felsökning

| Symptom | Kontrollera |
| --- | --- |
| *Inget modem anslutet* | Modemet hittas inte. Kontrollera USB-anslutningen och modemets strömlampa. Använd en strömförsedd hubb om Raspberry Pi startar om när modemet ansluter. |
| **Upplåsning krävs** visar *låst* | Ange SIM-PIN-koden, eller stäng av PIN-koden i en telefon. |
| Registrerad, men ingen IP-adress | Fel APN. Skriv in operatörens APN i stället för automatisk. |
| Ansluter, men kopplar ner under belastning | Oftast strömförsörjningen. Kontrollera raden **Strömförsörjning** på instrumentpanelen. |

**Åtgärdsloggarna** visar varje APN-försök och varför det misslyckades. Mer hjälp finns i [Modem ansluten men ingen internetåtkomst](https://docs.uavmatrix.com/sv/troubleshooting/modem-no-internet/).

Source: https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/cellular-modem/
