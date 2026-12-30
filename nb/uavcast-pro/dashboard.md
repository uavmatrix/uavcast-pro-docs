# Dashbord

> Les UAVcast-Pro-dashbordet for å sjekke flykontrolleren, GPS, batteri, forbindelsen til bakkestasjonen, mobilnett, VPN, RTK, video og strømforsyningen til Raspberry Pi, temperatur og strupping.

Dashbordet er sjekklisten før flyging for følgedatamaskinen. Ett statuskort forteller deg om flykontrolleren, GPS, batteri, forbindelsen til bakkestasjonen, modemet, VPN, RTK, video og strømforsyningen er i orden, med et sammendrag som *Alle systemer normale* eller *2 problemer*. Under det finner du systeminformasjon, nettverkstrafikk, minne og lagring. Åpne **Dashbord** i sidepanelet.

![UAVcast-Pro-dashbord med statuskortet som viser 2 problemer, systeminformasjon med temperatur og diagrammet for nettverkstrafikk](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Dashbord på en testenhet på benken: to problemer (ingen GPS-løsning, VPN ikke tilkoblet), systeminformasjon og nettverkstrafikk.*

## Statuskort

Kortet har tre grupper. Hver rad har en farget prikk: grønn er i orden, gul er en advarsel, rød er et problem.

| Rad | Eksempelverdier | Hva du gjør hvis den ikke er grønn |
| --- | --- | --- |
| **Flykontroller** | *Armert*, *Avarmert*, *Forbindelsen er stoppet*, *Kobler til...* | Se [Flykontroller](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/). |
| **GPS** | *3D-fiks · 14 satellitter*, *RTK fast*, *Ingen løsning*, *Ingen GPS* | Vent på en løsning utendørs, eller sjekk kablingen til GPS-en. |
| **Batteri** | spenning og prosent | Lad opp, eller sjekk oppsettet av batterimåleren i flykontrolleren. |
| **Bakkestasjon** | *Sender til 2 · 16 pakker/s*, *Sender ikke*, *1 satt opp · venter på flykontrolleren*, *Ingen satt opp* | Se [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/). |
| **Mobilnett** | mobiloperatør og signal, *Ingen modem funnet* | Se [Mobilmodem](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/cellular-modem/). |
| **VPN** | *Tilkoblet*, *Ikke tilkoblet*, *Slått av* | Se [VPN](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/vpn/). |
| **RTK-korreksjoner** | *Kobler til...*, *Feil – sjekk innstillingene*, *Slått av* | Se [NTRIP / RTK](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/ntrip-rtk/). |
| **Video** | *Kjører*, *Stoppet*, *Slått av* | Se [Kamera](https://docs.uavmatrix.com/nb/uavcast-pro/camera/). |
| **Dynamisk DNS** | *Kjører*, *Slått av* | Se [Dynamisk DNS](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/dynamic-dns/). |
| **Strømforsyning** | *Stabil*, *For lav spenning – bruk en sterkere strømforsyning*, *Redusert hastighet (varme eller strøm)*, *Spenningen falt etter oppstart* | Se [Strøm](https://docs.uavmatrix.com/nb/uavcast-pro/dashboard/#power-and-temperature). |

*Tjeneste feilet – starter på nytt* på en rad betyr at tjenesten krasjet og blir startet på nytt automatisk. Hvis det fortsetter å vises, last ned loggene fra **App → Logging**.

## Strøm og temperatur

På en Raspberry Pi viser **Systeminformasjon** **Effekt**, **CPU-strupping** og **Temperatur**:

- **For lav spenning – bruk en sterkere strømforsyning**: Pi-en har for lav spenning akkurat nå. Dette gir USB-resetter, så modemet eller flykontrolleren kan koble fra. Fiks strømforsyningen før du flyr.
- **Spenningen falt etter oppstart**: det skjedde et sted etter oppstart. Ofte forårsaket av sendetoppene til modemet.
- **Redusert hastighet (varme eller strøm)**: CPU-en er strupet. Videokoding rammes først. Legg til en kjøleplate eller luftstrøm, eller fiks strømforsyningen.

Temperaturlinjen blir rød når Pi-en nærmer seg grensen for strupping.

## Andre kort

| Kort | Viser |
| --- | --- |
| **Systeminformasjon** | **Operativsystem**, **Maskinvare** (CPU og kjerner), **Oppetid**, strøm og **Temperatur**. |
| **Nettverkstrafikk** | Mottatte og sendte totaler og hastigheter per grensesnitt. Velg **Siste 50** til **Siste 1000** prøver. Nyttig for å se hvor mye videoen bruker på modemet. |
| **Minnebruk** | **Totalt**, **Brukt** og **Ledig**. Data samles inn hvert 10. sekund. |
| **Lagring** | **Totalt**, **Brukt** og **Ledig** per partisjon. |

Diagrammene trenger noen minutter med data etter oppstart før de viser noe.

## Omvisning

Første gang du åpner nettgrensesnittet, tilbyr en omvisning å vise deg de viktigste sidene. Du kan velge **Hopp over omvisningen** eller **Vis aldri igjen**. Start den på nytt fra **App → Innstillinger → Ta en omvisning**.

Mer om strømproblemer: [For lav spenning og strupping](https://docs.uavmatrix.com/nb/troubleshooting/undervoltage-and-throttling/).

Source: https://docs.uavmatrix.com/nb/uavcast-pro/dashboard/
