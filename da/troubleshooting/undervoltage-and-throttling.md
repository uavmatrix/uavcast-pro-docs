# Raspberry Pi undervoltage og CPU-throttling

> Advarer UAVcast-Pro om Spændingen er for lav eller Nedsat hastighed? Dimensionér strømforsyningen til Pi, modem og kamera, ret tynde kabler og køling, og stop genstarter.

Rækken **Strømforsyning** på dashboardet viser en advarsel, modemmet falder fra, forbindelsen til flycontrolleren nulstilles, eller Pi'en genstarter under flyvning. På en drone skaber en underdimensioneret strømforsyning flere underlige fejl end nogen softwareindstilling.

![Dashboard-statuskortet med rækken Strømforsyning under System, der viser Stabil](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard--status-card.webp)

*Dashboard → statuskort. Rækken Strømforsyning ligger under System; her står der Stabil. Advarsler erstatter teksten, som listet nedenfor.*

| Række for strømforsyning | Betydning |
| --- | --- |
| **Stabil** | Ingen undervoltage eller throttling siden opstart |
| **Spændingen er for lav – brug en kraftigere strømforsyning** | Forsyningsspændingen er lavere, end Pi'en har brug for lige nu |
| **Spændingen faldt siden opstart** | Det skete tidligere, for eksempel da modemmet forbandt, eller da motorerne startede |
| **Nedsat hastighed (varme eller strøm)** | CPU'en kører langsommere for at beskytte sig selv mod varme eller lav spænding |

Målingerne kommer fra Raspberry Pi-firmwaren, så de er kun tilgængelige på en Raspberry Pi.

## Tjek 1: Dimensionér forsyningen til alt, der hænger på den

Pi'en forsyner modemmet og USB-kameraet via sine USB-porte. Et 4G-modem trækker sin toppstrøm, når det forbinder, og når signalet er svagt.

1. Brug en 5 V BEC eller regulator, der er klart stærkere end den samlede strøm til Pi'en, modemmet, kameraet og alt andet på samme forsyning. De officielle specifikationer for Raspberry Pi-strømforsyningen viser, hvad hver model har brug for.
2. Forsyn aldrig Pi'en fra flycontrollerens TELEM- eller USB-port.
3. Hvis modemmet trækker mere, end Pi'en kan give videre, så forsyn modemmet direkte fra regulatoren, gennem en USB-hub med egen strømforsyning eller et USB-kabel med separat strøm.

## Tjek 2: Kabler og stik

Tynde eller lange kabler taber spænding under belastning. Brug korte, tykke strømledninger og et godt USB-kabel til modemmet. Et kabel, der er fint til en telefonoplader, kan stadig give undervoltage ved toppstrøm.

## Tjek 3: Varme

**Temperatur** under **Systemoplysninger** viser CPU-temperaturen. En Pi, der encoder video i en lukket flykrop i solen, bliver varm. Tilføj en køleplade eller en lille blæser, og giv kabinettet luftgennemstrømning. En Pi 5 kræver aktiv køling ved kontinuerlig encoding.

## Tjek 4: Tjek efter rettelsen

**Spændingen faldt siden opstart** bliver stående, indtil næste opstart. Genstart, kør en typisk mission på bænken (modemmet forbundet, kameraet streamer), og bekræft, at rækken bliver **Stabil**.

## Stadig advarsler?

Logarkivet indeholder strøm- og USB-hændelser fra kernen i `diagnostics.txt`. [Hent logfilerne](https://docs.uavmatrix.com/da/troubleshooting/collect-logs/) og send dem til **[support@uavmatrix.com](mailto:support@uavmatrix.com)** sammen med et billede af din strømføring.

Relateret: [Hardwarekrav](https://docs.uavmatrix.com/da/get-started/hardware-requirements/) · [Dashboard](https://docs.uavmatrix.com/da/uavcast-pro/dashboard/)

Source: https://docs.uavmatrix.com/da/troubleshooting/undervoltage-and-throttling/
