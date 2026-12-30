# Dashboard

> Læs UAVcast-Pro-dashboardet for at kontrollere flycontrolleren, GPS, batteri, forbindelsen til jordstationen, mobil, VPN, RTK, video og strømmen, temperaturen og throttlingen på Raspberry Pi.

Dashboardet er tjeklisten før flyvning for companion-computeren. Ét statuskort fortæller, om flycontrolleren, GPS, batteriet, forbindelsen til jordstationen, modemmet, VPN, RTK, video og strømforsyningen er i orden, med en oversigt som *Alle systemer normale* eller *2 problemer*. Nedenfor finder du systemoplysninger, netværkstrafik, hukommelse og lager. Åbn **Dashboard** i sidepanelet.

![UAVcast-Pro-dashboard med statuskortet, der viser 2 problemer, systemoplysninger med temperatur og diagram over netværkstrafik](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Dashboard på en testenhed: to problemer (intet GPS-fix, VPN ikke forbundet), systemoplysninger og netværkstrafik.*

## Statuskort

Kortet har tre grupper. Hver række har en farvet prik: grøn er i orden, gul er en advarsel, rød er et problem.

| Række | Eksempelværdier | Hvad du gør, hvis den ikke er grøn |
| --- | --- | --- |
| **Flycontroller** | *Armeret*, *Afarmeret*, *Forbindelse stoppet*, *Forbinder...* | Se [Flycontroller](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/). |
| **GPS** | *3D-fix · 14 satellitter*, *RTK fixed*, *Intet fix*, *Ingen GPS* | Vent på et fix udendørs, eller kontrollér ledningerne til GPS'en. |
| **Batteri** | spænding og procent | Oplad batteriet, eller kontrollér flycontrollerens opsætning af batteriovervågning. |
| **Jordstation** | *Sender til 2 · 16 pakker/s*, *Sender ikke*, *1 opsat · venter på flycontrolleren*, *Ingen opsat* | Se [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/). |
| **Mobil** | operatør og signal, *Intet modem fundet* | Se [Mobilmodem](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/cellular-modem/). |
| **VPN** | *Forbundet*, *Ikke forbundet*, *Slået fra* | Se [VPN](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/vpn/). |
| **RTK-korrektioner** | *Forbinder...*, *Fejl – kontrollér indstillingerne*, *Slået fra* | Se [NTRIP / RTK](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/ntrip-rtk/). |
| **Video** | *Kører*, *Stoppet*, *Slået fra* | Se [Kamera](https://docs.uavmatrix.com/da/uavcast-pro/camera/). |
| **Dynamisk DNS** | *Kører*, *Slået fra* | Se [Dynamisk DNS](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/dynamic-dns/). |
| **Strømforsyning** | *Stabil*, *Spændingen er for lav – brug en kraftigere strømforsyning*, *Nedsat hastighed (varme eller strøm)*, *Spændingen faldt siden opstart* | Se [Strøm og temperatur](https://docs.uavmatrix.com/da/uavcast-pro/dashboard/#power-and-temperature). |

*Service fejlede – genstarter* på en række betyder, at tjenesten er gået ned og bliver genstartet automatisk. Hvis det bliver ved, så download logfilerne fra **Applikation → Logning**.

## Strøm og temperatur

På en Raspberry Pi viser **Systemoplysninger** **Effekt**, **CPU-throttling** og **Temperatur**:

- **Spændingen er for lav – brug en kraftigere strømforsyning**: Raspberry Pi-enheden får for lav spænding lige nu. Det giver USB-nulstillinger, så modemmet eller flycontrolleren kan falde ud. Ret strømforsyningen, før du flyver.
- **Spændingen faldt siden opstart**: Det skete på et tidspunkt siden opstart. Det skyldes ofte modemmets sendetoppe.
- **Nedsat hastighed (varme eller strøm)**: CPU'en er throttlet. Videokodningen lider først. Sæt en køleplade eller luftstrøm på, eller ret strømforsyningen.

Temperaturlinjen bliver rød, når Raspberry Pi-enheden nærmer sig sin throttling-grænse.

## Andre kort

| Kort | Viser |
| --- | --- |
| **Systemoplysninger** | **Operativsystem**, **Hardware** (CPU og kerner), **Oppetid**, strøm og **Temperatur**. |
| **Netværkstrafik** | Modtagne og sendte totaler og hastigheder pr. grænseflade. Vælg **Seneste 50** til **Seneste 1000** prøver. Praktisk, når du vil se, hvor meget videoen fylder på modemmet. |
| **Hukommelsesforbrug** | **I alt**, **Brugt** og **Fri**. Data indsamles hvert 10. sekund. |
| **Lager** | **I alt**, **Brugt** og **Fri** pr. partition. |

Diagrammerne skal have et par minutter med data efter opstart, før de viser noget.

## Guidet rundtur

Første gang du åbner webgrænsefladen, tilbyder en rundvisning at vise dig de vigtigste sider. Du kan vælge **Spring rundturen over** eller **Vis aldrig igen**. Start den igen fra **Applikation → Indstillinger → Tag en rundtur**.

Strømproblemer i detaljer: [Under-spænding og throttling](https://docs.uavmatrix.com/da/troubleshooting/undervoltage-and-throttling/).

Source: https://docs.uavmatrix.com/da/uavcast-pro/dashboard/
